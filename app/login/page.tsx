'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
    const { authStatus, signInWithGoogle, signInWithPassword, isLoading } =
        useAuth();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    // Show a generic message if the OAuth callback bounced back with an error.
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get('error')) {
            setFormError('Sign-in failed. Please try again.');
        }
    }, []);

    // Only redirect on final auth states — never while the profile lookup is
    // still in flight (that was the source of false /unauthorized redirects).
    useEffect(() => {
        if (authStatus === 'authorized') {
            router.replace('/dashboard');
        } else if (authStatus === 'unauthorized') {
            router.replace('/unauthorized');
        } else if (authStatus === 'error') {
            setIsSubmitting(false);
            setFormError(
                "Signed in, but we couldn't verify your access. Please try again."
            );
        }
    }, [authStatus, router]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormError(null);
        setIsSubmitting(true);
        const { error } = await signInWithPassword(
            email.trim(),
            password
        ).catch(() => ({ error: 'Sign-in failed. Please try again.' }));
        if (error) {
            setFormError(error);
            setPassword('');
            setIsSubmitting(false);
        }
        // On success keep the spinner: the redirect effect takes over once
        // the profile check settles.
    };

    return (
        <div className="min-h-screen w-full bg-[#FEFEFE] flex flex-col">
            <div className="flex w-full py-6 items-center justify-center border-b border-[#737373]/20 bg-[#03045E] shadow-sm">
                <h1 className="text-3xl font-bold text-[#FEFEFE]">OVIForm</h1>
            </div>
            <main className="flex-1 flex items-center justify-center">
                <Card className="w-full max-w-md border-[#56A0AE]">
                    <CardHeader className="space-y-1 text-center">
                        <CardTitle className="text-2xl font-bold">
                            Login
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        <div className="text-center text-sm text-muted-foreground">
                            <p>
                                Only{' '}
                                <span className="font-bold">
                                    authorized users
                                </span>{' '}
                                can access this dashboard
                            </p>
                        </div>
                        <form
                            onSubmit={handleSubmit}
                            className="flex flex-col gap-3"
                        >
                            <Input
                                type="email"
                                autoComplete="email"
                                aria-label="Email"
                                placeholder="Email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isSubmitting}
                                className="border-[#56A0AE] focus-visible:ring-[#56A0AE]"
                            />
                            <Input
                                type="password"
                                autoComplete="current-password"
                                aria-label="Password"
                                placeholder="Password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isSubmitting}
                                className="border-[#56A0AE] focus-visible:ring-[#56A0AE]"
                            />
                            {formError && (
                                <p
                                    role="alert"
                                    className="text-sm text-red-600"
                                >
                                    {formError}
                                </p>
                            )}
                            <Button
                                type="submit"
                                className="flex w-full items-center gap-2 bg-[#03045E] text-[#FEFEFE] hover:bg-[#03045E]/90"
                                disabled={isSubmitting || isLoading}
                            >
                                {isSubmitting && (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                )}
                                Sign in
                            </Button>
                        </form>
                        <div className="flex items-center gap-3 text-sm text-[#737373]">
                            <div className="h-px flex-1 bg-[#737373]/30" />
                            <span>or</span>
                            <div className="h-px flex-1 bg-[#737373]/30" />
                        </div>
                        <Button
                            type="button"
                            variant="outline"
                            className="flex w-full items-center gap-2 border-[#56A0AE] hover:bg-[#03045E] hover:text-[#FEFEFE]"
                            onClick={signInWithGoogle}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <svg viewBox="0 0 24 24" className="h-5 w-5">
                                    <path
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                        fill="#4285F4"
                                    />
                                    <path
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                        fill="#34A853"
                                    />
                                    <path
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                        fill="#FBBC05"
                                    />
                                    <path
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                        fill="#EA4335"
                                    />
                                </svg>
                            )}
                            Sign in with Google
                        </Button>
                    </CardContent>
                </Card>
            </main>
            <footer className="py-6">
                <div className="flex flex-col items-center gap-2 text-sm text-[#737373]">
                    <p>&copy; OVIForm. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/privacy-policy"
                            className="text-[#56A0AE] underline underline-offset-4"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            href="/terms"
                            className="text-[#56A0AE] underline underline-offset-4"
                        >
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
