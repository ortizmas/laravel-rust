import { Form, usePage } from '@inertiajs/react';

import type { SharedProps } from '../types';
import { LogoutIcon } from './icons';
import { Avatar, Button, ButtonLink } from './ui';

export default function AuthNav() {
    const { auth } = usePage<SharedProps>().props;

    if (!auth.user) {
        return (
            <nav className="flex items-center gap-1 sm:gap-2">
                <ButtonLink href="/login" variant="ghost">
                    Entrar
                </ButtonLink>
                <ButtonLink href="/register">Criar conta</ButtonLink>
            </nav>
        );
    }

    return (
        <div className="flex items-center gap-3">
            <Avatar name={auth.user.name} />
            <div className="hidden leading-tight sm:block">
                <p className="text-sm font-medium">{auth.user.name}</p>
                <p className="text-xs text-fg-muted">{auth.user.email}</p>
            </div>

            <span className="hidden h-6 w-px bg-line sm:block" />

            <Form action="/logout" method="post">
                {({ processing }) => (
                    <Button type="submit" variant="ghost" disabled={processing} aria-label="Sair">
                        <LogoutIcon className="size-4" />
                        <span className="hidden sm:inline">Sair</span>
                    </Button>
                )}
            </Form>
        </div>
    );
}
