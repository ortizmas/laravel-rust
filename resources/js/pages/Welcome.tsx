import { Head, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { BoltIcon, DocumentIcon, ShieldIcon, TextIcon, CalendarIcon } from '../components/icons';
import { ButtonLink, Card } from '../components/ui';
import AppLayout from '../layouts/AppLayout';
import type { SharedProps } from '../types';

interface Props {
    laravelVersion: string;
}

const features = [
    {
        icon: <DocumentIcon />,
        title: 'Publique em segundos',
        description: 'Escreva um título, conte sua ideia e publique. Seus posts aparecem na hora para todo mundo.',
    },
    {
        icon: <ShieldIcon />,
        title: 'Conta segura',
        description: 'Cadastro e login com sessão protegida. Só quem entrou na conta consegue publicar.',
    },
    {
        icon: <BoltIcon />,
        title: 'Rápido como Rust',
        description: 'O backend roda em Rust com Laravel for Rust, e o frontend é React com Inertia.',
    },
];

export default function Welcome({ laravelVersion }: Props) {
    const { auth, name } = usePage<SharedProps>().props;

    return (
        <AppLayout>
            <Head title="Início" />

            <section className="flex flex-col items-center gap-6 pt-6 text-center sm:pt-12">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-fg-muted shadow-xs">
                    <span className="size-1.5 rounded-full bg-brand" />
                    Feito com Laravel for Rust v{laravelVersion}
                </span>

                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                    Escreva, publique e <span className="text-brand">compartilhe ideias</span>.
                </h1>

                <p className="max-w-xl text-base text-fg-muted sm:text-lg">
                    {name} é o lugar para a sua comunidade publicar posts e acompanhar tudo num painel simples.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                    {auth.user ? (
                        <ButtonLink href="/posts" size="lg">
                            Ir para o dashboard
                        </ButtonLink>
                    ) : (
                        <>
                            <ButtonLink href="/register" size="lg">
                                Criar conta grátis
                            </ButtonLink>
                            <ButtonLink href="/posts" variant="secondary" size="lg">
                                Ver posts
                            </ButtonLink>
                        </>
                    )}
                </div>
            </section>

            <DashboardPreview />

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {features.map((feature) => (
                    <Card key={feature.title} className="flex flex-col gap-3 p-6">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                            {feature.icon}
                        </span>
                        <h2 className="font-semibold">{feature.title}</h2>
                        <p className="text-sm text-fg-muted">{feature.description}</p>
                    </Card>
                ))}
            </section>

            {!auth.user && (
                <section className="flex flex-col items-center gap-4 rounded-2xl bg-inverse px-6 py-12 text-center text-on-inverse sm:py-16">
                    <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Pronto para começar?</h2>
                    <p className="max-w-md text-sm opacity-70">Crie sua conta e publique seu primeiro post agora.</p>
                    <ButtonLink href="/register" variant="brand" className="mt-2">
                        Criar conta
                    </ButtonLink>
                </section>
            )}

            <footer className="flex flex-col items-center justify-between gap-2 border-t border-line pt-6 text-xs text-fg-subtle sm:flex-row">
                <span>{name}</span>
                <span>Laravel for Rust v{laravelVersion}</span>
            </footer>
        </AppLayout>
    );
}

function DashboardPreview() {
    return (
        <Card aria-hidden className="mx-auto w-full max-w-4xl overflow-hidden p-2 shadow-xl shadow-black/5">
            <div className="flex flex-col gap-4 rounded-xl border border-line bg-canvas p-4 sm:p-6">
                <div className="grid grid-cols-3 gap-3">
                    <PreviewStat icon={<DocumentIcon className="size-4" />} value="128" />
                    <PreviewStat icon={<TextIcon className="size-4" />} value="42 mil" />
                    <PreviewStat icon={<CalendarIcon className="size-4" />} value="Hoje" />
                </div>
                <div className="flex flex-col divide-y divide-line rounded-xl border border-line bg-surface">
                    {[70, 55, 62].map((width) => (
                        <div key={width} className="flex flex-col gap-2 px-4 py-3">
                            <span className="h-2.5 rounded-full bg-fg/15" style={{ width: `${width / 2}%` }} />
                            <span className="h-2 rounded-full bg-fg/8" style={{ width: `${width}%` }} />
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
}

function PreviewStat({ icon, value }: { icon: ReactNode; value: string }) {
    return (
        <div className="flex flex-col items-start gap-2 rounded-xl border border-line bg-surface p-3 sm:flex-row sm:items-center">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                {icon}
            </span>
            <span className="truncate text-sm font-semibold">{value}</span>
        </div>
    );
}
