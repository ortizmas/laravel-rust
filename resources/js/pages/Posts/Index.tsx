import { Form, Head, Link, usePage } from '@inertiajs/react';

import { CalendarIcon, ChevronRightIcon, DocumentIcon, TextIcon } from '../../components/icons';
import {
    Alert,
    Badge,
    Button,
    ButtonLink,
    buttonClass,
    Card,
    CardHeader,
    EmptyState,
    Field,
    Input,
    PageHeader,
    Stat,
    Textarea,
} from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { formatDate, readingTime, wordCount } from '../../lib/format';
import type { SharedProps } from '../../types';

interface Post {
    id: number;
    title: string;
    body: string;
    created_at: string;
}

interface Props {
    posts: Post[];
}

export default function Index({ posts }: Props) {
    const { auth } = usePage<SharedProps>().props;
    const recent = [...posts].sort((a, b) => b.created_at.localeCompare(a.created_at));
    const totalWords = posts.reduce((sum, post) => sum + wordCount(post.body), 0);
    const firstName = auth.user?.name.split(' ')[0];

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <PageHeader
                eyebrow="Dashboard"
                title={firstName ? `Olá, ${firstName}` : 'Posts'}
                description="Acompanhe e publique os posts da sua comunidade."
            />

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Stat label="Total de posts" value={posts.length.toLocaleString('pt-BR')} icon={<DocumentIcon />} />
                <Stat label="Palavras publicadas" value={totalWords.toLocaleString('pt-BR')} icon={<TextIcon />} />
                <Stat
                    label="Último post"
                    value={recent[0] ? formatDate(recent[0].created_at) : '—'}
                    icon={<CalendarIcon />}
                />
            </section>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
                <Card className="overflow-hidden lg:col-span-2">
                    <CardHeader title="Posts recentes" action={<Badge>{posts.length}</Badge>} />

                    {recent.length === 0 ? (
                        <EmptyState
                            icon={<DocumentIcon />}
                            title="Nenhum post ainda"
                            description={
                                auth.user
                                    ? 'Que tal escrever o primeiro? Ele vai aparecer aqui.'
                                    : 'Entre na sua conta para escrever o primeiro post.'
                            }
                            action={
                                auth.user ? (
                                    <a href="#novo-post" className={`${buttonClass()} lg:hidden`}>
                                        Escrever post
                                    </a>
                                ) : (
                                    <ButtonLink href="/login">Entrar</ButtonLink>
                                )
                            }
                        />
                    ) : (
                        <ul className="divide-y divide-line">
                            {recent.map((post) => (
                                <li key={post.id}>
                                    <Link
                                        href={`/posts/${post.id}`}
                                        className="group flex items-start gap-4 px-5 py-4 transition hover:bg-surface-muted/50"
                                    >
                                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                                            <h3 className="truncate font-medium group-hover:text-brand">
                                                {post.title}
                                            </h3>
                                            <p className="line-clamp-2 text-sm text-fg-muted">{post.body}</p>
                                            <div className="mt-1 flex items-center gap-2 text-xs text-fg-subtle">
                                                <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
                                                <span aria-hidden>·</span>
                                                <span>{readingTime(post.body)}</span>
                                            </div>
                                        </div>
                                        <ChevronRightIcon className="mt-1 size-4 shrink-0 text-fg-subtle transition group-hover:translate-x-0.5 group-hover:text-fg-muted" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>

                <Card id="novo-post" className="scroll-mt-24 p-5 lg:sticky lg:top-24">
                    {auth.user ? <Composer /> : <GuestCallout />}
                </Card>
            </div>
        </AppLayout>
    );
}

function Composer() {
    return (
        <Form action="/posts" method="post" resetOnSuccess className="flex flex-col gap-4">
            {({ errors, processing }) => {
                const otherErrors = Object.entries(errors).filter(([field]) => field !== 'title' && field !== 'body');

                return (
                    <>
                        <div className="flex flex-col gap-1">
                            <h2 className="text-base font-semibold">Novo post</h2>
                            <p className="text-sm text-fg-muted">Compartilhe algo com todo mundo.</p>
                        </div>

                        {otherErrors.length > 0 && (
                            <Alert tone="danger">
                                <ul className="errors">
                                    {otherErrors.map(([field, message]) => (
                                        <li key={field}>{message}</li>
                                    ))}
                                </ul>
                            </Alert>
                        )}

                        <Field label="Título" htmlFor="title" error={errors.title}>
                            <Input
                                id="title"
                                type="text"
                                name="title"
                                placeholder="Dê um título ao seu post"
                                aria-invalid={Boolean(errors.title)}
                            />
                        </Field>

                        <Field label="Conteúdo" htmlFor="body" error={errors.body}>
                            <Textarea
                                id="body"
                                name="body"
                                placeholder="Escreva seu post..."
                                rows={6}
                                aria-invalid={Boolean(errors.body)}
                            />
                        </Field>

                        <Button type="submit" disabled={processing} className="w-full">
                            {processing ? 'Publicando...' : 'Publicar post'}
                        </Button>
                    </>
                );
            }}
        </Form>
    );
}

function GuestCallout() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
                <h2 className="text-base font-semibold">Quer publicar?</h2>
                <p className="text-sm text-fg-muted">Entre na sua conta ou crie uma nova para escrever posts.</p>
            </div>
            <div className="flex flex-col gap-2">
                <ButtonLink href="/login" className="w-full">
                    Entrar
                </ButtonLink>
                <ButtonLink href="/register" variant="ghost" className="w-full">
                    Criar conta
                </ButtonLink>
            </div>
        </div>
    );
}
