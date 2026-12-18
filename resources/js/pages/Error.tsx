import { Head } from '@inertiajs/react';

import { ButtonLink, Card } from '../components/ui';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-canvas px-4 font-sans text-fg">
            <Head title={`${error.status}`} />

            <Card className="flex w-full max-w-md flex-col items-center gap-4 p-8 text-center sm:p-10">
                <span className="text-5xl font-semibold tracking-tight text-brand">{error.status}</span>
                <p className="text-sm text-fg-muted">{error.message}</p>
                <ButtonLink href="/posts" variant="secondary" className="mt-2">
                    Voltar para o início
                </ButtonLink>
            </Card>
        </div>
    );
}
