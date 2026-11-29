import { createSupabaseServerClient } from '@/utils/supabase/server';
import { type NextRequest, NextResponse } from 'next/server';

// Handles the Google OAuth login handshake.
export async function GET(request: NextRequest) {
    const requestUrl = new URL(request.url);
    const loginWithError = () =>
        NextResponse.redirect(new URL('/login?error=oauth', requestUrl.origin));

    // Supabase/Google report failures (e.g. user cancelled consent) via query
    // params instead of a code. Never forward the raw description to the UI.
    if (requestUrl.searchParams.get('error')) {
        console.error(
            'OAuth callback error:',
            requestUrl.searchParams.get('error')
        );
        return loginWithError();
    }

    // One-time authorization code from the OAuth provider.
    const code = requestUrl.searchParams.get('code');
    if (!code) {
        return loginWithError();
    }

    // Exchange the code for a session server-side; this sets the auth cookies.
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
        console.error('OAuth code exchange failed:', error.status ?? 'unknown');
        return loginWithError();
    }

    // Authorization (active profile) is enforced by proxy.ts on /dashboard.
    return NextResponse.redirect(new URL('/dashboard', requestUrl.origin));
}
