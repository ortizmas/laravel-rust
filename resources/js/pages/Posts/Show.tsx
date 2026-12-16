import { Head, Link } from '@inertiajs/react';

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
        <>
            <Head title={post.title} />

            <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 bg-[#FDFDFC] p-6 text-[#1b1b18] lg:p-8 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <Link href="/posts" className="text-sm underline underline-offset-4">
                    ← Voltar para os posts
                </Link>

                <article className="flex flex-col gap-2">
                    <h1 className="text-2xl font-semibold">{post.title}</h1>
                    <time dateTime={post.created_at} className="text-sm text-[#706f6c] dark:text-[#A1A09A]">
                        {post.created_at.slice(0, 10)}
                    </time>
                    <p className="whitespace-pre-line">{post.body}</p>
                </article>
            </main>
        </>
    );
}
