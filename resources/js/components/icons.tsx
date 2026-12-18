import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ className = 'size-5', children, ...props }: IconProps) {
    return (
        <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className={className}
            {...props}
        >
            {children}
        </svg>
    );
}

export function DocumentIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M11.5 2.5H6a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 6 17.5h8a1.5 1.5 0 0 0 1.5-1.5V6.5z" />
            <path d="M11.5 2.5v4h4M7.5 10.5h5M7.5 13.5h3" />
        </Icon>
    );
}

export function TextIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M3.5 5h13M3.5 10h13M3.5 15h8" />
        </Icon>
    );
}

export function CalendarIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <rect x="3" y="4" width="14" height="13" rx="2" />
            <path d="M3 8h14M7 2.5v3M13 2.5v3" />
        </Icon>
    );
}

export function ChevronRightIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="m8 5 5 5-5 5" />
        </Icon>
    );
}

export function ChevronLeftIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="m12 15-5-5 5-5" />
        </Icon>
    );
}

export function LogoutIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M8 4H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3M13 14l4-4-4-4M17 10H8" />
        </Icon>
    );
}

export function ShieldIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M10 2.5 4 5v4.5c0 3.7 2.6 6.7 6 8 3.4-1.3 6-4.3 6-8V5z" />
            <path d="m7.5 10 1.8 1.8 3.4-3.6" />
        </Icon>
    );
}

export function BoltIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M11 2.5 4.5 11H10l-1 6.5L15.5 9H10z" />
        </Icon>
    );
}
