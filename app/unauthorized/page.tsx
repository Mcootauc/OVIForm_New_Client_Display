'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { AlertTriangle, Loader2 } from 'lucide-react';

export default function UnauthorizedPage() {
    const { user, authStatus, signOut, refreshProfile } = useAuth();
    const router = useRouter();

    // Recover from a stale redirect: if access is actually granted, leave.
    useEffect(() => {
        if (authStatus === 'authorized') {
            router.replace('/dashboard');
        } else if (authStatus === 'signed_out') {
            router.replace('/login');
        }
    }, [authStatus, router]);

    const isChecking =
        authStatus === 'loading' || authStatus === 'checking_profile';

    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4">
            <Card className="w-full max-w-md border-red-900/20">
                <CardHeader className="space-y-1 text-center">
                    <div className="flex justify-center">
                        <AlertTriangle className="h-12 w-12 text-red-500" />
                    </div>
                    <CardTitle className="text-2xl font-bold">
                        Access Denied
                    </CardTitle>
                    <CardDescription>
                        You don&apos;t have permission to access this dashboard
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-center">
                    {user?.email && (
                        <p className="text-sm">
                            Signed in as{' '}
                            <span className="font-semibold">{user.email}</span>
                        </p>
                    )}
                    <p className="text-sm text-muted-foreground">
                        This dashboard is restricted to authorized users only.
                        If you believe you should have access, please contact
                        the administrator.
                    </p>
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                    <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => void refreshProfile()}
                        disabled={isChecking || !user}
                    >
                        {isChecking && (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Try again
                    </Button>
                    <Button
                        variant="destructive"
                        className="w-full"
                        onClick={signOut}
                    >
                        Sign Out
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
