import { Form, Head, Link, usePage } from '@inertiajs/react';

import AuthNav from '../../components/AuthNav';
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

    return (
        <>
            <Head title="Posts" />

            <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-10 bg-[#FDFDFC] p-6 text-[#1b1b18] lg:p-8 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <header className="flex items-center justify-between gap-4">
                    <h1 className="text-2xl font-semibold">Posts</h1>
                    <AuthNav />
                </header>

                {auth.user ? (
                    <Form action="/posts" method="post" resetOnSuccess className="flex flex-col gap-4">
                        {({ errors, processing }) => (
                            <>
                                {Object.keys(errors).length > 0 && (
                                    <ul className="errors text-sm text-red-600">
                                        {Object.entries(errors).map(([field, message]) => (
                                            <li key={field}>{message}</li>
                                        ))}
                                    </ul>
                                )}
                                <div className="flex flex-col gap-1">
                                    <input
                                        type="text"
                                        name="title"
                                        placeholder="Título"
                                        className="rounded-sm border border-[#e3e3e0] bg-white px-3 py-2 dark:border-[#3E3E3A] dark:bg-[#161615]"
                                    />
                                    {errors.title && <p className="text-sm text-red-600">{errors.title}</p>}
                                </div>

                                <div className="flex flex-col gap-1">
                                    <textarea
                                        name="body"
                                        placeholder="Escreva seu post..."
                                        rows={4}
                                        className="rounded-sm border border-[#e3e3e0] bg-white px-3 py-2 dark:border-[#3E3E3A] dark:bg-[#161615]"
                                    />
                                    {errors.body && <p className="text-sm text-red-600">{errors.body}</p>}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="self-start rounded-sm bg-[#1b1b18] px-5 py-1.5 text-sm text-white hover:bg-black disabled:opacity-50 dark:bg-[#eeeeec] dark:text-[#1C1C1A]"
                                >
                                    {processing ? 'Publicando...' : 'Publicar'}
                                </button>
                            </>
                        )}
                    </Form>
                ) : (
                    <p className="text-sm text-[#706f6c] dark:text-[#A1A09A]">
                        <Link href="/login" className="text-[#1b1b18] underline underline-offset-4 dark:text-[#EDEDEC]">
                            Entre
                        </Link>{' '}
                        para publicar um post.
                    </p>
                )}

                {posts.length === 0 ? (
                    <p className="text-[#706f6c] dark:text-[#A1A09A]">Nenhum post ainda.</p>
                ) : (
                    <ul className="flex flex-col gap-4">
                        {posts.map((post) => (
                            <li key={post.id} className="flex flex-col gap-1">
                                <Link href={`/posts/${post.id}`} className="font-medium underline underline-offset-4">
                                    {post.title}
                                </Link>
                                <time dateTime={post.created_at} className="text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                    {post.created_at.slice(0, 10)}
                                </time>
                            </li>
                        ))}
                    </ul>
                )}
            </main>
        </>
    );
}
