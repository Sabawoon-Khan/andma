import { useForm, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import type { SharedProps } from '../types/page';
import PortalIcon from './PortalIcon';

type Mode = 'enquiry' | 'disaster';

const translations = {
    en: {
        enquiryTab: 'General enquiry',
        disasterTab: 'Report a disaster',
        enquiryTitle: 'Send us a message',
        enquiryDescription: 'Use this form for general enquiries.',
        disasterTitle: 'Report a disaster',
        disasterDescription: 'Share what you are seeing so ANDMA can follow up. For immediate danger, call first.',
        name: 'Full name',
        phone: 'Phone number',
        email: 'Email address',
        emailOptional: 'Email (optional)',
        province: 'Province',
        location: 'District or location',
        hazard: 'Hazard type',
        message: 'Message',
        details: 'What happened',
        send: 'Send message',
        sendReport: 'Submit report',
        sending: 'Sending…',
        sent: 'Your message was sent.',
        reportSent: 'Your disaster report was sent.',
        unavailable: 'The form could not send. You can email us directly at',
        limited: 'Too many attempts. Please wait a minute and try again.',
        selectProvince: 'Select a province',
        selectHazard: 'Select a hazard',
        hazards: {
            flood: 'Flood',
            earthquake: 'Earthquake',
            landslide: 'Landslide',
            avalanche: 'Avalanche',
            drought: 'Drought',
            storm: 'Storm / strong wind',
            fire: 'Fire',
            other: 'Other',
        },
    },
    dr: {
        enquiryTab: 'پرسش عمومی',
        disasterTab: 'گزارش حادثه',
        enquiryTitle: 'برای ما پیام بفرستید',
        enquiryDescription: 'برای پرسش‌های عمومی از این فرم استفاده کنید.',
        disasterTitle: 'گزارش یک حادثه',
        disasterDescription: 'آنچه می‌بینید را بنویسید تا اداره پیگیری کند. در خطر فوری، ابتدا تماس بگیرید.',
        name: 'نام کامل',
        phone: 'شماره تلفن',
        email: 'نشانی ایمیل',
        emailOptional: 'ایمیل (اختیاری)',
        province: 'ولایت',
        location: 'ولسوالی یا موقعیت',
        hazard: 'نوع حادثه',
        message: 'پیام',
        details: 'چه رخ داده است',
        send: 'ارسال پیام',
        sendReport: 'ارسال گزارش',
        sending: 'در حال ارسال…',
        sent: 'پیام شما ارسال شد.',
        reportSent: 'گزارش حادثه شما ارسال شد.',
        unavailable: 'ارسال ممکن نشد. می‌توانید مستقیماً ایمیل بفرستید به',
        limited: 'تلاش‌های زیادی انجام شد. یک دقیقه صبر کنید و دوباره تلاش کنید.',
        selectProvince: 'ولایت را انتخاب کنید',
        selectHazard: 'نوع حادثه را انتخاب کنید',
        hazards: {
            flood: 'سیلاب',
            earthquake: 'زلزله',
            landslide: 'ریزش کوه',
            avalanche: 'بهمن',
            drought: 'خشکسالی',
            storm: 'طوفان / باد شدید',
            fire: 'آتش‌سوزی',
            other: 'سایر',
        },
    },
    ps: {
        enquiryTab: 'عمومي پوښتنه',
        disasterTab: 'د پېښې راپور',
        enquiryTitle: 'موږ ته پیغام واستوئ',
        enquiryDescription: 'د عمومي پوښتنو لپاره دا فورمه وکاروئ.',
        disasterTitle: 'د پېښې راپور',
        disasterDescription: 'هغه څه چې ګورئ ولیکئ ترڅو اداره تعقیب کړي. په بیړني خطر کې لومړی زنګ ووهئ.',
        name: 'بشپړ نوم',
        phone: 'د تلیفون شمېره',
        email: 'د برېښنالیک پته',
        emailOptional: 'برېښنالیک (اختياري)',
        province: 'ولایت',
        location: 'ولسوالۍ یا ځای',
        hazard: 'د پېښې ډول',
        message: 'پیغام',
        details: 'څه پېښ شوي',
        send: 'پیغام واستوئ',
        sendReport: 'راپور واستوئ',
        sending: 'د لېږلو په حال کې…',
        sent: 'ستاسو پیغام ولېږل شو.',
        reportSent: 'ستاسو د پېښې راپور ولېږل شو.',
        unavailable: 'لېږل ونه شول. په دې پته نېغ برېښنالیک راولېږئ',
        limited: 'ډېرې هڅې شوې دي. یوه دقیقه وروسته بیا هڅه وکړئ.',
        selectProvince: 'ولایت وټاکئ',
        selectHazard: 'د پېښې ډول وټاکئ',
        hazards: {
            flood: 'سیلاب',
            earthquake: 'زلزله',
            landslide: 'ځمک‌ښویدن',
            avalanche: 'واوره ښوېدل',
            drought: 'وچکالي',
            storm: 'طوفان / سخت باد',
            fire: 'اور',
            other: 'نور',
        },
    },
};

const provinces = ['Kabul', 'Herat', 'Balkh', 'Nangarhar', 'Kandahar', 'Bamyan', 'Badakhshan', 'Other'] as const;

const hazardKeys = ['flood', 'earthquake', 'landslide', 'avalanche', 'drought', 'storm', 'fire', 'other'] as const;

const fieldClass =
    'mt-2 block w-full rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-2.5 text-base text-andma-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand aria-invalid:border-andma-red';

const textareaClass = fieldClass.replace('rounded-full', 'rounded-[1.25rem]');

function modeFromHash(): Mode {
    if (typeof window === 'undefined') return 'enquiry';
    return window.location.hash === '#report-disaster' ? 'disaster' : 'enquiry';
}

export default function ContactForm({ email }: { email: string }) {
    const { props, flash } = usePage<SharedProps>();
    const c = translations[props.locale];
    const [mode, setMode] = useState<Mode>(modeFromHash);

    const enquiry = useForm({ name: '', email: '', message: '' });
    const disaster = useForm({
        name: '',
        phone: '',
        email: '',
        province: '',
        location: '',
        hazard: '',
        details: '',
    });

    useEffect(() => {
        const sync = () => setMode(modeFromHash());
        sync();
        window.addEventListener('hashchange', sync);
        return () => window.removeEventListener('hashchange', sync);
    }, []);

    useEffect(() => {
        if (flash.disasterStatus) setMode('disaster');
        if (flash.contactStatus) setMode('enquiry');
    }, [flash.contactStatus, flash.disasterStatus]);

    const selectMode = (next: Mode) => {
        setMode(next);
        const hash = next === 'disaster' ? '#report-disaster' : '#contact-form';
        if (window.location.hash !== hash) {
            window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
        }
    };

    const processing = mode === 'enquiry' ? enquiry.processing : disaster.processing;
    const status = mode === 'enquiry' ? flash.contactStatus : flash.disasterStatus;

    return (
        <section
            id="contact-form"
            aria-labelledby="contact-form-heading"
            className="public-panel scroll-mt-24 p-6 sm:p-8"
        >
            <div
                id="report-disaster"
                className="flex rounded-full bg-[var(--brand-bg)] p-1"
                role="tablist"
                aria-label="Form type"
            >
                {(
                    [
                        { id: 'enquiry', label: c.enquiryTab },
                        { id: 'disaster', label: c.disasterTab },
                    ] as const
                ).map(({ id, label }) => {
                    const active = mode === id;
                    return (
                        <button
                            key={id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => selectMode(id)}
                            className={`focus-ring flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                                active
                                    ? id === 'disaster'
                                        ? 'bg-andma-red text-white shadow-sm'
                                        : 'bg-andma-brand text-white shadow-sm'
                                    : 'text-[var(--brand-muted)] hover:text-andma-ink'
                            }`}
                        >
                            {label}
                        </button>
                    );
                })}
            </div>

            <p className="section-label mt-6">ANDMA</p>
            <h2
                id="contact-form-heading"
                className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-andma-ink"
            >
                {mode === 'enquiry' ? c.enquiryTitle : c.disasterTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--brand-muted)]">
                {mode === 'enquiry' ? c.enquiryDescription : c.disasterDescription}
            </p>

            {mode === 'enquiry' ? (
                <form
                    className="mt-6 grid gap-4 sm:grid-cols-2"
                    onSubmit={(event) => {
                        event.preventDefault();
                        if (enquiry.processing) return;
                        enquiry.post('/contacts/messages', {
                            preserveScroll: true,
                            onSuccess: (page) => {
                                if (page.flash.contactStatus === 'sent') enquiry.reset();
                            },
                        });
                    }}
                >
                    <div>
                        <label htmlFor="contact-name" className="text-sm font-semibold">
                            {c.name}
                        </label>
                        <input
                            id="contact-name"
                            name="name"
                            required
                            maxLength={120}
                            autoComplete="name"
                            dir="auto"
                            value={enquiry.data.name}
                            aria-invalid={Boolean(enquiry.errors.name)}
                            className={fieldClass}
                            onChange={(event) => enquiry.setData('name', event.target.value)}
                        />
                        {enquiry.errors.name && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {enquiry.errors.name}
                            </p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="contact-email" className="text-sm font-semibold">
                            {c.email}
                        </label>
                        <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            maxLength={254}
                            autoComplete="email"
                            dir="ltr"
                            value={enquiry.data.email}
                            aria-invalid={Boolean(enquiry.errors.email)}
                            className={fieldClass}
                            onChange={(event) => enquiry.setData('email', event.target.value)}
                        />
                        {enquiry.errors.email && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {enquiry.errors.email}
                            </p>
                        )}
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="contact-message" className="text-sm font-semibold">
                            {c.message}
                        </label>
                        <textarea
                            id="contact-message"
                            name="message"
                            required
                            maxLength={4000}
                            rows={5}
                            dir="auto"
                            value={enquiry.data.message}
                            aria-invalid={Boolean(enquiry.errors.message)}
                            className={textareaClass}
                            onChange={(event) => enquiry.setData('message', event.target.value)}
                        />
                        {enquiry.errors.message && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {enquiry.errors.message}
                            </p>
                        )}
                    </div>
                    <FormFooter
                        processing={processing}
                        sendLabel={c.send}
                        sendingLabel={c.sending}
                        status={status}
                        sentLabel={c.sent}
                        limitedLabel={c.limited}
                        unavailableLabel={c.unavailable}
                        email={email}
                        danger={false}
                    />
                </form>
            ) : (
                <form
                    className="mt-6 grid gap-4 sm:grid-cols-2"
                    onSubmit={(event) => {
                        event.preventDefault();
                        if (disaster.processing) return;
                        disaster.post('/contacts/disaster-reports', {
                            preserveScroll: true,
                            onSuccess: (page) => {
                                if (page.flash.disasterStatus === 'sent') disaster.reset();
                            },
                        });
                    }}
                >
                    <div>
                        <label htmlFor="disaster-name" className="text-sm font-semibold">
                            {c.name}
                        </label>
                        <input
                            id="disaster-name"
                            name="name"
                            required
                            maxLength={120}
                            autoComplete="name"
                            dir="auto"
                            value={disaster.data.name}
                            aria-invalid={Boolean(disaster.errors.name)}
                            className={fieldClass}
                            onChange={(event) => disaster.setData('name', event.target.value)}
                        />
                        {disaster.errors.name && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {disaster.errors.name}
                            </p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="disaster-phone" className="text-sm font-semibold">
                            {c.phone}
                        </label>
                        <input
                            id="disaster-phone"
                            name="phone"
                            type="tel"
                            required
                            maxLength={40}
                            autoComplete="tel"
                            dir="ltr"
                            value={disaster.data.phone}
                            aria-invalid={Boolean(disaster.errors.phone)}
                            className={fieldClass}
                            onChange={(event) => disaster.setData('phone', event.target.value)}
                        />
                        {disaster.errors.phone && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {disaster.errors.phone}
                            </p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="disaster-email" className="text-sm font-semibold">
                            {c.emailOptional}
                        </label>
                        <input
                            id="disaster-email"
                            name="email"
                            type="email"
                            maxLength={254}
                            autoComplete="email"
                            dir="ltr"
                            value={disaster.data.email}
                            aria-invalid={Boolean(disaster.errors.email)}
                            className={fieldClass}
                            onChange={(event) => disaster.setData('email', event.target.value)}
                        />
                        {disaster.errors.email && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {disaster.errors.email}
                            </p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="disaster-province" className="text-sm font-semibold">
                            {c.province}
                        </label>
                        <select
                            id="disaster-province"
                            name="province"
                            required
                            value={disaster.data.province}
                            aria-invalid={Boolean(disaster.errors.province)}
                            className={fieldClass}
                            onChange={(event) => disaster.setData('province', event.target.value)}
                        >
                            <option value="">{c.selectProvince}</option>
                            {provinces.map((province) => (
                                <option key={province} value={province}>
                                    {province}
                                </option>
                            ))}
                        </select>
                        {disaster.errors.province && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {disaster.errors.province}
                            </p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="disaster-location" className="text-sm font-semibold">
                            {c.location}
                        </label>
                        <input
                            id="disaster-location"
                            name="location"
                            required
                            maxLength={120}
                            dir="auto"
                            value={disaster.data.location}
                            aria-invalid={Boolean(disaster.errors.location)}
                            className={fieldClass}
                            onChange={(event) => disaster.setData('location', event.target.value)}
                        />
                        {disaster.errors.location && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {disaster.errors.location}
                            </p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="disaster-hazard" className="text-sm font-semibold">
                            {c.hazard}
                        </label>
                        <select
                            id="disaster-hazard"
                            name="hazard"
                            required
                            value={disaster.data.hazard}
                            aria-invalid={Boolean(disaster.errors.hazard)}
                            className={fieldClass}
                            onChange={(event) => disaster.setData('hazard', event.target.value)}
                        >
                            <option value="">{c.selectHazard}</option>
                            {hazardKeys.map((key) => (
                                <option key={key} value={c.hazards[key]}>
                                    {c.hazards[key]}
                                </option>
                            ))}
                        </select>
                        {disaster.errors.hazard && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {disaster.errors.hazard}
                            </p>
                        )}
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="disaster-details" className="text-sm font-semibold">
                            {c.details}
                        </label>
                        <textarea
                            id="disaster-details"
                            name="details"
                            required
                            maxLength={4000}
                            rows={5}
                            dir="auto"
                            value={disaster.data.details}
                            aria-invalid={Boolean(disaster.errors.details)}
                            className={textareaClass}
                            onChange={(event) => disaster.setData('details', event.target.value)}
                        />
                        {disaster.errors.details && (
                            <p role="alert" className="mt-1 text-sm text-red-700">
                                {disaster.errors.details}
                            </p>
                        )}
                    </div>
                    <FormFooter
                        processing={processing}
                        sendLabel={c.sendReport}
                        sendingLabel={c.sending}
                        status={status}
                        sentLabel={c.reportSent}
                        limitedLabel={c.limited}
                        unavailableLabel={c.unavailable}
                        email={email}
                        danger
                    />
                </form>
            )}
        </section>
    );
}

function FormFooter({
    processing,
    sendLabel,
    sendingLabel,
    status,
    sentLabel,
    limitedLabel,
    unavailableLabel,
    email,
    danger,
}: {
    processing: boolean;
    sendLabel: string;
    sendingLabel: string;
    status: unknown;
    sentLabel: string;
    limitedLabel: string;
    unavailableLabel: string;
    email: string;
    danger: boolean;
}) {
    return (
        <div className="sm:col-span-2">
            <button
                disabled={processing}
                className={`focus-ring inline-flex min-h-11 gap-2 px-6 text-sm disabled:opacity-60 ${
                    danger ? 'btn-danger' : 'btn-solid'
                }`}
            >
                {processing ? sendingLabel : sendLabel}
                <PortalIcon name="arrow" className="size-4 rtl:rotate-180" />
            </button>
            {status === 'sent' && (
                <p role="status" className="mt-3 text-sm text-green-800">
                    {sentLabel}
                </p>
            )}
            {status === 'limited' && (
                <p role="alert" className="mt-3 text-sm text-red-800">
                    {limitedLabel}
                </p>
            )}
            {status === 'unavailable' && (
                <p role="alert" className="mt-3 text-sm text-red-800">
                    {unavailableLabel}{' '}
                    <a className="underline" href={`mailto:${email}`}>
                        <bdi>{email}</bdi>
                    </a>
                    .
                </p>
            )}
        </div>
    );
}
