import { Form } from '@inertiajs/react';

import { Button, Field, Input, TextLink } from '../../components/ui';
import AuthLayout from '../../layouts/AuthLayout';

export default function Register() {
    return (
        <AuthLayout
            title="Criar conta"
            description="Leva menos de um minuto para começar a publicar."
            footer={
                <>
                    Já tem conta? <TextLink href="/login">Entrar</TextLink>
                </>
            }
        >
            <Form
                action="/register"
                method="post"
                resetOnError={['password', 'password_confirmation']}
                className="flex flex-col gap-5"
            >
                {({ errors, processing }) => (
                    <>
                        <Field label="Nome" htmlFor="name" error={errors.name}>
                            <Input
                                id="name"
                                type="text"
                                name="name"
                                autoComplete="name"
                                required
                                autoFocus
                                aria-invalid={Boolean(errors.name)}
                            />
                        </Field>

                        <Field label="E-mail" htmlFor="email" error={errors.email}>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                placeholder="voce@exemplo.com"
                                required
                                aria-invalid={Boolean(errors.email)}
                            />
                        </Field>

                        <Field label="Senha" htmlFor="password" error={errors.password}>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                required
                                aria-invalid={Boolean(errors.password)}
                            />
                        </Field>

                        <Field
                            label="Confirmar senha"
                            htmlFor="password_confirmation"
                            error={errors.password_confirmation}
                        >
                            <Input
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                autoComplete="new-password"
                                required
                                aria-invalid={Boolean(errors.password_confirmation)}
                            />
                        </Field>

                        <Button type="submit" disabled={processing} className="w-full">
                            {processing ? 'Criando...' : 'Criar conta'}
                        </Button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
