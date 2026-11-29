'use client';

import type React from 'react';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProtectedRoute({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const { authStatus, refreshProfile } = useAuth();
    const router = useRouter();

    // Proxy is the server-side gate. This client guard only acts on *final*
    // auth states so a profile lookup still in flight can never trigger a
    // false redirect to /unauthorized.
    useEffect(() => {
        if (authStatus === 'signed_out') {
            router.replace('/login');
        } else if (authStatus === 'unauthorized') {
            router.replace('/unauthorized');
        }
    }, [authStatus, router]);

    if (authStatus === 'authorized') {
        return <>{children}</>;
    }

    if (authStatus === 'error') {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
                <p className="text-sm text-muted-foreground">
                    We couldn&apos;t verify your access. Check your connection
                    and try again.
                </p>
                <Button
                    onClick={() => void refreshProfile()}
                    className="bg-[#03045E] text-[#FEFEFE] hover:bg-[#03045E]/90"
                >
                    Retry
                </Button>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#56A0AE]" />
        </div>
    );
}
