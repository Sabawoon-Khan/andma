import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import GetInTouchBand from '../components/GetInTouchBand';
import PortalIcon from '../components/PortalIcon';
import WarningsSvgMap from '../components/WarningsSvgMap';
import {
    formatWarningPeriod,
    isDemoWarning,
    warningDisplayTitle,
    warningHref,
    warningSeverityLabels,
    warningSeverityTone,
    warningTypeLabels,
    type WarningRecord,
    type WarningSeverity,
} from '../components/warning';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps, UiCopy } from '../types/page';

type PortalT = ReturnType<typeof portalText>;

const severityOrder: WarningSeverity[] = ['emergency', 'warning', 'watch', 'advisory'];

function WarningsHero({
    warnings,
    t,
    selectedId,
    onSelect,
}: {
    warnings: WarningRecord[];
    t: PortalT;
    selectedId: number | null;
    onSelect: (id: number) => void;
}) {
    const activeCount = warnings.filter((item) => item.status === 'active').length;
    const showDemo = warnings.some(isDemoWarning);

    return (
        <section className="relative overflow-hidden border-b border-[var(--brand-border)] bg-white">
            <div
                className={`${publicContainer} relative grid items-center gap-10 pt-[calc(var(--site-header-offset,7.75rem)+2rem)] pb-12 lg:grid-cols-12 lg:gap-8 lg:pb-16 xl:gap-12`}
            >
                <div className="max-w-xl lg:col-span-5 xl:col-span-4">
                    <p className="section-label">{t('cycleLine')}</p>
                    <h1 className="mt-4 font-display text-[clamp(2.75rem,6vw,4.25rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-andma-ink">
                        ANDMA
                    </h1>
                    <p className="mt-3 font-display text-[clamp(1.35rem,2.6vw,1.85rem)] font-medium leading-snug tracking-[-0.03em] text-andma-ink/80">
                        {t('warnings')}
                    </p>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--brand-muted)]">
                        {t('warningsPageIntro')}
                    </p>
                    <p className="mt-5 text-sm text-[var(--brand-muted)]">
                        <span className="font-semibold tabular-nums text-andma-ink">{activeCount}</span>{' '}
                        {t('warningsListLabel').toLowerCase()}
                        {showDemo ? (
                            <>
                                <span className="mx-2 text-[var(--brand-border-strong)]" aria-hidden>
                                    ·
                                </span>
                                <span className="text-[0.68rem] font-semibold tracking-[0.1em] uppercase">
                                    {t('hazardsMapDemo')}
                                </span>
                            </>
                        ) : null}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="#warning-list"
                            className="focus-ring btn-solid inline-flex min-h-12 items-center gap-2 px-6 text-sm"
                        >
                            {t('warningsListLabel')}
                            <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                        </a>
                        <Link
                            href={portalHref('contacts')}
                            className="focus-ring btn-ghost inline-flex min-h-12 items-center gap-2 px-6 text-sm"
                        >
                            <PortalIcon name="phone" className="size-4" />
                            {t('contacts')}
                        </Link>
                    </div>
                </div>

                <div className="relative lg:col-span-7 xl:col-span-8">
                    <div className="relative h-[20rem] sm:h-[26rem] lg:h-[30rem] xl:h-[32rem]">
                        <WarningsSvgMap
                            warnings={warnings}
                            selectedId={selectedId}
                            onSelect={onSelect}
                            ariaLabel={t('warningsMapHint')}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

function WarningsList({
    warnings,
    t,
    locale,
    selectedId,
    onSelect,
}: {
    warnings: WarningRecord[];
    t: PortalT;
    locale: string;
    selectedId: number | null;
    onSelect: (id: number, scrollToMap?: boolean) => void;
}) {
    const sorted = useMemo(
        () =>
            [...warnings].sort(
                (a, b) =>
                    severityOrder.indexOf(a.severity) - severityOrder.indexOf(b.severity) ||
                    a.title.localeCompare(b.title),
            ),
        [warnings],
    );

    return (
        <section
            id="warning-list"
            className="scroll-mt-28 border-b border-[var(--brand-border)] bg-white py-14 sm:py-16"
        >
            <div className={publicContainer}>
                <div className="max-w-xl">
                    <p className="section-label">{t('warningsListLabel')}</p>
                    <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.4rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                        {t('warningsListLabel')}
                    </h2>
                </div>

                <ul className="mt-10 divide-y divide-[var(--brand-border)] border-y border-[var(--brand-border)]">
                    {sorted.map((item, index) => {
                        const active = selectedId === item.id;
                        return (
                            <li key={item.id}>
                                <div
                                    className={`grid gap-4 py-5 transition sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center ${
                                        active ? 'bg-[var(--brand-cream)]/70' : ''
                                    }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => onSelect(item.id)}
                                        className="andma-front-action focus-ring grid gap-1 px-1 text-start outline-none sm:px-2"
                                    >
                                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.68rem] font-semibold tracking-[0.12em] uppercase">
                                            <span className="text-[var(--brand-muted)]">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <span
                                                style={{ color: warningSeverityTone[item.severity] }}
                                            >
                                                {warningSeverityLabels[item.severity]}
                                            </span>
                                            <span className="text-andma-brand">
                                                {warningTypeLabels[item.warning_type]}
                                            </span>
                                        </span>
                                        <span className="text-base font-semibold tracking-[-0.02em] text-andma-ink">
                                            {warningDisplayTitle(item.title)}
                                        </span>
                                        <span className="text-sm text-[var(--brand-muted)]">
                                            {item.location}
                                            <span
                                                className="mx-2 text-[var(--brand-border-strong)]"
                                                aria-hidden
                                            >
                                                ·
                                            </span>
                                            {formatWarningPeriod(
                                                item.starts_on,
                                                item.ends_on,
                                                locale,
                                            )}
                                        </span>
                                    </button>

                                    <div className="flex flex-wrap gap-3 px-1 sm:justify-end sm:px-2">
                                        <button
                                            type="button"
                                            onClick={() => onSelect(item.id, true)}
                                            className="andma-front-action focus-ring text-sm font-semibold text-andma-brand"
                                        >
                                            {t('warningsMapLabel')}
                                        </button>
                                        <Link
                                            href={warningHref(item.slug)}
                                            className="andma-front-action focus-ring inline-flex items-center gap-1.5 text-sm font-semibold text-andma-ink"
                                        >
                                            {t('warningsReadMore')}
                                            <PortalIcon
                                                name="arrow"
                                                className="size-3.5 rtl:rotate-180"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

function WarningsEmpty({ t }: { t: PortalT }) {
    return (
        <section className="border-b border-[var(--brand-border)] bg-white py-16 sm:py-20">
            <div className={publicContainer}>
                <div className="max-w-xl">
                    <h2 className="font-display text-[clamp(1.85rem,3.5vw,2.6rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                        {t('warningsEmptyTitle')}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[var(--brand-muted)]">
                        {t('warningsEmptyBody')}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                            href={portalHref('hazards')}
                            className="focus-ring btn-solid inline-flex min-h-11 items-center gap-2 px-5 text-sm"
                        >
                            {t('hazardsBrowseTitle')}
                            <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                        </Link>
                        <Link
                            href={portalHref('preparedness')}
                            className="focus-ring btn-ghost inline-flex min-h-11 items-center px-5 text-sm"
                        >
                            {t('prepareNow')}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function Warnings({ ui, warnings }: { ui: UiCopy; warnings: WarningRecord[] }) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const [selectedId, setSelectedId] = useState<number | null>(warnings[0]?.id ?? null);

    const selectWarning = (id: number, scrollToMap = false) => {
        setSelectedId(id);
        if (scrollToMap) {
            document
                .getElementById('warning-board')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <PublicLayout ui={ui} current="warnings">
            <Head title={`${t('warnings')} | ANDMA`} />

            {warnings.length === 0 ? (
                <>
                    <section className="border-b border-[var(--brand-border)] bg-white">
                        <div
                            className={`${publicContainer} pt-[calc(var(--site-header-offset,7.75rem)+2rem)] pb-4`}
                        >
                            <p className="section-label">{t('cycleLine')}</p>
                            <h1 className="mt-3 font-display text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-andma-ink">
                                ANDMA
                            </h1>
                            <p className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.7rem)] font-medium tracking-[-0.03em] text-andma-ink/80">
                                {t('warnings')}
                            </p>
                        </div>
                    </section>
                    <WarningsEmpty t={t} />
                </>
            ) : (
                <>
                    <div id="warning-board">
                        <WarningsHero
                            warnings={warnings}
                            t={t}
                            selectedId={selectedId}
                            onSelect={setSelectedId}
                        />
                    </div>
                    <WarningsList
                        warnings={warnings}
                        t={t}
                        locale={locale}
                        selectedId={selectedId}
                        onSelect={selectWarning}
                    />
                </>
            )}

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
