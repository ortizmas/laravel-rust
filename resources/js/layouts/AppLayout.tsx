import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import AuthNav from '../components/AuthNav';
import { Alert, cx, Logo } from '../components/ui';
import type { SharedProps } from '../types';

const navigation = [{ label: 'Posts', href: '/posts' }];

export default function AppLayout({ children }: { children: ReactNode }) {
    const { props, url } = usePage<SharedProps>();

    return (
        <div className="min-h-screen bg-canvas font-sans text-fg">
            <header className="sticky top-0 z-30 border-b border-line bg-canvas/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2.5">
                            <Logo name={props.name} />
                            <span className="hidden text-sm font-semibold tracking-tight sm:inline">{props.name}</span>
                        </Link>

                        <nav className="flex items-center gap-1">
                            {navigation.map((item) => {
                                const active = url.startsWith(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        aria-current={active ? 'page' : undefined}
                                        className={cx(
                                            'rounded-lg px-3 py-2 text-sm font-medium transition',
                                            active ? 'bg-surface-muted text-fg' : 'text-fg-muted hover:text-fg',
                                        )}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    <AuthNav />
                </div>
            </header>

            <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
                {props.status && <Alert>{props.status}</Alert>}

                {children}
            </main>
        </div>
    );
}
