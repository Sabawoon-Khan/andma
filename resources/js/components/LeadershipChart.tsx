import { useMemo, useState } from 'react';
import { usePage } from '@inertiajs/react';

import { portalText } from './portal-copy';
import { publicContainer } from '../layouts/PublicLayout';
import type { LocaleCode, SharedProps } from '../types/page';

export interface LeadershipMemberRecord {
    id: number;
    parent_id: number | null;
    slug: string;
    name_en: string;
    name_dr: string;
    name_ps: string;
    title_en: string;
    title_dr: string;
    title_ps: string;
    photo_url: string | null;
    bio_en: string | null;
    bio_dr: string | null;
    bio_ps: string | null;
    sort_order: number;
}

interface ChartNode extends LeadershipMemberRecord {
    children: ChartNode[];
}

function localizedField(
    member: LeadershipMemberRecord,
    field: 'name' | 'title' | 'bio',
    locale: LocaleCode,
): string {
    const key = `${field}_${locale}` as keyof LeadershipMemberRecord;
    const value = member[key];
    if (typeof value === 'string' && value.trim()) {
        return value;
    }
    if (field === 'bio') {
        return member.bio_en ?? '';
    }
    return field === 'name' ? member.name_en : member.title_en;
}

function initials(name: string): string {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

function buildTree(members: LeadershipMemberRecord[]): ChartNode[] {
    const byId = new Map<number, ChartNode>();
    for (const member of members) {
        byId.set(member.id, { ...member, children: [] });
    }

    const roots: ChartNode[] = [];
    for (const node of byId.values()) {
        if (node.parent_id != null && byId.has(node.parent_id)) {
            byId.get(node.parent_id)!.children.push(node);
        } else {
            roots.push(node);
        }
    }

    const sortNodes = (nodes: ChartNode[]) => {
        nodes.sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
        for (const node of nodes) {
            sortNodes(node.children);
        }
    };
    sortNodes(roots);
    return roots;
}

function MemberCard({
    member,
    locale,
    selected,
    onSelect,
    root = false,
}: {
    member: ChartNode;
    locale: LocaleCode;
    selected: boolean;
    onSelect: (id: number) => void;
    root?: boolean;
}) {
    const name = localizedField(member, 'name', locale);
    const title = localizedField(member, 'title', locale);

    return (
        <button
            type="button"
            onClick={() => onSelect(member.id)}
            aria-pressed={selected}
            className={`leadership-node focus-ring group relative flex w-[min(100%,16.5rem)] flex-col items-center rounded-[1.35rem] border px-4 py-4 text-center transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                selected
                    ? 'border-[var(--brand-primary)] bg-[var(--brand-surface)] shadow-[0_22px_48px_-28px_rgba(26,35,64,0.55)]'
                    : 'border-[var(--brand-border)] bg-[color-mix(in_srgb,var(--brand-surface)_95%,transparent)] shadow-[var(--brand-shadow)] hover:-translate-y-0.5 hover:border-[var(--brand-border-strong)]'
            } ${root ? 'w-[min(100%,18.5rem)] px-5 py-5' : ''}`}
        >
            <span
                className={`relative overflow-hidden rounded-full border border-[var(--brand-border)] bg-[var(--brand-mint)] ${
                    root ? 'size-20' : 'size-14'
                }`}
            >
                {member.photo_url ? (
                    <img
                        src={member.photo_url}
                        alt=""
                        className="size-full object-cover"
                        loading="lazy"
                        draggable={false}
                    />
                ) : (
                    <span className="grid size-full place-items-center font-display text-sm font-semibold tracking-[-0.02em] text-[var(--brand-primary)]">
                        {initials(name)}
                    </span>
                )}
            </span>
            <span
                className={`mt-3 font-display font-semibold tracking-[-0.03em] text-andma-ink ${
                    root ? 'text-lg' : 'text-[0.95rem]'
                }`}
            >
                {name}
            </span>
            <span className="mt-1 text-[0.75rem] leading-snug text-[var(--brand-muted)]">{title}</span>
            <span
                className={`mt-3 h-0.5 w-10 rounded-full transition ${
                    selected ? 'bg-[var(--brand-accent)]' : 'bg-[var(--brand-primary)]/25'
                }`}
                aria-hidden
            />
        </button>
    );
}

function ChartBranch({
    nodes,
    locale,
    selectedId,
    onSelect,
}: {
    nodes: ChartNode[];
    locale: LocaleCode;
    selectedId: number | null;
    onSelect: (id: number) => void;
}) {
    if (nodes.length === 0) {
        return null;
    }

    return (
        <ul className="leadership-level relative mt-8 flex flex-wrap justify-center gap-x-6 gap-y-10 lg:gap-x-8">
            {nodes.map((node) => (
                <li key={node.id} className="leadership-branch relative flex flex-col items-center">
                    <span className="leadership-stem pointer-events-none absolute -top-8 left-1/2 h-8 w-px -translate-x-1/2 bg-[var(--brand-border-strong)]" aria-hidden />
                    <MemberCard
                        member={node}
                        locale={locale}
                        selected={selectedId === node.id}
                        onSelect={onSelect}
                    />
                    {node.children.length > 0 ? (
                        <div className="relative mt-8 w-full">
                            <span
                                className="pointer-events-none absolute start-[12.5%] end-[12.5%] top-0 h-px bg-[var(--brand-border-strong)]"
                                aria-hidden
                            />
                            <ChartBranch
                                nodes={node.children}
                                locale={locale}
                                selectedId={selectedId}
                                onSelect={onSelect}
                            />
                        </div>
                    ) : null}
                </li>
            ))}
        </ul>
    );
}

export default function LeadershipChart({ members }: { members: LeadershipMemberRecord[] }) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const roots = useMemo(() => buildTree(members), [members]);
    const [selectedId, setSelectedId] = useState<number | null>(roots[0]?.id ?? null);

    const selected =
        members.find((member) => member.id === selectedId) ?? roots[0] ?? null;

    if (roots.length === 0) {
        return null;
    }

    return (
        <section
            id="leadership"
            aria-labelledby="leadership-chart-heading"
            className="leadership-chart relative scroll-mt-24 overflow-hidden border-y border-[var(--brand-border)] bg-[var(--brand-cream)] py-24 sm:py-32"
        >
            <div
                className="pointer-events-none absolute inset-0"
                aria-hidden
                style={{
                    background:
                        'radial-gradient(ellipse 42% 48% at 12% 12%, rgba(56,80,160,0.1), transparent 70%), radial-gradient(ellipse 34% 40% at 88% 8%, rgba(232,72,72,0.06), transparent 72%)',
                }}
            />

            <div className={`${publicContainer} relative`}>
                <div className="mx-auto max-w-2xl text-center">
                    <p className="section-label">{t('aboutLeadershipEyebrow')}</p>
                    <h2
                        id="leadership-chart-heading"
                        className="mt-3 font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                    >
                        {t('aboutLeadershipTitle')}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[var(--brand-muted)]">
                        {t('aboutLeadershipIntro')}
                    </p>
                </div>

                <div className="mt-14 overflow-x-auto pb-2">
                    <div className="mx-auto flex min-w-[min(100%,54rem)] flex-col items-center px-2">
                        {roots.map((root) => (
                            <div key={root.id} className="flex w-full flex-col items-center">
                                <MemberCard
                                    member={root}
                                    locale={locale}
                                    selected={selectedId === root.id}
                                    onSelect={setSelectedId}
                                    root
                                />
                                {root.children.length > 0 ? (
                                    <div className="relative mt-8 w-full">
                                        <span
                                            className="pointer-events-none absolute start-[12.5%] end-[12.5%] top-0 h-px bg-[var(--brand-border-strong)]"
                                            aria-hidden
                                        />
                                        <ChartBranch
                                            nodes={root.children}
                                            locale={locale}
                                            selectedId={selectedId}
                                            onSelect={setSelectedId}
                                        />
                                    </div>
                                ) : null}
                            </div>
                        ))}
                    </div>
                </div>

                {selected ? (
                    <div className="leadership-detail andma-enter mx-auto mt-12 max-w-3xl rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 shadow-[var(--brand-shadow)] sm:p-8">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                            <div className="mx-auto size-20 shrink-0 overflow-hidden rounded-full border border-[var(--brand-border)] bg-[var(--brand-mint)] sm:mx-0">
                                {selected.photo_url ? (
                                    <img
                                        src={selected.photo_url}
                                        alt=""
                                        className="size-full object-cover"
                                        loading="lazy"
                                        draggable={false}
                                    />
                                ) : (
                                    <span className="grid size-full place-items-center font-display text-lg font-semibold text-[var(--brand-primary)]">
                                        {initials(localizedField(selected, 'name', locale))}
                                    </span>
                                )}
                            </div>
                            <div className="min-w-0 text-center sm:text-start">
                                <p className="text-[0.75rem] font-semibold tracking-[0.04em] text-[var(--brand-accent)]">
                                    {t('aboutLeadershipSelected')}
                                </p>
                                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink">
                                    {localizedField(selected, 'name', locale)}
                                </h3>
                                <p className="mt-1 text-sm text-[var(--brand-muted)]">
                                    {localizedField(selected, 'title', locale)}
                                </p>
                                {localizedField(selected, 'bio', locale) ? (
                                    <p className="mt-4 text-base leading-relaxed text-andma-ink/80">
                                        {localizedField(selected, 'bio', locale)}
                                    </p>
                                ) : null}
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>
        </section>
    );
}
