# OVIForm Authentication

## Overview

Auth has three layers, and each has a different job:

| Layer | Runs on | Job | Can be bypassed? |
|---|---|---|---|
| `proxy.ts` | Server, before every page | Checks the user is logged in **and** has an active profile | No. This is the real page gate. |
| `AuthProvider` + `ProtectedRoute` | Browser | Decides what the UI shows (spinner, retry screen, redirects) | Yes. It only shapes the user experience. |
| Postgres RLS + edge functions | Supabase | Decides what data the user can read or write | No. This is what protects the data. |

- **Authentication** means signing in with Google OAuth or with email and password.
- **Authorization** means the user has a `profiles` row where `id = auth user id` and `is_active = true`.

## Files

**Sign-in and session**
- `context/auth-context.tsx`: sign-in and sign-out functions, plus the client-side auth state machine
- `app/login/page.tsx`: login UI with email/password and Google
- `app/auth/callback/route.ts`: the server route that receives the OAuth redirect and exchanges the code for session cookies
- `utils/supabase/client.ts`: the browser Supabase client, which stores the session in cookies
- `utils/supabase/server.ts`: the server clients (`createSupabaseServerClient` for route handlers, `createSupabaseMiddlewareClient` for the proxy)

**Page gating**
- `proxy.ts`: the server-side gate (Next 16 renamed `middleware.ts` to `proxy.ts`)
- `components/protected-route.tsx`: the client wrapper used by `/dashboard` and `/admin`
- `app/unauthorized/page.tsx`: the access-denied page, with "Try again" and "Sign out" buttons
- `app/layout.tsx`: wraps the whole app in `<AuthProvider>`

**Data protection**
- `supabase/migrations/20260612033709_*.sql`: `internal.current_user_hospital_v2_id()` returns the hospital of the active profile matching `auth.uid()`
- `supabase/migrations/20260612033732_*.sql`: RLS that limits clients, pets and hospitals to the user's own hospital
- `supabase/migrations/20261127000000_profiles_select_by_uid.sql`: lets a user read only their own `profiles` row, matched by `id = auth.uid()`
- `supabase/functions/admin-manage-user/`: verifies the caller's token and confirms on the server that they're an active Admin
- `supabase/functions/get-hospital/`: verifies the caller's token and looks up their hospital

## Sign-in flow

**Google OAuth**
1. `signInWithGoogle()` sends the user to Google, with the redirect set to `<site>/auth/callback`.
2. `/auth/callback` checks the response:
   - If the URL has `?error`, or there is no `code`, it redirects to `/login?error=oauth`.
   - Otherwise it calls `exchangeCodeForSession(code)`, which sets the auth cookies.
   - If the exchange fails, it redirects to `/login?error=oauth`. If it succeeds, it redirects to `/dashboard`.
3. `proxy.ts` checks authorization on `/dashboard`.
4. `AuthProvider` loads the profile in the browser.

**Email/password**: `signInWithPassword()` sets the session directly in the browser. On failure it always shows "Invalid email or password." so nobody can tell whether an email is registered.

## `proxy.ts` (server gate)

```
getUser()   ← checks the JWT and refreshes the cookies if needed
├─ no user + private route            → /login
├─ no user + public route             → let through
└─ user on a private route, /login or /unauthorized:
     query profiles WHERE id = user.id AND is_active = true
     ├─ DB error                      → let through (client shows a retry screen)
     ├─ no profile + private or /login → /unauthorized
     ├─ profile + /login or /unauthorized → /dashboard
     └─ otherwise                     → let through
```

- Public routes are `/`, `/login`, `/unauthorized`, `/privacy-policy`, `/terms` and `/auth/*`.
- `redirectWithCookies` copies refreshed session cookies onto every redirect.

## `AuthProvider` state machine

```
loading ──► signed_out
   └──► checking_profile ──► authorized
                         ├─► unauthorized   (query worked, no active row)
                         └─► error          (query failed after 3 tries)
```

- **Single source of truth:** all state comes from `onAuthStateChange`. The handler runs inside `setTimeout(..., 0)` so it can't deadlock on Supabase's auth lock.
- **No re-check on token refresh:** the profile reloads only when the user id changes or on `USER_UPDATED`.
- **Retries:** the profile query retries after 400 ms and again after 1200 ms. "No row" and "query failed" are kept separate, so a DB error is never treated as being denied.
- **Race protection:** `requestIdRef` throws away the results of outdated requests.
- **Sign-out:** state is always cleared and the user goes to `/login`, even if the API call fails. `router.refresh()` makes the proxy run again.
- **Compatibility:** `isLoading` and `isAuthorized` still exist and are computed from `authStatus`.

## Client page guards

All guards act **only on final states**, never during `loading` or `checking_profile`:

- **ProtectedRoute**:
  - `authorized`: shows the page
  - `signed_out`: goes to `/login`
  - `unauthorized`: goes to `/unauthorized`
  - `error`: shows a Retry button
  - anything else: shows a spinner
- **Login page**: goes to `/dashboard` or `/unauthorized` once the status is final. It shows an error message on `error` or `?error=oauth`.
- **Unauthorized page**: goes to `/dashboard` if the user turns out to be authorized, or to `/login` if signed out. "Try again" checks the profile again.

## Data security

- Clients, pets and hospitals are returned only when `hospital_id = current_user_hospital_v2_id()`. A user with no profile or an inactive one gets no rows, even if they get past every UI check.
- The `profiles` read policy now matches on `id = auth.uid()`. It used to match the JWT email, which was case-sensitive.
- On `/admin`, the role check in the browser is cosmetic. `admin-manage-user` does the real Admin check.

## Notes

- **Migration not applied yet:** `20261127000000_profiles_select_by_uid.sql` is still untracked. Apply it to the remote database.
- **CLAUDE.md is out of date:** it still refers to `middleware.ts` and says sign-in is Google only.
- **DB errors in the proxy:** the proxy lets requests through when the profile query fails. RLS still protects the data.
- **Extra query per page load:** the proxy runs one `profiles` primary-key lookup on each page load.
