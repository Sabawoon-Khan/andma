import { Head, Link, usePage } from '@inertiajs/react';

import GetInTouchBand from '../components/GetInTouchBand';
import LeadershipChart, { type LeadershipMemberRecord } from '../components/LeadershipChart';
import MinisterMessage from '../components/MinisterMessage';
import PortalIcon from '../components/PortalIcon';
import { andmaOfficial } from '../components/portal-media';
import { portalHref, portalText } from '../components/portal-copy';
import PublicLayout, { publicContainer } from '../layouts/PublicLayout';
import type { ServiceItem, SharedProps, UiCopy } from '../types/page';

const cycleSteps = [
    { title: 'prepareStep', body: 'prepareStepDetail' },
    { title: 'preventStep', body: 'preventStepDetail' },
    { title: 'respondStep', body: 'respondStepDetail' },
    { title: 'recoverStep', body: 'recoverStepDetail' },
] as const;

const duties = [
    {
        title: 'aboutDutyOneTitle',
        body: 'aboutDutyOneBody',
        cta: 'aboutDutyOneCta',
        href: 'preparedness' as const,
        icon: 'shield' as const,
        image: andmaOfficial.photoGallery1,
        accent: 'blue' as const,
    },
    {
        title: 'aboutDutyTwoTitle',
        body: 'aboutDutyTwoBody',
        cta: 'aboutDutyTwoCta',
        href: 'warnings' as const,
        icon: 'warning' as const,
        image: andmaOfficial.heroEocOps,
        accent: 'red' as const,
    },
    {
        title: 'aboutDutyThreeTitle',
        body: 'aboutDutyThreeBody',
        cta: 'aboutDutyThreeCta',
        href: 'contacts' as const,
        icon: 'map' as const,
        image: andmaOfficial.photoField,
        accent: 'blue' as const,
    },
] as const;

export default function About({
    ui,
    services,
    leadership = [],
}: {
    ui: UiCopy;
    services: ServiceItem[];
    leadership?: LeadershipMemberRecord[];
}) {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);

    return (
        <PublicLayout ui={ui} current="about">
            <Head title={`${ui.about} | ANDMA`} />

            <section className="about-hero relative overflow-hidden border-b border-[var(--brand-border)] bg-[linear-gradient(165deg,var(--brand-bg)_0%,var(--brand-mint)_42%,var(--brand-surface)_100%)]">
                <div
                    className="pointer-events-none absolute inset-0"
                    aria-hidden
                    style={{
                        background:
                            'radial-gradient(ellipse 48% 55% at 8% 18%, rgba(56,80,160,0.14), transparent 68%), radial-gradient(ellipse 36% 42% at 92% 8%, rgba(232,72,72,0.08), transparent 70%)',
                    }}
                />
                <div
                    className={`${publicContainer} relative grid items-center gap-10 pt-[calc(var(--site-header-offset,7.75rem)+2.5rem)] pb-14 lg:grid-cols-12 lg:gap-12 lg:pb-20`}
                >
                    <div className="andma-enter lg:col-span-6 xl:col-span-5">
                        <p className="text-[0.75rem] font-semibold tracking-[0.04em] text-[var(--brand-accent)]">
                            {t('aboutEyebrow')}
                        </p>
                        <h1 className="mt-4 font-display text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-andma-ink">
                            ANDMA
                        </h1>
                        <p className="mt-3 font-display text-[clamp(1.35rem,2.8vw,1.85rem)] font-medium leading-snug tracking-[-0.03em] text-andma-ink/80">
                            {t('aboutHeroTitle')}
                        </p>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--brand-muted)] sm:text-[1.0625rem]">
                            {t('aboutHeroIntro')}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href={portalHref('contacts')}
                                className="focus-ring btn-danger inline-flex min-h-12 items-center gap-2 px-6 text-sm shadow-[0_14px_30px_-16px_rgba(232,72,72,0.55)]"
                            >
                                <PortalIcon name="phone" className="size-4 shrink-0" />
                                {t('contacts')}
                            </Link>
                            <Link
                                href={portalHref('preparedness')}
                                className="focus-ring btn-ghost inline-flex min-h-12 items-center bg-[var(--brand-surface)] px-6 text-sm"
                            >
                                {t('prepareNow')}
                            </Link>
                        </div>
                    </div>

                    <div className="andma-enter-delay relative lg:col-span-6 xl:col-span-7">
                        <div className="overflow-hidden rounded-[1.75rem] shadow-[0_30px_70px_-34px_rgba(26,35,64,0.55)]">
                            <img
                                src={andmaOfficial.heroAndmaBuilding}
                                alt=""
                                className="aspect-[16/11] size-full object-cover"
                                loading="eager"
                                draggable={false}
                            />
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-3 sm:absolute sm:-bottom-6 sm:start-6 sm:mt-0 sm:w-[min(100%,22rem)]">
                            {[
                                { value: t('aboutStatsProvinces'), label: t('aboutStatsProvincesLabel') },
                                { value: t('aboutStatsCycle'), label: t('aboutStatsCycleLabel') },
                                { value: t('aboutStatsLanguages'), label: t('aboutStatsLanguagesLabel') },
                            ].map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-2xl border border-[var(--brand-border)] bg-[color-mix(in_srgb,var(--brand-surface)_95%,transparent)] px-3 py-3 shadow-[0_16px_36px_-24px_rgba(26,35,64,0.4)] backdrop-blur"
                                >
                                    <p className="font-display text-xl font-semibold tracking-[-0.03em] text-[var(--brand-primary)] sm:text-2xl">
                                        {stat.value}
                                    </p>
                                    <p className="mt-0.5 text-[0.7rem] leading-tight text-[var(--brand-muted)]">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[var(--brand-surface)] py-24 sm:py-32">
                <div
                    className={`${publicContainer} overflow-hidden rounded-[2rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)]`}
                >
                    <div className="grid lg:grid-cols-2">
                        <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                            <p className="section-label">{t('learnAbout')}</p>
                            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                                {t('aboutWhoTitle')}
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-[var(--brand-muted)]">
                                {t('aboutWhoBody')}
                            </p>
                            <p className="mt-4 text-base leading-relaxed text-[var(--brand-muted)]">
                                {t('mandateIntro')}
                            </p>
                            <ul className="mt-8 grid gap-3">
                                {(['mandatePointOne', 'mandatePointTwo', 'mandatePointThree'] as const).map(
                                    (point) => (
                                        <li
                                            key={point}
                                            className="flex items-start gap-3 rounded-[1.25rem] border border-[var(--brand-border)] bg-[var(--brand-cream)] px-4 py-3 text-sm font-semibold text-andma-ink"
                                        >
                                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--brand-primary)]" />
                                            {t(point)}
                                        </li>
                                    ),
                                )}
                            </ul>
                        </div>
                        <div className="relative min-h-[18rem] overflow-hidden bg-[var(--brand-mint)] lg:min-h-full">
                            <img
                                src={andmaOfficial.photoHq}
                                alt=""
                                className="absolute inset-0 size-full object-cover"
                                loading="lazy"
                                draggable={false}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y border-[var(--brand-border)] bg-[var(--brand-cream)] py-24 sm:py-32">
                <div className={publicContainer}>
                    <p className="section-label">{ui.mandate}</p>
                    <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                        {t('aboutMissionTitle')}
                    </h2>
                    <p className="mt-4 max-w-2xl text-base text-[var(--brand-muted)]">{t('aboutMissionBody')}</p>

                    <ul className="mt-10 grid gap-4 sm:grid-cols-3">
                        {services.map((service) => (
                            <li
                                key={service.num}
                                className="rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 shadow-[var(--brand-shadow)] sm:p-7"
                            >
                                <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--brand-accent)]">
                                    {service.num}
                                </p>
                                <h3 className="mt-4 text-lg font-semibold text-andma-ink">{service.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">{service.body}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="bg-[var(--brand-surface)] py-24 sm:py-32">
                <div className={publicContainer}>
                    <div className="max-w-2xl">
                        <p className="section-label">ANDMA</p>
                        <h2 className="mt-3 font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                            {t('aboutDutiesTitle')}
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-[var(--brand-muted)] sm:text-lg">
                            {t('aboutDutiesIntro')}
                        </p>
                    </div>

                    <ul className="mt-16 space-y-16 lg:mt-20 lg:space-y-24">
                        {duties.map((duty, index) => {
                            const reverse = index % 2 === 1;
                            const isUrgent = duty.accent === 'red';

                            return (
                                <li key={duty.title}>
                                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
                                        <div
                                            className={`andma-front-media relative aspect-[16/11] overflow-hidden rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-mint)] shadow-[var(--brand-shadow)] lg:col-span-6 lg:aspect-[5/4] ${
                                                reverse ? 'lg:order-2' : 'lg:order-1'
                                            }`}
                                        >
                                            <img
                                                src={duty.image}
                                                alt=""
                                                className="absolute inset-0 size-full object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                                                loading="lazy"
                                                draggable={false}
                                            />
                                            <div
                                                className="pointer-events-none absolute inset-0"
                                                aria-hidden
                                                style={{
                                                    background: isUrgent
                                                        ? 'linear-gradient(180deg, transparent 40%, rgba(232,72,72,0.32))'
                                                        : 'linear-gradient(180deg, transparent 45%, rgba(12,20,40,0.28))',
                                                }}
                                            />
                                        </div>

                                        <div
                                            className={`lg:col-span-6 ${
                                                reverse ? 'lg:order-1 lg:pe-4' : 'lg:order-2 lg:ps-4'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <span
                                                    className={`font-display text-sm font-semibold tracking-[0.18em] ${
                                                        isUrgent
                                                            ? 'text-[var(--brand-red)]'
                                                            : 'text-[var(--brand-primary)]'
                                                    }`}
                                                >
                                                    {String(index + 1).padStart(2, '0')}
                                                </span>
                                                <span
                                                    className={`h-px w-10 ${
                                                        isUrgent
                                                            ? 'bg-[var(--brand-red)]/40'
                                                            : 'bg-[var(--brand-primary)]/35'
                                                    }`}
                                                    aria-hidden
                                                />
                                                <span
                                                    className={`inline-flex size-9 items-center justify-center rounded-full ${
                                                        isUrgent
                                                            ? 'bg-[var(--brand-red)]/10 text-[var(--brand-red)]'
                                                            : 'bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]'
                                                    }`}
                                                >
                                                    <PortalIcon name={duty.icon} className="size-4" />
                                                </span>
                                            </div>

                                            <h3 className="mt-5 font-display text-[clamp(1.65rem,3vw,2.25rem)] font-semibold tracking-[-0.035em] text-andma-ink">
                                                {t(duty.title)}
                                            </h3>
                                            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--brand-muted)] sm:text-[1.05rem]">
                                                {t(duty.body)}
                                            </p>
                                            <Link
                                                href={portalHref(duty.href)}
                                                className={`andma-front-action focus-ring mt-8 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-[0.98] ${
                                                    isUrgent
                                                        ? 'bg-[var(--brand-red)] text-white hover:bg-[var(--brand-red-dark)]'
                                                        : 'bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-primary-hover)]'
                                                }`}
                                            >
                                                {t(duty.cta)}
                                                <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                                            </Link>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            <MinisterMessage />

            <LeadershipChart members={leadership} />

            <section className="relative isolate min-h-[68svh] overflow-hidden">
                <img
                    src={andmaOfficial.bandAmir}
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                    loading="lazy"
                    draggable={false}
                />
                <div
                    className="absolute inset-0"
                    aria-hidden
                    style={{
                        background:
                            'linear-gradient(100deg, rgba(12,20,40,0.82) 0%, rgba(12,20,40,0.45) 55%, rgba(12,20,40,0.25) 100%)',
                    }}
                />
                <div className={`${publicContainer} relative z-10 flex min-h-[68svh] flex-col justify-end py-16 sm:py-20`}>
                    <p className="text-[0.75rem] font-semibold tracking-[0.18em] text-white/65 uppercase">
                        {t('aboutPhotoTitle')}
                    </p>
                    <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2rem,4.5vw,3.35rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-white">
                        {t('aboutReachTitle')}
                    </h2>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85">{t('aboutReachBody')}</p>
                    <Link
                        href={portalHref('directorates')}
                        className="focus-ring btn-solid mt-8 inline-flex min-h-12 w-fit items-center gap-2 px-6 text-sm shadow-[0_14px_30px_-16px_rgba(56,80,160,0.55)]"
                    >
                        {t('aboutExploreDirectorates')}
                        <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                    </Link>
                </div>
            </section>

            <section className="scroll-mt-24 border-y border-[var(--brand-border)] bg-[var(--brand-cream)] py-24 sm:py-32">
                <div className={publicContainer}>
                    <p className="section-label">{t('cycleLine')}</p>
                    <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                        {t('cycleTitle')}
                    </h2>
                    <p className="mt-4 max-w-2xl text-base text-[var(--brand-muted)]">{t('cycleIntro')}</p>
                    <ol className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {cycleSteps.map(({ title, body }, index) => (
                            <li
                                key={title}
                                className="rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 shadow-[var(--brand-shadow)]"
                            >
                                <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--brand-accent)]">
                                    {String(index + 1).padStart(2, '0')}
                                </p>
                                <h3 className="mt-4 text-lg font-semibold text-andma-ink">{t(title)}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">{t(body)}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="bg-[var(--brand-surface)] py-24 sm:py-28">
                <div className={publicContainer}>
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="section-label">{t('aboutExploreTitle')}</p>
                            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] text-andma-ink">
                                {t('aboutPromiseTitle')}
                            </h2>
                            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--brand-muted)]">
                                {t('aboutPromiseBody')}
                            </p>
                        </div>
                        <Link
                            href={portalHref('news')}
                            className="focus-ring btn-solid inline-flex min-h-12 w-fit shrink-0 items-center gap-2 px-6 text-sm"
                        >
                            {t('aboutExploreNews')}
                            <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
                        </Link>
                    </div>

                    <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {(
                            [
                                { href: portalHref('warnings'), label: t('aboutExploreWarnings'), icon: 'warning' as const },
                                { href: portalHref('news'), label: t('aboutExploreNews'), icon: 'news' as const },
                                {
                                    href: portalHref('directorates'),
                                    label: t('aboutExploreDirectorates'),
                                    icon: 'overview' as const,
                                },
                                { href: portalHref('contacts'), label: t('contacts'), icon: 'phone' as const },
                            ] as const
                        ).map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className="andma-front-action focus-ring group flex h-full flex-col rounded-[1.75rem] border border-[var(--brand-border)] bg-[var(--brand-cream)] p-6 transition hover:-translate-y-0.5 hover:border-[var(--brand-border-strong)] hover:bg-[var(--brand-surface)] hover:shadow-[var(--brand-shadow)]"
                                >
                                    <span className="grid size-11 place-items-center rounded-full bg-[var(--brand-surface)] text-[var(--brand-primary)] shadow-sm">
                                        <PortalIcon name={item.icon} className="size-5" />
                                    </span>
                                    <span className="mt-6 flex flex-1 items-end justify-between gap-3">
                                        <span className="text-base font-semibold tracking-[-0.02em] text-andma-ink group-hover:text-[var(--brand-primary)]">
                                            {item.label}
                                        </span>
                                        <PortalIcon
                                            name="arrow"
                                            className="size-4 text-[var(--brand-primary)] transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                                        />
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <GetInTouchBand
                heading={t('helpTitle')}
                description={t('helpIntro')}
                ctaLabel={t('contacts')}
                ctaHref={portalHref('contacts')}
            />
        </PublicLayout>
    );
}
