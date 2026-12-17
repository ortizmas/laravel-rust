import { Form, Head, Link } from '@inertiajs/react';

const inputClass = 'rounded-sm border border-[#e3e3e0] bg-white px-3 py-2 dark:border-[#3E3E3A] dark:bg-[#161615]';

export default function Register() {
    return (
        <>
            <Head title="Criar conta" />

            <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-6 bg-[#FDFDFC] p-6 text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <h1 className="text-2xl font-semibold">Criar conta</h1>

                <Form
                    action="/register"
                    method="post"
                    resetOnError={['password', 'password_confirmation']}
                    className="flex flex-col gap-4"
                >
                    {({ errors, processing }) => (
                        <>
                            <div className="flex flex-col gap-1">
                                <label htmlFor="name" className="text-sm font-medium">
                                    Nome
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    autoComplete="name"
                                    required
                                    autoFocus
                                    className={inputClass}
                                />
                                {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
                            </div>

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
                                    autoComplete="new-password"
                                    required
                                    className={inputClass}
                                />
                                {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
                            </div>

                            <div className="flex flex-col gap-1">
                                <label htmlFor="password_confirmation" className="text-sm font-medium">
                                    Confirmar senha
                                </label>
                                <input
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    autoComplete="new-password"
                                    required
                                    className={inputClass}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-sm bg-[#1b1b18] px-5 py-2 text-sm text-white hover:bg-black disabled:opacity-50 dark:bg-[#eeeeec] dark:text-[#1C1C1A]"
                            >
                                {processing ? 'Criando...' : 'Criar conta'}
                            </button>
                        </>
                    )}
                </Form>

                <p className="text-sm text-[#706f6c] dark:text-[#A1A09A]">
                    Já tem conta?{' '}
                    <Link href="/login" className="text-[#1b1b18] underline underline-offset-4 dark:text-[#EDEDEC]">
                        Entrar
                    </Link>
                </p>
            </main>
        </>
    );
}
