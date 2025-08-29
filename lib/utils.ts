import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toKebabCase(str: string) {
    return str
        .trim()
        .replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase()
        .replace(/\s/g, '-');
}

