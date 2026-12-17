export interface User {
    id: number;
    name: string;
    email: string;
}

export interface SharedProps {
    [key: string]: unknown;
    auth: { user: User | null };
    name: string;
    status: string | null;
}
