import { Form, Link, usePage } from '@inertiajs/react';

import type { SharedProps } from '../types';

export default function AuthNav() {
    const { auth } = usePage<SharedProps>().props;

    if (!auth.user) {
        return (
            <nav className="flex items-center gap-4 text-sm">
                <Link href="/login" className="underline underline-offset-4">
                    Entrar
                </Link>
                <Link href="/register" className="underline underline-offset-4">
                    Criar conta
                </Link>
            </nav>
        );
    }

    return (
        <nav className="flex items-center gap-4 text-sm">
            <span className="text-[#706f6c] dark:text-[#A1A09A]">Olá, {auth.user.name}</span>
            <Form action="/logout" method="post">
                {({ processing }) => (
                    <button
                        type="submit"
                        disabled={processing}
                        className="underline underline-offset-4 disabled:opacity-50"
                    >
                        Sair
                    </button>
                )}
            </Form>
        </nav>
    );
}
