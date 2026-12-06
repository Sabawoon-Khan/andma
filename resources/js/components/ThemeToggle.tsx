import { useState } from 'react';

import { resolveTheme, setTheme as applyThemeMode, type ThemeMode } from '../lib/theme';
import PortalIcon from './PortalIcon';

type ThemeToggleProps = {
    className?: string;
    toLightLabel?: string;
    toDarkLabel?: string;
    toggleLabel?: string;
};

export default function ThemeToggle({
    className = 'inline-flex size-10 items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-ink)] transition hover:bg-[var(--brand-mint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]',
    toLightLabel = 'Switch to light mode',
    toDarkLabel = 'Switch to dark mode',
    toggleLabel = 'Toggle color theme',
}: ThemeToggleProps) {
    const [theme, setThemeState] = useState<ThemeMode>(() => {
        if (typeof document === 'undefined') return 'light';
        return document.documentElement.classList.contains('dark') ? 'dark' : resolveTheme();
    });

    const toggleThemeMode = () => {
        setThemeState((current) => {
            const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
            applyThemeMode(next);
            return next;
        });
    };

    return (
        <button
            type="button"
            className={className}
            aria-label={theme === 'dark' ? toLightLabel : toDarkLabel}
            aria-pressed={theme === 'dark'}
            title={toggleLabel}
            onClick={toggleThemeMode}
        >
            <PortalIcon name={theme === 'dark' ? 'sun' : 'moon'} className="size-4" />
        </button>
    );
}
