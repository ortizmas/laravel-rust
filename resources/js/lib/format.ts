const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

// Formatted from the ISO string itself so SSR and client renders always match.
export function formatDate(iso: string): string {
    const [year, month, day] = iso.slice(0, 10).split('-');

    return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
}

export function wordCount(text: string): number {
    return text.trim().split(/\s+/).filter(Boolean).length;
}

export function readingTime(text: string): string {
    return `${Math.max(1, Math.round(wordCount(text) / 200))} min de leitura`;
}

export function initials(name: string): string {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('');
}
