'use client';

import type React from 'react';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';
import { supabase, type Profile } from '@/utils/supabase/client';
import type { AuthChangeEvent, Session, User } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

/**
 * Explicit auth lifecycle. Redirect decisions must only be made on the final
 * states (signed_out, authorized, unauthorized). 'loading' and
 * 'checking_profile' are transitional; 'error' means we could not verify
 * access (network/DB failure) and is NOT the same as being unauthorized.
 */
export type AuthStatus =
    | 'loading'
    | 'signed_out'
    | 'checking_profile'
    | 'authorized'
    | 'unauthorized'
    | 'error';

type AuthContextType = {
    user: User | null;
    session: Session | null;
    profile: Profile | null;
    authStatus: AuthStatus;
    isLoading: boolean;
    isAuthorized: boolean;
    signInWithGoogle: () => Promise<void>;
    signInWithPassword: (
        email: string,
        password: string
    ) => Promise<{ error: string | null }>;
    signOut: () => Promise<void>;
    refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const PROFILE_RETRY_DELAYS_MS = [400, 1200];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type ProfileResult =
    | { kind: 'found'; profile: Profile }
    | { kind: 'missing' }
    | { kind: 'error' };

/**
 * Fetch the active profile for a user. Distinguishes "no row" (truly not
 * authorized) from a query failure (unknown — retry, never treat as denial).
 */
async function fetchActiveProfile(userId: string): Promise<ProfileResult> {
    for (let attempt = 0; ; attempt++) {
        const { data, error } = await supabase
            .from('profiles')
            .select('id, hospital_id, email, role, is_active, created_at')
            .eq('id', userId)
            .eq('is_active', true)
            .maybeSingle();

        if (!error) {
            return data
                ? { kind: 'found', profile: data as Profile }
                : { kind: 'missing' };
        }

        console.error('Error loading profile:', error.message);
        if (attempt >= PROFILE_RETRY_DELAYS_MS.length) {
            return { kind: 'error' };
        }
        await sleep(PROFILE_RETRY_DELAYS_MS[attempt]);
    }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [authStatus, setAuthStatus] = useState<AuthStatus>('loading');
    const router = useRouter();

    // Monotonic counter so a slow, stale profile request can never overwrite
    // the result of a newer one.
    const requestIdRef = useRef(0);
    // The user id whose profile is currently loaded (or being loaded).
    const profileUserIdRef = useRef<string | null>(null);

    const loadProfileFor = useCallback(async (userId: string) => {
        const requestId = ++requestIdRef.current;
        profileUserIdRef.current = userId;
        setAuthStatus('checking_profile');

        const result = await fetchActiveProfile(userId);
        if (requestId !== requestIdRef.current) return; // superseded

        if (result.kind === 'found') {
            setProfile(result.profile);
            setAuthStatus('authorized');
        } else if (result.kind === 'missing') {
            setProfile(null);
            setAuthStatus('unauthorized');
        } else {
            setProfile(null);
            setAuthStatus('error');
        }
    }, []);

    const clearAuth = useCallback(() => {
        requestIdRef.current++; // cancel any in-flight profile load
        profileUserIdRef.current = null;
        setSession(null);
        setUser(null);
        setProfile(null);
        setAuthStatus('signed_out');
    }, []);

    const handleAuthEvent = useCallback(
        (event: AuthChangeEvent, nextSession: Session | null) => {
            if (!nextSession) {
                clearAuth();
                return;
            }

            setSession(nextSession);
            setUser(nextSession.user);

            const isNewUser =
                nextSession.user.id !== profileUserIdRef.current;

            // Token refreshes keep the same user — never re-check (and never
            // risk a transient failure kicking a valid user out mid-session).
            if (isNewUser || event === 'USER_UPDATED') {
                // Set 'checking_profile' synchronously, in the same batch as
                // setUser, so no render ever sees user && !loading && !profile.
                setAuthStatus('checking_profile');
                void loadProfileFor(nextSession.user.id);
            }
        },
        [clearAuth, loadProfileFor]
    );

    useEffect(() => {
        // INITIAL_SESSION fires on subscribe with the stored session (or null),
        // so this listener is the single source of truth.
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, nextSession) => {
            // Defer: calling Supabase APIs inside this callback can deadlock
            // on the auth lock.
            setTimeout(() => handleAuthEvent(event, nextSession), 0);
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [handleAuthEvent]);

    const refreshProfile = useCallback(async () => {
        const userId = profileUserIdRef.current;
        if (!userId) return;
        await loadProfileFor(userId);
    }, [loadProfileFor]);

    const signInWithGoogle = async () => {
        try {
            const siteUrl =
                process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
            const redirectUrl = `${siteUrl.replace(/\/$/, '')}/auth/callback`;

            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: redirectUrl,
                },
            });
            if (error) throw error;
        } catch (error) {
            console.error('Error signing in with Google:', error);
        }
    };

    const signInWithPassword = async (email: string, password: string) => {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) {
            // Log only the status code: never the password or the raw error.
            console.error(
                'Email/password sign-in failed:',
                error.status ?? 'unknown'
            );
            // One generic message so the UI can't reveal whether the email exists.
            return { error: 'Invalid email or password.' };
        }
        return { error: null };
    };

    const signOut = async () => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
        } catch (error) {
            console.error('Error signing out:', error);
        } finally {
            clearAuth();
            router.replace('/login');
            router.refresh();
        }
    };

    const value: AuthContextType = {
        user,
        session,
        profile,
        authStatus,
        isLoading: authStatus === 'loading' || authStatus === 'checking_profile',
        isAuthorized: authStatus === 'authorized',
        signInWithGoogle,
        signInWithPassword,
        signOut,
        refreshProfile,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
