import type { ReactNode } from 'react';

export type CountRow = { label: string; count: number };

export function CountDetails({ title, rows }: { title: string; rows: CountRow[] }) {
    return (
        <details className="rounded-2xl border border-[#e8eaef] bg-white p-4">
            <summary className="cursor-pointer rounded-lg text-sm font-semibold focus-visible:outline-2 focus-visible:outline-andma-brand">
                {title}
            </summary>
            <dl className="mt-3 grid gap-2 text-sm text-andma-ink-soft">
                {rows.map(({ label, count }) => (
                    <div className="flex justify-between gap-3" key={label}>
                        <dt>{label}</dt>
                        <dd className="font-semibold tabular-nums text-andma-ink">{count}</dd>
                    </div>
                ))}
            </dl>
        </details>
    );
}

export function RoleSelect({ role, label }: { role: 'member' | 'staff'; label: string }) {
    return (
        <label>
            {label}
            <select name="role" defaultValue={role}>
                <option value="member">Member</option>
                <option value="staff">Staff</option>
            </select>
        </label>
    );
}

export function PanelShell({
    title,
    countLabel,
    empty,
    children,
    aside,
}: {
    title: string;
    countLabel: string;
    empty?: string;
    children: ReactNode;
    aside?: ReactNode;
}) {
    return (
        <div className="grid items-start gap-5">
            <section className="min-w-0">
                <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className="text-base font-semibold tracking-[-0.02em]">{title}</h2>
                    <span className="inline-flex items-center rounded-md bg-[#f1f2f6] px-2 py-0.5 text-[11px] font-semibold text-andma-ink-soft">
                        {countLabel}
                    </span>
                </div>
                {empty ? (
                    <p className="rounded-2xl border border-[#e8eaef] bg-white px-4 py-8 text-center text-sm text-andma-ink-soft">
                        {empty}
                    </p>
                ) : null}
                {children}
            </section>
            {aside ? <div className="grid gap-4 lg:max-w-sm">{aside}</div> : null}
        </div>
    );
}
