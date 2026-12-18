import { Head, Link } from '@inertiajs/react';

import { ChevronLeftIcon } from '../../components/icons';
import { Card } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import { formatDate, readingTime } from '../../lib/format';

interface Post {
    id: number;
    title: string;
    body: string;
    created_at: string;
}

interface Props {
    post: Post;
}

export default function Show({ post }: Props) {
    return (
        <AppLayout>
            <Head title={post.title} />

            <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
                <Link
                    href="/posts"
                    className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-fg-muted transition hover:text-fg"
                >
                    <ChevronLeftIcon className="size-4" />
                    Voltar para os posts
                </Link>

                <Card className="flex flex-col gap-6 p-6 sm:p-10">
                    <header className="flex flex-col gap-3 border-b border-line pb-6">
                        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-4xl">{post.title}</h1>
                        <div className="flex items-center gap-2 text-sm text-fg-muted">
                            <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
                            <span aria-hidden>·</span>
                            <span>{readingTime(post.body)}</span>
                        </div>
                    </header>

                    <p className="text-base leading-relaxed whitespace-pre-line text-fg/85 sm:text-lg sm:leading-8">
                        {post.body}
                    </p>
                </Card>
            </div>
        </AppLayout>
    );
}
