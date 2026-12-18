import { Link } from '@inertiajs/react';
import type {
    ButtonHTMLAttributes,
    ComponentProps,
    HTMLAttributes,
    InputHTMLAttributes,
    ReactNode,
    TextareaHTMLAttributes,
} from 'react';

import { initials } from '../lib/format';

export function cx(...classes: Array<string | false | null | undefined>): string {
    return classes.filter(Boolean).join(' ');
}

type ButtonVariant = 'primary' | 'brand' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

const buttonVariants: Record<ButtonVariant, string> = {
    primary: 'bg-inverse text-on-inverse shadow-xs hover:bg-inverse-hover',
    secondary: 'border border-line-strong bg-surface text-fg shadow-xs hover:bg-surface-muted',
    ghost: 'text-fg-muted hover:bg-surface-muted hover:text-fg',
    brand: 'bg-brand text-white shadow-xs shadow-brand/30 hover:bg-brand/90',
};

const buttonSizes: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5',
    md: 'px-4 py-2',
    lg: 'px-6 py-2.5',
};

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md'): string {
    return cx(
        'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
        buttonVariants[variant],
        buttonSizes[size],
    );
}

interface ButtonStyle {
    variant?: ButtonVariant;
    size?: ButtonSize;
}

export function Button({
    variant,
    size,
    className,
    type = 'button',
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle) {
    return <button type={type} className={cx(buttonClass(variant, size), className)} {...props} />;
}

export function ButtonLink({
    variant,
    size,
    className,
    ...props
}: Omit<ComponentProps<typeof Link>, 'size'> & ButtonStyle) {
    return <Link className={cx(buttonClass(variant, size), className)} {...props} />;
}

export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
    return (
        <Link
            className={cx(
                'font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg',
                className,
            )}
            {...props}
        />
    );
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cx('rounded-2xl border border-line bg-surface shadow-xs', className)} {...props} />;
}

export function CardHeader({ title, action }: { title: ReactNode; action?: ReactNode }) {
    return (
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
            <h2 className="text-base font-semibold">{title}</h2>
            {action}
        </div>
    );
}

const control =
    'w-full rounded-lg border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-fg shadow-xs transition placeholder:text-fg-subtle focus:border-fg focus:ring-4 focus:ring-ring focus:outline-none aria-invalid:border-red-500 aria-invalid:focus:ring-red-500/15';

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
    return <input className={cx(control, className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return <textarea className={cx(control, 'resize-y', className)} {...props} />;
}

export function Checkbox({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode }) {
    return (
        <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" className="size-4 rounded accent-brand" {...props} />
            {label}
        </label>
    );
}

export function Field({
    label,
    htmlFor,
    error,
    children,
}: {
    label: ReactNode;
    htmlFor: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={htmlFor} className="text-sm font-medium">
                {label}
            </label>
            {children}
            {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        </div>
    );
}

type AlertTone = 'success' | 'danger';

const alertTones: Record<AlertTone, string> = {
    success:
        'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300',
    danger: 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300',
};

export function Alert({
    tone = 'success',
    className,
    ...props
}: HTMLAttributes<HTMLDivElement> & { tone?: AlertTone }) {
    return (
        <div
            role={tone === 'danger' ? 'alert' : 'status'}
            className={cx('rounded-xl border px-4 py-3 text-sm', alertTones[tone], className)}
            {...props}
        />
    );
}

export function Badge({ children }: { children: ReactNode }) {
    return (
        <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-fg-muted">
            {children}
        </span>
    );
}

export function Avatar({ name }: { name: string }) {
    return (
        <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-rose-600 text-xs font-semibold text-white"
        >
            {initials(name)}
        </span>
    );
}

export function Logo({ name }: { name: string }) {
    return (
        <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-sm font-bold text-white shadow-sm shadow-brand/30">
            {name.charAt(0).toUpperCase()}
        </span>
    );
}

export function PageHeader({
    eyebrow,
    title,
    description,
    actions,
}: {
    eyebrow?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-1">
                {eyebrow && <p className="text-sm font-medium text-brand">{eyebrow}</p>}
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
                {description && <p className="text-sm text-fg-muted">{description}</p>}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
    );
}

export function Stat({ label, value, icon }: { label: string; value: ReactNode; icon: ReactNode }) {
    return (
        <Card className="flex items-center gap-4 p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                {icon}
            </span>
            <div className="flex min-w-0 flex-col">
                <span className="text-sm text-fg-muted">{label}</span>
                <span className="truncate text-xl font-semibold tracking-tight">{value}</span>
            </div>
        </Card>
    );
}

export function EmptyState({
    icon,
    title,
    description,
    action,
}: {
    icon: ReactNode;
    title: ReactNode;
    description: ReactNode;
    action?: ReactNode;
}) {
    return (
        <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-surface-muted text-fg-muted">
                {icon}
            </span>
            <div className="flex flex-col gap-1">
                <h3 className="font-medium">{title}</h3>
                <p className="max-w-xs text-sm text-fg-muted">{description}</p>
            </div>
            {action && <div className="mt-2">{action}</div>}
        </div>
    );
}
