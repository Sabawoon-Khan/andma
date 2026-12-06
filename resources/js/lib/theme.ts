export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'andma-theme';

export function getSystemTheme(): ThemeMode {
    if (typeof window === 'undefined') return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function readStoredTheme(): ThemeMode | null {
    if (typeof window === 'undefined') return null;
    try {
        const value = window.localStorage.getItem(THEME_STORAGE_KEY);
        return value === 'dark' || value === 'light' ? value : null;
    } catch {
        return null;
    }
}

export function resolveTheme(stored: ThemeMode | null = readStoredTheme()): ThemeMode {
    return stored ?? getSystemTheme();
}

export function applyTheme(theme: ThemeMode): void {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
}

export function persistTheme(theme: ThemeMode): void {
    if (typeof window === 'undefined') return;
    try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
        // Ignore quota / private-mode failures.
    }
}

export function setTheme(theme: ThemeMode): void {
    applyTheme(theme);
    persistTheme(theme);
}

export function toggleTheme(current: ThemeMode = resolveTheme()): ThemeMode {
    const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
    return next;
}
