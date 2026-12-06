import { useForm, usePage } from '@inertiajs/react';
import { useEffect, useMemo } from 'react';

import type { SharedProps } from '../types/page';
import type { ProvinceVolunteerStat } from './VolunteerProvinceMap';

type Interest =
    | 'first_aid'
    | 'logistics'
    | 'community_outreach'
    | 'translation'
    | 'search_rescue'
    | 'communications'
    | 'admin_support';

type Availability = 'weekdays' | 'weekends' | 'evenings' | 'on_call' | 'flexible';
type Gender = 'male' | 'female' | 'prefer_not_to_say';

const pageCopy = {
    en: {
        title: 'Apply to volunteer',
        intro: 'Tell ANDMA where you can help. Provincial offices review applications and follow up when a role matches your skills.',
        name: 'Full name',
        phone: 'Phone',
        email: 'Email (optional)',
        gender: 'Gender',
        selectGender: 'Select gender',
        province: 'Province',
        selectProvince: 'Select a province',
        district: 'District / area',
        interest: 'How you can help',
        availability: 'Availability',
        languages: 'Languages',
        languagesHint: 'Example: Dari, Pashto, English',
        experience: 'Relevant experience (optional)',
        motivation: 'Why you want to volunteer',
        submit: 'Submit application',
        sending: 'Sending…',
        sent: 'Thank you. Your application was received.',
        limited: 'Too many submissions from this network. Please wait a minute and try again.',
        genders: {
            male: 'Male',
            female: 'Female',
            prefer_not_to_say: 'Prefer not to say',
        },
        interests: {
            first_aid: 'First aid & health support',
            logistics: 'Relief logistics',
            community_outreach: 'Community outreach',
            translation: 'Translation & public messaging',
            search_rescue: 'Search & rescue support',
            communications: 'Communications & coordination',
            admin_support: 'Admin & data support',
        },
        availabilities: {
            weekdays: 'Weekdays',
            weekends: 'Weekends',
            evenings: 'Evenings',
            on_call: 'On call for emergencies',
            flexible: 'Flexible',
        },
    },
    dr: {
        title: 'درخواست داوطلبی',
        intro: 'به اداره بگویید کجا می‌توانید کمک کنید. دفاتر ولایتی درخواست‌ها را بررسی می‌کنند و در صورت نیاز تماس می‌گیرند.',
        name: 'نام کامل',
        phone: 'تلفن',
        email: 'ایمیل (اختیاری)',
        gender: 'جنسیت',
        selectGender: 'جنسیت را انتخاب کنید',
        province: 'ولایت',
        selectProvince: 'یک ولایت را انتخاب کنید',
        district: 'ولسوالی / منطقه',
        interest: 'چگونه می‌توانید کمک کنید',
        availability: 'زمان در دسترس بودن',
        languages: 'زبان‌ها',
        languagesHint: 'مثال: دری، پشتو، انگلیسی',
        experience: 'تجربهٔ مرتبط (اختیاری)',
        motivation: 'چرا می‌خواهید داوطلب شوید',
        submit: 'ارسال درخواست',
        sending: 'در حال ارسال…',
        sent: 'سپاس. درخواست شما دریافت شد.',
        limited: 'ارسال‌های زیاد از این شبکه. یک دقیقه صبر کنید و دوباره تلاش کنید.',
        genders: {
            male: 'مرد',
            female: 'زن',
            prefer_not_to_say: 'ترجیح می‌دهم نگویم',
        },
        interests: {
            first_aid: 'کمک‌های اولیه و حمایت صحی',
            logistics: 'تدارکات امداد',
            community_outreach: 'ارتباط با جامعه',
            translation: 'ترجمه و پیام‌رسانی عمومی',
            search_rescue: 'حمایت جستجو و نجات',
            communications: 'ارتباطات و هماهنگی',
            admin_support: 'حمایت اداری و داده‌ها',
        },
        availabilities: {
            weekdays: 'روزهای هفته',
            weekends: 'آخر هفته',
            evenings: 'شب‌ها',
            on_call: 'آماده برای اضطرار',
            flexible: 'انعطاف‌پذیر',
        },
    },
    ps: {
        title: 'د داوطلبۍ غوښتنلیک',
        intro: 'اندما ته ووایاست چې چیرې مرسته کولی شئ. ولایتي دفترونه غوښتنلیکونه څېړي او اړتیا کې اړیکه نیسي.',
        name: 'بشپړ نوم',
        phone: 'تلیفون',
        email: 'برېښنالیک (اختیاري)',
        gender: 'جنسیت',
        selectGender: 'جنسیت وټاکئ',
        province: 'ولایت',
        selectProvince: 'یو ولایت وټاکئ',
        district: 'ولسوالۍ / سیمه',
        interest: 'څنګه مرسته کولی شئ',
        availability: 'د شتون وخت',
        languages: 'ژبې',
        languagesHint: 'بېلګه: دري، پښتو، انګلیسي',
        experience: 'اړونده تجربه (اختیاري)',
        motivation: 'ولې غواړئ داوطلب شئ',
        submit: 'غوښتنلیک ولېږئ',
        sending: 'لېږل کېږي…',
        sent: 'مننه. ستاسو غوښتنلیک ترلاسه شو.',
        limited: 'له دې شبکې ډېرې سپارنې. یوه دقیقه صبر وکړئ او بیا هڅه وکړئ.',
        genders: {
            male: 'نارینه',
            female: 'ښځینه',
            prefer_not_to_say: 'نه غواړم ووایم',
        },
        interests: {
            first_aid: 'لومړنۍ مرستې او روغتیایي ملاتړ',
            logistics: 'د امداد لوژستیک',
            community_outreach: 'د ټولنې اړیکې',
            translation: 'ژباړه او عامه پیغامونه',
            search_rescue: 'د لټون او ژغورنې ملاتړ',
            communications: 'اړیکې او همغږي',
            admin_support: 'اداري او معلوماتي ملاتړ',
        },
        availabilities: {
            weekdays: 'د اوونۍ ورځې',
            weekends: 'د اوونۍ پای',
            evenings: 'ماښامونه',
            on_call: 'د بېړني حالت لپاره چمتو',
            flexible: 'انعطاف منونکی',
        },
    },
} as const;

const interests = Object.keys(pageCopy.en.interests) as Interest[];
const availabilities = Object.keys(pageCopy.en.availabilities) as Availability[];
const genders = Object.keys(pageCopy.en.genders) as Gender[];

const fieldClass =
    'mt-2 block w-full rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-2.5 text-base font-normal text-andma-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand aria-invalid:border-andma-red';

const textareaClass = fieldClass.replace('rounded-full', 'rounded-[1.25rem]');

export default function VolunteerForm({
    provinces,
    preferredProvinceId = null,
    preferredInterest = null,
}: {
    provinces: ProvinceVolunteerStat[];
    preferredProvinceId?: string | null;
    preferredInterest?: Interest | null;
}) {
    const { props, flash } = usePage<SharedProps>();
    const c = pageCopy[props.locale];
    const locale = props.locale;
    const status = typeof flash.volunteerStatus === 'string' ? flash.volunteerStatus : null;

    const sorted = useMemo(
        () => [...provinces].sort((a, b) => a.name_en.localeCompare(b.name_en)),
        [provinces],
    );

    const form = useForm({
        name: '',
        phone: '',
        email: '',
        gender: '' as Gender | '',
        province: '',
        province_id: preferredProvinceId ?? '',
        district: '',
        interest: 'community_outreach' as Interest,
        availability: 'flexible' as Availability,
        languages: '',
        experience: '',
        motivation: '',
    });

    useEffect(() => {
        if (!preferredProvinceId) return;
        const match = provinces.find((item) => item.id === preferredProvinceId);
        if (!match) return;
        form.setData('province_id', match.id);
        form.setData('province', match.name_en);
        // Only sync when the map selection changes.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [preferredProvinceId]);

    useEffect(() => {
        if (!preferredInterest) return;
        form.setData('interest', preferredInterest);
        // Only sync when a role chip is chosen.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [preferredInterest]);

    const onProvinceChange = (provinceId: string) => {
        const match = provinces.find((item) => item.id === provinceId);
        form.setData('province_id', provinceId);
        form.setData('province', match?.name_en ?? '');
    };

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        form.post('/volunteers/applications', {
            preserveScroll: true,
            onSuccess: () => form.reset('motivation', 'experience', 'district'),
        });
    };

    return (
        <div className="border border-[var(--brand-border)] bg-[var(--brand-cream)] p-5 sm:p-7">
            {status === 'sent' ? (
                <p className="mb-5 border border-[color-mix(in_srgb,var(--brand-primary)_22%,transparent)] bg-white px-4 py-3 text-sm font-medium text-andma-brand">
                    {c.sent}
                </p>
            ) : null}
            {status === 'limited' ? (
                <p className="mb-5 border border-andma-red/25 bg-andma-red-soft px-4 py-3 text-sm font-medium text-andma-red">
                    {c.limited}
                </p>
            ) : null}

            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                <Field label={c.name} error={form.errors.name}>
                    <input
                        id="volunteer-name"
                        name="name"
                        value={form.data.name}
                        onChange={(event) => form.setData('name', event.target.value)}
                        className={fieldClass}
                        autoComplete="name"
                        required
                    />
                </Field>

                <Field label={c.phone} error={form.errors.phone}>
                    <input
                        id="volunteer-phone"
                        name="phone"
                        value={form.data.phone}
                        onChange={(event) => form.setData('phone', event.target.value)}
                        className={fieldClass}
                        inputMode="tel"
                        autoComplete="tel"
                        dir="ltr"
                        required
                    />
                </Field>

                <Field label={c.email} error={form.errors.email}>
                    <input
                        id="volunteer-email"
                        name="email"
                        type="email"
                        value={form.data.email}
                        onChange={(event) => form.setData('email', event.target.value)}
                        className={fieldClass}
                        autoComplete="email"
                        dir="ltr"
                    />
                </Field>

                <Field label={c.gender} error={form.errors.gender}>
                    <select
                        id="volunteer-gender"
                        name="gender"
                        value={form.data.gender}
                        onChange={(event) => form.setData('gender', event.target.value as Gender)}
                        className={fieldClass}
                        required
                    >
                        <option value="">{c.selectGender}</option>
                        {genders.map((value) => (
                            <option key={value} value={value}>
                                {c.genders[value]}
                            </option>
                        ))}
                    </select>
                </Field>

                <Field label={c.province} error={form.errors.province_id}>
                    <select
                        id="volunteer-province"
                        name="province_id"
                        value={form.data.province_id}
                        onChange={(event) => onProvinceChange(event.target.value)}
                        className={fieldClass}
                        required
                    >
                        <option value="">{c.selectProvince}</option>
                        {sorted.map((item) => (
                            <option key={item.id} value={item.id}>
                                {locale === 'dr' ? item.name_dr : locale === 'ps' ? item.name_ps : item.name_en}
                            </option>
                        ))}
                    </select>
                </Field>

                <Field label={c.district} error={form.errors.district}>
                    <input
                        id="volunteer-district"
                        name="district"
                        value={form.data.district}
                        onChange={(event) => form.setData('district', event.target.value)}
                        className={fieldClass}
                        required
                    />
                </Field>

                <Field label={c.interest} error={form.errors.interest}>
                    <select
                        id="volunteer-interest"
                        name="interest"
                        value={form.data.interest}
                        onChange={(event) => form.setData('interest', event.target.value as Interest)}
                        className={fieldClass}
                        required
                    >
                        {interests.map((value) => (
                            <option key={value} value={value}>
                                {c.interests[value]}
                            </option>
                        ))}
                    </select>
                </Field>

                <Field label={c.availability} error={form.errors.availability}>
                    <select
                        id="volunteer-availability"
                        name="availability"
                        value={form.data.availability}
                        onChange={(event) =>
                            form.setData('availability', event.target.value as Availability)
                        }
                        className={fieldClass}
                        required
                    >
                        {availabilities.map((value) => (
                            <option key={value} value={value}>
                                {c.availabilities[value]}
                            </option>
                        ))}
                    </select>
                </Field>

                <Field
                    label={c.languages}
                    hint={c.languagesHint}
                    error={form.errors.languages}
                    className="sm:col-span-2"
                >
                    <input
                        id="volunteer-languages"
                        name="languages"
                        value={form.data.languages}
                        onChange={(event) => form.setData('languages', event.target.value)}
                        className={fieldClass}
                        required
                    />
                </Field>

                <Field label={c.experience} error={form.errors.experience} className="sm:col-span-2">
                    <textarea
                        id="volunteer-experience"
                        name="experience"
                        rows={3}
                        value={form.data.experience}
                        onChange={(event) => form.setData('experience', event.target.value)}
                        className={textareaClass}
                    />
                </Field>

                <Field label={c.motivation} error={form.errors.motivation} className="sm:col-span-2">
                    <textarea
                        id="volunteer-motivation"
                        name="motivation"
                        rows={4}
                        value={form.data.motivation}
                        onChange={(event) => form.setData('motivation', event.target.value)}
                        className={textareaClass}
                        required
                    />
                </Field>

                <div className="sm:col-span-2">
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="focus-ring btn-solid inline-flex min-h-11 items-center justify-center px-5 text-sm disabled:opacity-60"
                    >
                        {form.processing ? c.sending : c.submit}
                    </button>
                </div>
            </form>
        </div>
    );
}

function Field({
    label,
    hint,
    error,
    className = '',
    children,
}: {
    label: string;
    hint?: string;
    error?: string;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <label className={`grid gap-1.5 text-sm font-semibold text-andma-ink ${className}`}>
            <span>{label}</span>
            {children}
            {hint ? <span className="text-xs font-normal text-[var(--brand-muted)]">{hint}</span> : null}
            {error ? <span className="text-xs font-medium text-andma-red">{error}</span> : null}
        </label>
    );
}
