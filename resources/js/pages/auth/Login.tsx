import { Form, Head, Link } from '@inertiajs/react';

const inputClass = 'rounded-sm border border-[#e3e3e0] bg-white px-3 py-2 dark:border-[#3E3E3A] dark:bg-[#161615]';

export default function Login() {
    return (
        <>
            <Head title="Entrar" />

            <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-6 bg-[#FDFDFC] p-6 text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <h1 className="text-2xl font-semibold">Entrar</h1>

                <Form action="/login" method="post" resetOnError={['password']} className="flex flex-col gap-4">
                    {({ errors, processing }) => (
                        <>
                            <div className="flex flex-col gap-1">
                                <label htmlFor="email" className="text-sm font-medium">
                                    E-mail
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    required
                                    autoFocus
                                    className={inputClass}
                                />
                                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
                            </div>

                            <div className="flex flex-col gap-1">
                                <label htmlFor="password" className="text-sm font-medium">
                                    Senha
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    autoComplete="current-password"
                                    required
                                    className={inputClass}
                                />
                                {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
                            </div>

                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" name="remember" />
                                Lembrar de mim
                            </label>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-sm bg-[#1b1b18] px-5 py-2 text-sm text-white hover:bg-black disabled:opacity-50 dark:bg-[#eeeeec] dark:text-[#1C1C1A]"
                            >
                                {processing ? 'Entrando...' : 'Entrar'}
                            </button>
                        </>
                    )}
                </Form>

                <p className="text-sm text-[#706f6c] dark:text-[#A1A09A]">
                    Não tem conta?{' '}
                    <Link href="/register" className="text-[#1b1b18] underline underline-offset-4 dark:text-[#EDEDEC]">
                        Criar conta
                    </Link>
                </p>
            </main>
        </>
    );
}
