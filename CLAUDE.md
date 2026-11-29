# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (Next.js)
npm run build    # Production build
npm run lint     # ESLint
```

Supabase Edge Functions live in `supabase/functions/` and use Deno runtime.

## Architecture

This is a **Next.js 16 + Supabase** veterinary clinic dashboard (OVIForm). It displays client and pet information for hospital staff. Deployed on Vercel.

### Auth (three layers)

**Authentication** is Google OAuth (`signInWithGoogle`) or email/password (`signInWithPassword`, which exists for demo purposes). **Authorization** requires an active `profiles` row where `id = auth.uid()` and `is_active = true`.

1. **Proxy** (`proxy.ts`; Next 16 renamed `middleware.ts` to `proxy.ts`): the server-side gate.
   - It calls `supabase.auth.getUser()`. Signed-out users on non-public routes go to `/login`.
   - For signed-in users on a private route, `/login` or `/unauthorized`, it also queries `profiles` for an active row. Users without one go to `/unauthorized`. Authorized users who visit `/login` or `/unauthorized` go to `/dashboard`.
   - If the profile query fails, the request is let through and the client guard handles it.
   - Public routes: `/`, `/login`, `/unauthorized`, `/privacy-policy`, `/terms`, `/auth/*`.
   - Use `redirectWithCookies` for every redirect so refreshed session cookies are kept.
2. **Client** (`context/auth-context.tsx` and `components/protected-route.tsx`): controls the UI only.
   - `AuthProvider` exposes an explicit `authStatus`: `loading`, `signed_out`, `checking_profile`, `authorized`, `unauthorized` or `error`.
   - Redirect decisions must happen **only on final states**, never during `loading` or `checking_profile`.
   - `error` means the profile query failed after retries. It is not the same as `unauthorized`; `ProtectedRoute` shows a Retry button that calls `refreshProfile`.
   - `onAuthStateChange` is the single source of truth. Its handler is deferred with `setTimeout` to avoid an auth-lock deadlock.
   - The profile is re-checked only when the user id changes or on `USER_UPDATED`, never on a token refresh.
   - `isLoading` and `isAuthorized` are derived from `authStatus` for backward compatibility.
3. **Data** (Supabase RLS and edge functions): what actually protects the data.
   - Hospital-scoped tables filter on `internal.current_user_hospital_v2_id()`, which only returns a hospital for an active profile.
   - The `profiles` read policy matches `id = auth.uid()`.
   - Admin actions go through the `admin-manage-user` edge function, which checks on the server that the caller is an active Admin. The role check on the `/admin` page is cosmetic only.

`/auth/callback` (`app/auth/callback/route.ts`) exchanges the OAuth code for session cookies. On a provider error, a missing code or a failed exchange, it redirects to `/login?error=oauth`. On success it redirects to `/dashboard`.

### Supabase Client Setup

- **Browser client**: `utils/supabase/client.ts`. Used in client components and `lib/edgeFunctions.ts`. It also exports the `Profile` and `ProfileRole` types.
- **Server clients**: `utils/supabase/server.ts`.
  - `createSupabaseServerClient()` is for route handlers.
  - `createSupabaseMiddlewareClient()` is for `proxy.ts`.
  - Both use cookie-based auth from `@supabase/ssr`.
- **`utils/supabase.ts`**: re-exports the browser client and defines row types (`ClientRow`, `PetRow`, `HospitalRow`, `Submission`). The client and pet grids use it.
- Generated DB types are in `types/supabase.ts`.

### Data Model

- `profiles` table: links users to hospitals.
  - Columns: `id` (= auth user id), `hospital_id`, `email`, `role` (Admin | Doctor | Vet Tech), `is_active`, `created_at`.
  - `admin-manage-user` creates profile rows and always sets `id` to the auth user's id.
- `hospitals` table: `id`, `name`, `slug`.
- Edge functions in `supabase/functions/`:
  - `get-hospital` resolves the current user's hospital by trying user id first, then email.
  - `admin-manage-user` lists and creates/updates users and hospitals, for Admins only.
- Migrations are in `supabase/migrations/`.

### Key Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL` (production URL for OAuth redirect; falls back to `window.location.origin`)

### UI Stack

- Radix UI primitives (tabs, dialogs, dropdowns, toasts)
- Tailwind CSS with brand color `#56A0AE`
- `lucide-react` icons
- `next-themes` for dark/light mode (default: light)
- shadcn/ui components in `components/ui/`
