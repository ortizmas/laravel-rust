import { Form } from '@inertiajs/react';

import { Button, Checkbox, Field, Input, TextLink } from '../../components/ui';
import AuthLayout from '../../layouts/AuthLayout';

export default function Login() {
    return (
        <AuthLayout
            title="Entrar"
            description="Bem-vindo de volta. Entre com seu e-mail e senha."
            footer={
                <>
                    Não tem conta? <TextLink href="/register">Criar conta</TextLink>
                </>
            }
        >
            <Form action="/login" method="post" resetOnError={['password']} className="flex flex-col gap-5">
                {({ errors, processing }) => (
                    <>
                        <Field label="E-mail" htmlFor="email" error={errors.email}>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                placeholder="voce@exemplo.com"
                                required
                                autoFocus
                                aria-invalid={Boolean(errors.email)}
                            />
                        </Field>

                        <Field label="Senha" htmlFor="password" error={errors.password}>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                autoComplete="current-password"
                                required
                                aria-invalid={Boolean(errors.password)}
                            />
                        </Field>

                        <Checkbox name="remember" label="Lembrar de mim" />

                        <Button type="submit" disabled={processing} className="w-full">
                            {processing ? 'Entrando...' : 'Entrar'}
                        </Button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
