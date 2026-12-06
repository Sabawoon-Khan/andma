import PortalIcon from '../PortalIcon';
import { Link } from '@inertiajs/react';
import { type ButtonHTMLAttributes, type ReactNode, useEffect, useId, useRef } from 'react';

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
        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${tones[tone]}`}>
            {children}
        </span>
    );
}

export function PanelHeader({
    title,
    count,
    countTone = 'neutral',
    action,
}: {
    title: string;
    count?: ReactNode;
    countTone?: 'neutral' | 'success' | 'danger' | 'brand' | 'warn';
    action?: ReactNode;
}) {
    return (
        <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
                <h2 className="text-[0.95rem] font-semibold tracking-[-0.02em] text-andma-ink">{title}</h2>
                {count !== undefined ? <StatusPill tone={countTone}>{count}</StatusPill> : null}
            </div>
            {action}
        </div>
    );
}

const actionClass = {
    brand: 'dash-action dash-action-brand',
    danger: 'dash-action dash-action-danger',
    muted: 'dash-action dash-action-muted',
} as const;

export function TextButton({
    children,
    onClick,
    tone = 'brand',
    type = 'button',
    disabled,
}: {
    children: ReactNode;
    onClick?: () => void;
    tone?: keyof typeof actionClass;
    type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
    disabled?: boolean;
}) {
    return (
        <button type={type} onClick={onClick} disabled={disabled} className={actionClass[tone]}>
            {children}
        </button>
    );
}

export function ActionLink({
    href,
    children,
    tone = 'brand',
}: {
    href: string;
    children: ReactNode;
    tone?: keyof typeof actionClass;
}) {
    return (
        <Link href={href} className={actionClass[tone]}>
            {children}
        </Link>
    );
}

export function FormActions({
    children,
}: {
    children: ReactNode;
}) {
    return <div className="dashboard-form-actions flex flex-wrap items-center gap-2">{children}</div>;
}

export function FieldRow({ children }: { children: ReactNode }) {
    return <div className="dashboard-field-row">{children}</div>;
}

export function FormErrorBanner({ show }: { show: boolean }) {
    if (!show) return null;
    return (
        <p className="dashboard-form-error-banner" role="alert">
            Please fix the highlighted fields and try again.
        </p>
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
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onCloseRef.current();
        };
        document.addEventListener('keydown', onKey);
        const original = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(() => {
            const dialog = closeRef.current?.closest('[role="dialog"]');
            const firstField = dialog?.querySelector<HTMLElement>(
                'input:not([type="hidden"]):not([type="checkbox"]), select, textarea',
            );
            (firstField ?? closeRef.current)?.focus();
        });
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = original;
            previous?.focus?.();
        };
    }, [open]);

    if (!open) return null;

    return (
        <div className="dashboard-modal-root fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-5">
            <button
                type="button"
                aria-label="Close dialog"
                className="absolute inset-0 bg-[#121722]/40 backdrop-blur-[1px]"
                onClick={onClose}
            />
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className={`dashboard-modal relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_24px_64px_-28px_rgba(15,40,80,0.45)] sm:rounded-2xl ${
                    wide ? 'sm:max-w-2xl' : 'sm:max-w-lg'
                }`}
            >
                <div className="flex items-center justify-between gap-3 border-b border-[#e8eaef] px-4 py-3.5 sm:px-5">
                    <h2 id={titleId} className="text-base font-semibold tracking-[-0.02em]">
                        {title}
                    </h2>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        className="grid size-8 place-items-center rounded-lg text-andma-ink-soft transition hover:bg-[#f1f2f6] hover:text-andma-ink"
                        aria-label="Close"
                    >
                        <PortalIcon name="close" className="size-3.5" />
                    </button>
                </div>
                <div className="dashboard-modal-body overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">{children}</div>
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
        <div className="dashboard-table-wrap overflow-hidden">
            <div className="overflow-x-auto">
                <table className="dashboard-table min-w-full text-start">
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th key={column || 'actions'} scope="col">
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
                                <td colSpan={columns.length} className="!py-12 text-center text-sm text-andma-ink-soft">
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
    return <div className="flex flex-wrap items-center justify-end gap-1">{children}</div>;
}
