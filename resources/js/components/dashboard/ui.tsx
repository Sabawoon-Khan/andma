import PortalIcon from '../PortalIcon';
import { type ReactNode, useEffect, useId, useRef } from 'react';

export function StatusPill({
    tone = 'neutral',
    children,
}: {
    tone?: 'neutral' | 'success' | 'danger' | 'brand' | 'warn';
    children: ReactNode;
}) {
    const tones = {
        neutral: 'bg-[#f1f2f6] text-andma-ink-soft',
        success: 'bg-emerald-50 text-emerald-700',
        danger: 'bg-andma-red-soft text-andma-red-dark',
        brand: 'bg-[var(--brand-mint)] text-andma-brand',
        warn: 'bg-amber-50 text-amber-800',
    } as const;

    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${tones[tone]}`}>
            {children}
        </span>
    );
}

export function Modal({
    open,
    title,
    onClose,
    children,
    wide = false,
}: {
    open: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
    wide?: boolean;
}) {
    const titleId = useId();
    const closeRef = useRef<HTMLButtonElement>(null);
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    useEffect(() => {
        if (!open) return;
        const previous = document.activeElement as HTMLElement | null;
        closeRef.current?.focus();
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onCloseRef.current();
        };
        document.addEventListener('keydown', onKey);
        const original = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = original;
            previous?.focus?.();
        };
    }, [open]);

    if (!open) return null;

    return (
        <div className="dashboard-modal-root fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
            <button
                type="button"
                aria-label="Close dialog"
                className="absolute inset-0 bg-andma-ink/35 backdrop-blur-[2px]"
                onClick={onClose}
            />
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className={`dashboard-modal relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_30px_80px_-28px_rgba(15,40,80,0.55)] sm:rounded-3xl ${
                    wide ? 'sm:max-w-3xl' : 'sm:max-w-xl'
                }`}
            >
                <div className="flex items-center justify-between gap-3 border-b border-[#eef1f6] px-5 py-4">
                    <h2 id={titleId} className="text-lg font-semibold tracking-[-0.03em]">
                        {title}
                    </h2>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        className="grid size-9 place-items-center rounded-full bg-[#f1f2f6] text-andma-ink transition hover:bg-andma-ink hover:text-white"
                        aria-label="Close"
                    >
                        <PortalIcon name="close" className="size-4" />
                    </button>
                </div>
                <div className="overflow-y-auto px-5 py-5">{children}</div>
            </div>
        </div>
    );
}

export function DataTable({
    columns,
    empty,
    children,
}: {
    columns: string[];
    empty?: string;
    children: ReactNode;
}) {
    const hasRows = Array.isArray(children)
        ? children.filter(Boolean).length > 0
        : Boolean(children);

    return (
        <div className="dashboard-table-wrap overflow-hidden rounded-2xl border border-[#e8eaef] bg-white">
            <div className="overflow-x-auto">
                <table className="dashboard-table min-w-full text-start text-sm">
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th key={column} scope="col">
                                    {column}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {hasRows ? (
                            children
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="!py-10 text-center text-andma-ink-soft">
                                    {empty ?? 'No records yet.'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export function TableActions({ children }: { children: ReactNode }) {
    return <div className="flex flex-wrap items-center justify-end gap-2">{children}</div>;
}

export function TextButton({
    children,
    onClick,
    tone = 'brand',
}: {
    children: ReactNode;
    onClick?: () => void;
    tone?: 'brand' | 'danger' | 'muted';
}) {
    const tones = {
        brand: 'text-andma-brand hover:bg-[var(--brand-mint)]',
        danger: 'text-andma-red-dark hover:bg-andma-red-soft',
        muted: 'text-andma-ink-soft hover:bg-[#f1f2f6]',
    } as const;

    return (
        <button
            type="button"
            onClick={onClick}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${tones[tone]}`}
        >
            {children}
        </button>
    );
}
