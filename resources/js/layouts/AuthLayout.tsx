import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { Alert, Card, Logo } from '../components/ui';
import type { SharedProps } from '../types';

interface Props {
    title: string;
    description: string;
    footer: ReactNode;
    children: ReactNode;
}

export default function AuthLayout({ title, description, footer, children }: Props) {
    const { name, status } = usePage<SharedProps>().props;

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-canvas px-4 py-12 font-sans text-fg">
            <Head title={title} />

            <Link href="/" className="flex items-center gap-2.5">
                <Logo name={name} />
                <span className="text-sm font-semibold tracking-tight">{name}</span>
            </Link>

            <main className="flex w-full max-w-sm flex-col gap-6">
                <div className="flex flex-col gap-1 text-center">
                    <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
                    <p className="text-sm text-fg-muted">{description}</p>
                </div>

                {status && <Alert>{status}</Alert>}

                <Card className="p-6 sm:p-8">{children}</Card>

                <p className="text-center text-sm text-fg-muted">{footer}</p>
            </main>
        </div>
    );
}
