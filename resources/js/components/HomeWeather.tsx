import { usePage } from '@inertiajs/react';

import weatherHero from '../../images/slides/real/mountains-afg.jpg';
import weatherSky from '../../images/sky.webp';
import PortalIcon from './PortalIcon';
import { portalText } from './portal-copy';
import { publicContainer } from '../layouts/PublicLayout';
import type { SharedProps } from '../types/page';

const cities = [
    {
        city: 'weatherCityKabul',
        condition: 'weatherClear',
        temp: '14°',
        high: '17°',
        low: '6°',
        humidity: '28%',
        icon: 'sun' as const,
        wind: '8 km/h',
        featured: true,
        feels: '12°',
        visibility: '12 km',
        uv: '4',
    },
    {
        city: 'weatherCityHerat',
        condition: 'weatherPartly',
        temp: '18°',
        high: '21°',
        low: '9°',
        humidity: '22%',
        icon: 'cloud' as const,
        wind: '12 km/h',
        featured: false,
        feels: '17°',
        visibility: '10 km',
        uv: '5',
    },
    {
        city: 'weatherCityKandahar',
        condition: 'weatherClear',
        temp: '22°',
        high: '26°',
        low: '11°',
        humidity: '18%',
        icon: 'sun' as const,
        wind: '10 km/h',
        featured: false,
        feels: '21°',
        visibility: '14 km',
        uv: '6',
    },
    {
        city: 'weatherCityMazar',
        condition: 'weatherCloudy',
        temp: '11°',
        high: '14°',
        low: '4°',
        humidity: '41%',
        icon: 'cloud' as const,
        wind: '6 km/h',
        featured: false,
        feels: '9°',
        visibility: '8 km',
        uv: '2',
    },
    {
        city: 'weatherCityJalalabad',
        condition: 'weatherRain',
        temp: '16°',
        high: '19°',
        low: '10°',
        humidity: '58%',
        icon: 'rain' as const,
        wind: '9 km/h',
        featured: false,
        feels: '15°',
        visibility: '6 km',
        uv: '3',
    },
    {
        city: 'weatherCityBamyan',
        condition: 'weatherSnow',
        temp: '1°',
        high: '4°',
        low: '-6°',
        humidity: '47%',
        icon: 'cloud' as const,
        wind: '14 km/h',
        featured: false,
        feels: '-2°',
        visibility: '9 km',
        uv: '3',
    },
] as const;

const hourly = [
    { label: 'weatherHourNow', temp: '14°', icon: 'sun' as const },
    { label: 'weatherHour12', temp: '16°', icon: 'sun' as const },
    { label: 'weatherHour15', temp: '17°', icon: 'cloud' as const },
    { label: 'weatherHour18', temp: '13°', icon: 'cloud' as const },
    { label: 'weatherHour21', temp: '9°', icon: 'cloud' as const },
    { label: 'weatherHour00', temp: '7°', icon: 'cloud' as const },
] as const;

const days = [
    { day: 'weatherDayToday', high: '17°', low: '6°', icon: 'sun' as const, condition: 'weatherClear' },
    { day: 'weatherDayTue', high: '15°', low: '5°', icon: 'cloud' as const, condition: 'weatherPartly' },
    { day: 'weatherDayWed', high: '12°', low: '3°', icon: 'rain' as const, condition: 'weatherRain' },
    { day: 'weatherDayThu', high: '11°', low: '2°', icon: 'cloud' as const, condition: 'weatherCloudy' },
    { day: 'weatherDayFri', high: '14°', low: '4°', icon: 'sun' as const, condition: 'weatherClear' },
] as const;

export default function HomeWeather() {
    const { locale } = usePage<SharedProps>().props;
    const t = portalText(locale);
    const featured = cities.find((city) => city.featured) ?? cities[0];
    const rest = cities.filter((city) => !city.featured);

    return (
        <section
            aria-labelledby="home-weather"
            className="scroll-mt-24 border-y border-[var(--brand-border)] bg-[var(--brand-cream)] py-16 sm:py-20"
        >
            <div className={publicContainer}>
                <div className="max-w-2xl">
                    <p className="section-label">{t('weatherBadge')}</p>
                    <h2
                        id="home-weather"
                        className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] text-andma-ink"
                    >
                        {t('weatherTitle')}
                    </h2>
                </div>

                <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-5">
                    <article className="relative isolate min-h-[28rem] overflow-hidden rounded-[1.85rem] border border-[var(--brand-border)] text-white shadow-[var(--brand-shadow)] lg:col-span-7 lg:min-h-[32rem]">
                        <img
                            src={weatherHero}
                            alt=""
                            className="absolute inset-0 size-full object-cover object-[center_35%]"
                            draggable={false}
                        />
                        <div
                            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,40,0.18)_0%,rgba(10,18,40,0.42)_42%,rgba(10,18,40,0.92)_100%)]"
                            aria-hidden
                        />
                        <div
                            className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(56,80,160,0.35)_0%,transparent_100%)]"
                            aria-hidden
                        />

                        <div className="relative z-10 flex h-full min-h-[28rem] flex-col justify-between p-6 sm:p-8 lg:min-h-[32rem]">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-white/70 uppercase">
                                        {t('weatherNational')}
                                    </p>
                                    <h3 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.03em]">
                                        {t(featured.city)}
                                    </h3>
                                    <p className="mt-1 text-sm text-white/75">{t(featured.condition)}</p>
                                </div>
                                <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/20 bg-white/15 backdrop-blur-md">
                                    <PortalIcon name={featured.icon} className="size-7" />
                                </span>
                            </div>

                            <div>
                                <p className="font-display text-[clamp(4.5rem,12vw,6.5rem)] font-semibold leading-none tracking-[-0.06em]">
                                    {featured.temp}
                                </p>
                                <p className="mt-3 text-sm text-white/75">
                                    {t('weatherFeelsLike')} {featured.feels} · {t('weatherHigh')} {featured.high} ·{' '}
                                    {t('weatherLow')} {featured.low}
                                </p>

                                <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    {[
                                        { label: t('weatherHumidity'), value: featured.humidity },
                                        { label: t('weatherWind'), value: featured.wind },
                                        { label: t('weatherVisibility'), value: featured.visibility },
                                        { label: t('weatherUv'), value: featured.uv },
                                    ].map((item) => (
                                        <div
                                            key={item.label}
                                            className="rounded-2xl border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur-md"
                                        >
                                            <dt className="text-[0.68rem] font-medium tracking-[0.08em] text-white/60 uppercase">
                                                {item.label}
                                            </dt>
                                            <dd className="mt-1 text-sm font-semibold">{item.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                    </article>

                    <div className="grid gap-4 lg:col-span-5">
                        <article className="relative overflow-hidden rounded-[1.85rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-[var(--brand-shadow)]">
                            <div className="absolute inset-x-0 top-0 h-28 overflow-hidden" aria-hidden>
                                <img src={weatherSky} alt="" className="size-full object-cover object-[center_20%] opacity-90" />
                                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,var(--brand-surface)_88%)]" />
                            </div>
                            <div className="relative p-5 sm:p-6">
                                <div className="flex items-center justify-between gap-3">
                                    <h3 className="text-sm font-semibold tracking-[0.12em] text-andma-ink uppercase">
                                        {t('weatherHourlyTitle')}
                                    </h3>
                                    <span className="text-xs text-[var(--brand-muted)]">{t(featured.city)}</span>
                                </div>
                                <ul className="mt-5 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                    {hourly.map((slot) => (
                                        <li
                                            key={slot.label}
                                            className="flex min-w-[4.5rem] flex-col items-center gap-2 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-cream)] px-3 py-3"
                                        >
                                            <span className="text-[0.68rem] font-medium text-[var(--brand-muted)]">
                                                {t(slot.label)}
                                            </span>
                                            <PortalIcon name={slot.icon} className="size-5 text-[var(--brand-primary)]" />
                                            <span className="font-display text-base font-semibold text-andma-ink">
                                                {slot.temp}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>

                        <article className="rounded-[1.85rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 shadow-[var(--brand-shadow)] sm:p-6">
                            <h3 className="text-sm font-semibold tracking-[0.12em] text-andma-ink uppercase">
                                {t('weatherWeekTitle')}
                            </h3>
                            <ul className="mt-4 divide-y divide-[var(--brand-border)]">
                                {days.map((day) => (
                                    <li key={day.day} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                                        <span className="w-16 shrink-0 text-sm font-semibold text-andma-ink">
                                            {t(day.day)}
                                        </span>
                                        <span className="inline-flex size-9 items-center justify-center rounded-full bg-[var(--brand-mint)] text-[var(--brand-primary)]">
                                            <PortalIcon name={day.icon} className="size-4" />
                                        </span>
                                        <span className="min-w-0 flex-1 truncate text-xs text-[var(--brand-muted)]">
                                            {t(day.condition)}
                                        </span>
                                        <span className="shrink-0 text-sm font-semibold text-andma-ink">
                                            {day.high}
                                            <span className="ms-2 font-medium text-[var(--brand-muted)]">{day.low}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    </div>
                </div>

                <div className="mt-8">
                    <h3 className="mb-4 text-sm font-semibold tracking-[0.12em] text-andma-ink uppercase">
                        {t('weatherCitiesTitle')}
                    </h3>
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                        {rest.map(({ city, condition, temp, high, low, humidity, icon, wind }) => (
                            <li
                                key={city}
                                className="rounded-[1.5rem] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 shadow-[var(--brand-shadow)] transition hover:-translate-y-0.5"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-semibold text-andma-ink">{t(city)}</p>
                                        <p className="mt-1 text-xs text-[var(--brand-muted)]">{t(condition)}</p>
                                    </div>
                                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--brand-mint)] text-[var(--brand-primary)]">
                                        <PortalIcon name={icon} className="size-5" />
                                    </span>
                                </div>
                                <div className="mt-5 flex items-end justify-between gap-3">
                                    <p className="font-display text-3xl font-semibold tracking-[-0.04em] text-andma-ink">
                                        {temp}
                                    </p>
                                    <p className="text-xs text-[var(--brand-muted)]">
                                        {t('weatherHigh')} {high} · {t('weatherLow')} {low}
                                    </p>
                                </div>
                                <p className="mt-3 text-xs text-[var(--brand-muted)]">
                                    {t('weatherHumidity')} {humidity} · {t('weatherWind')} {wind}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
