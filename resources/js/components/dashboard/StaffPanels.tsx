import { Form, Link } from '@inertiajs/react';
import { type Ref } from 'react';
import { DataTable, Modal, StatusPill, TableActions, TextButton } from './ui';

const audienceLabels: Record<'all' | 'admin' | 'staff' | 'member', string> = {
    all: 'Everyone',
    admin: 'Administrators',
    staff: 'Staff',
    member: 'Members',
};
const employmentLabels = {
    full_time: 'Full time',
    part_time: 'Part time',
    contract: 'Contract',
    temporary: 'Temporary',
    internship: 'Internship',
} as const;
const opportunityKindLabels = {
    procurement: 'Procurement',
    partnership: 'Partnership',
    other: 'Other',
} as const;

type Audience = 'admin' | 'staff' | 'member' | 'all';
type Announcement = { id: number; title: string; body: string; audience: Audience };
type EmploymentType = keyof typeof employmentLabels;
type JobOpening = {
    id: number;
    slug: string;
    title: string;
    department: string;
    location: string;
    employment_type: EmploymentType;
    description: string;
    requirements: string | null;
    application_email: string | null;
    application_url: string | null;
    closes_on: string | null;
    published: boolean;
};
type OpportunityKind = keyof typeof opportunityKindLabels;
type Opportunity = {
    id: number;
    slug: string;
    kind: OpportunityKind;
    title: string;
    department: string | null;
    location: string | null;
    reference_code: string | null;
    summary: string | null;
    body: string;
    contact_email: string | null;
    document_url: string | null;
    closes_on: string | null;
    published: boolean;
};
type ContactMessage = { id: number; name: string; email: string; message: string; created_at: string };
type DisasterReport = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    province: string;
    location: string;
    hazard: string;
    details: string;
    created_at: string;
};
type VolunteerApplication = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    province: string;
    district: string;
    interest: string;
    availability: string;
    languages: string;
    experience: string | null;
    motivation: string;
    status: string;
    created_at: string;
};

function formatWhen(value: string) {
    return new Date(value).toLocaleString();
}

export function Inbox({
    contactMessages,
    disasterReports,
    volunteerApplications,
}: {
    contactMessages: ContactMessage[];
    disasterReports: DisasterReport[];
    volunteerApplications: VolunteerApplication[];
}) {
    return (
        <div className="grid gap-6">
            <section className="grid gap-3">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-semibold tracking-[-0.02em]">Contact messages</h2>
                    <StatusPill>{contactMessages.length}</StatusPill>
                </div>
                <DataTable columns={['Name', 'Email', 'Message', 'Received']} empty="No contact messages yet.">
                    {contactMessages.map((item) => (
                        <tr key={item.id}>
                            <td className="font-medium whitespace-nowrap">{item.name}</td>
                            <td>
                                <a href={`mailto:${item.email}`} className="text-andma-brand hover:underline break-all">
                                    {item.email}
                                </a>
                            </td>
                            <td className="max-w-md">
                                <p className="line-clamp-2 text-andma-ink-soft">{item.message}</p>
                            </td>
                            <td className="whitespace-nowrap text-andma-ink-soft">
                                <time dateTime={item.created_at}>{formatWhen(item.created_at)}</time>
                            </td>
                        </tr>
                    ))}
                </DataTable>
            </section>

            <section className="grid gap-3">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-semibold tracking-[-0.02em]">Disaster reports</h2>
                    <StatusPill tone="danger">{disasterReports.length}</StatusPill>
                </div>
                <DataTable
                    columns={['Reporter', 'Hazard', 'Location', 'Details', 'Received']}
                    empty="No disaster reports yet."
                >
                    {disasterReports.map((item) => (
                        <tr key={item.id}>
                            <td>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-xs text-andma-ink-soft">
                                    <bdi dir="ltr">{item.phone}</bdi>
                                    {item.email ? ` · ${item.email}` : ''}
                                </p>
                            </td>
                            <td>
                                <StatusPill tone="danger">{item.hazard}</StatusPill>
                            </td>
                            <td className="whitespace-nowrap">
                                {item.province}
                                <span className="block text-xs text-andma-ink-soft">{item.location}</span>
                            </td>
                            <td className="max-w-sm">
                                <p className="line-clamp-2 text-andma-ink-soft">{item.details}</p>
                            </td>
                            <td className="whitespace-nowrap text-andma-ink-soft">
                                <time dateTime={item.created_at}>{formatWhen(item.created_at)}</time>
                            </td>
                        </tr>
                    ))}
                </DataTable>
            </section>

            <section className="grid gap-3">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-semibold tracking-[-0.02em]">Volunteer applicants</h2>
                    <StatusPill>{volunteerApplications.length}</StatusPill>
                </div>
                <DataTable
                    columns={['Name', 'Interest', 'Location', 'Availability', 'Status', 'Received']}
                    empty="No volunteer applications yet."
                >
                    {volunteerApplications.map((item) => (
                        <tr key={item.id}>
                            <td>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-xs text-andma-ink-soft">
                                    <bdi dir="ltr">{item.phone}</bdi>
                                    {item.email ? ` · ${item.email}` : ''}
                                </p>
                            </td>
                            <td className="capitalize">{item.interest.replaceAll('_', ' ')}</td>
                            <td className="whitespace-nowrap">
                                {item.province}
                                <span className="block text-xs text-andma-ink-soft">{item.district}</span>
                            </td>
                            <td className="capitalize text-andma-ink-soft">
                                {item.availability.replaceAll('_', ' ')}
                                <span className="block text-xs">{item.languages}</span>
                            </td>
                            <td>
                                <StatusPill tone="brand">{item.status}</StatusPill>
                            </td>
                            <td className="whitespace-nowrap text-andma-ink-soft">
                                <time dateTime={item.created_at}>{formatWhen(item.created_at)}</time>
                            </td>
                        </tr>
                    ))}
                </DataTable>
            </section>
        </div>
    );
}

export function NewsForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: Announcement;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    return (
        <Form
            action={item ? `/announcement-listings/${item.id}` : '/announcement-listings'}
            method={item ? 'put' : 'post'}
            className="portal-form"
            onSuccess={close}
            resetOnSuccess={!item}
        >
            {({ errors, processing, recentlySuccessful }) => (
                <>
                    <label>
                        Title
                        <input ref={titleRef} name="title" defaultValue={item?.title} maxLength={160} required />
                        {errors.title && <span role="alert">{errors.title}</span>}
                    </label>
                    <label>
                        Message
                        <textarea name="body" defaultValue={item?.body} rows={5} maxLength={10000} required />
                        {errors.body && <span role="alert">{errors.body}</span>}
                    </label>
                    <label>
                        Audience
                        <select name="audience" defaultValue={item?.audience ?? 'all'}>
                            {Object.entries(audienceLabels).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.audience && <span role="alert">{errors.audience}</span>}
                    </label>
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Publish'}
                        </button>
                        {(close || cancel) && (
                            <button
                                type="button"
                                className="text-sm font-semibold hover:underline"
                                onClick={close ?? cancel}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                    {recentlySuccessful && <small role="status">Announcement published.</small>}
                </>
            )}
        </Form>
    );
}

export function CareersPanel({
    openings,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    openings: JobOpening[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = openings.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Job openings</h2>
                <StatusPill>
                    {openings.length} {openings.length === 1 ? 'opening' : 'openings'}
                </StatusPill>
            </div>
            <DataTable columns={['Title', 'Department', 'Type', 'Closes', 'Status', '']} empty="No job openings yet.">
                {openings.map((item) => (
                    <tr key={item.id}>
                        <td>
                            <p className="font-medium wrap-anywhere">{item.title}</p>
                            <p className="text-xs text-andma-ink-soft">{item.location}</p>
                        </td>
                        <td className="whitespace-nowrap">{item.department}</td>
                        <td className="whitespace-nowrap">{employmentLabels[item.employment_type]}</td>
                        <td className="whitespace-nowrap text-andma-ink-soft">{item.closes_on || '—'}</td>
                        <td>
                            <StatusPill tone={item.published ? 'success' : 'neutral'}>
                                {item.published ? 'Published' : 'Draft'}
                            </StatusPill>
                        </td>
                        <td>
                            <TableActions>
                                {item.published ? (
                                    <Link
                                        href={`/careers/${item.slug}`}
                                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-brand hover:bg-[var(--brand-mint)]"
                                    >
                                        View
                                    </Link>
                                ) : null}
                                <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                <Form
                                    action={`/job-openings/${item.id}`}
                                    method="delete"
                                    onBefore={() => window.confirm(`Delete “${item.title}”?`)}
                                >
                                    {({ processing }) => (
                                        <button
                                            disabled={processing}
                                            className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-red-dark hover:bg-andma-red-soft"
                                        >
                                            Delete
                                        </button>
                                    )}
                                </Form>
                            </TableActions>
                        </td>
                    </tr>
                ))}
            </DataTable>

            <Modal open={composing} title="New job opening" onClose={closeComposer} wide>
                <JobForm titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal
                open={Boolean(editingItem)}
                title="Edit job opening"
                onClose={() => setEditing(undefined)}
                wide
            >
                {editingItem ? <JobForm item={editingItem} close={() => setEditing(undefined)} /> : null}
            </Modal>
        </>
    );
}

function JobForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: JobOpening;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    return (
        <Form
            action={item ? `/job-openings/${item.id}` : '/job-openings'}
            method={item ? 'put' : 'post'}
            className="portal-form"
            onSuccess={close}
            resetOnSuccess={!item}
        >
            {({ errors, processing, recentlySuccessful }) => (
                <>
                    <label>
                        Title
                        <input ref={titleRef} name="title" defaultValue={item?.title} maxLength={160} required />
                        {errors.title && <span role="alert">{errors.title}</span>}
                    </label>
                    <label>
                        URL slug
                        <input
                            name="slug"
                            defaultValue={item?.slug}
                            maxLength={160}
                            required
                            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                            placeholder="emergency-coordinator"
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Department
                        <input name="department" defaultValue={item?.department} maxLength={120} required />
                        {errors.department && <span role="alert">{errors.department}</span>}
                    </label>
                    <label>
                        Location
                        <input name="location" defaultValue={item?.location} maxLength={120} required />
                        {errors.location && <span role="alert">{errors.location}</span>}
                    </label>
                    <label>
                        Employment type
                        <select name="employment_type" defaultValue={item?.employment_type ?? 'full_time'}>
                            {Object.entries(employmentLabels).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.employment_type && <span role="alert">{errors.employment_type}</span>}
                    </label>
                    <label>
                        Description
                        <textarea
                            name="description"
                            defaultValue={item?.description}
                            rows={6}
                            maxLength={20000}
                            required
                        />
                        {errors.description && <span role="alert">{errors.description}</span>}
                    </label>
                    <label>
                        Requirements
                        <textarea
                            name="requirements"
                            defaultValue={item?.requirements ?? ''}
                            rows={4}
                            maxLength={20000}
                        />
                        {errors.requirements && <span role="alert">{errors.requirements}</span>}
                    </label>
                    <label>
                        Application email
                        <input
                            name="application_email"
                            type="email"
                            defaultValue={item?.application_email ?? ''}
                            maxLength={255}
                        />
                        {errors.application_email && <span role="alert">{errors.application_email}</span>}
                    </label>
                    <label>
                        Application URL
                        <input
                            name="application_url"
                            type="url"
                            defaultValue={item?.application_url ?? ''}
                            maxLength={500}
                            placeholder="https://"
                        />
                        {errors.application_url && <span role="alert">{errors.application_url}</span>}
                    </label>
                    <label>
                        Closes on
                        <input name="closes_on" type="date" defaultValue={item?.closes_on ?? ''} />
                        {errors.closes_on && <span role="alert">{errors.closes_on}</span>}
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" name="published" value="true" defaultChecked={item?.published} />
                        Publish on the public careers page
                    </label>
                    {errors.published && <p role="alert">{errors.published}</p>}
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save opening'}
                        </button>
                        {(close || cancel) && (
                            <button
                                type="button"
                                className="text-sm font-semibold hover:underline"
                                onClick={close ?? cancel}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                    {recentlySuccessful && <small role="status">Job opening saved.</small>}
                </>
            )}
        </Form>
    );
}

export function OpportunitiesPanel({
    opportunities,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    opportunities: Opportunity[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = opportunities.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Opportunity listings</h2>
                <StatusPill>
                    {opportunities.length} {opportunities.length === 1 ? 'listing' : 'listings'}
                </StatusPill>
            </div>
            <DataTable columns={['Title', 'Type', 'Reference', 'Closes', 'Status', '']} empty="No opportunities yet.">
                {opportunities.map((item) => (
                    <tr key={item.id}>
                        <td>
                            <p className="font-medium wrap-anywhere">{item.title}</p>
                            <p className="text-xs text-andma-ink-soft">{item.department || item.location || '—'}</p>
                        </td>
                        <td className="whitespace-nowrap">{opportunityKindLabels[item.kind]}</td>
                        <td className="whitespace-nowrap text-andma-ink-soft">{item.reference_code || '—'}</td>
                        <td className="whitespace-nowrap text-andma-ink-soft">{item.closes_on || '—'}</td>
                        <td>
                            <StatusPill tone={item.published ? 'success' : 'neutral'}>
                                {item.published ? 'Published' : 'Draft'}
                            </StatusPill>
                        </td>
                        <td>
                            <TableActions>
                                {item.published ? (
                                    <Link
                                        href={`/opportunities/${item.slug}`}
                                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-brand hover:bg-[var(--brand-mint)]"
                                    >
                                        View
                                    </Link>
                                ) : null}
                                <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                <Form
                                    action={`/opportunity-listings/${item.id}`}
                                    method="delete"
                                    onBefore={() => window.confirm(`Delete “${item.title}”?`)}
                                >
                                    {({ processing }) => (
                                        <button
                                            disabled={processing}
                                            className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-red-dark hover:bg-andma-red-soft"
                                        >
                                            Delete
                                        </button>
                                    )}
                                </Form>
                            </TableActions>
                        </td>
                    </tr>
                ))}
            </DataTable>

            <Modal open={composing} title="New opportunity" onClose={closeComposer} wide>
                <OpportunityForm titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal
                open={Boolean(editingItem)}
                title="Edit opportunity"
                onClose={() => setEditing(undefined)}
                wide
            >
                {editingItem ? (
                    <OpportunityForm item={editingItem} close={() => setEditing(undefined)} />
                ) : null}
            </Modal>
        </>
    );
}

function OpportunityForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: Opportunity;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    return (
        <Form
            action={item ? `/opportunity-listings/${item.id}` : '/opportunity-listings'}
            method={item ? 'put' : 'post'}
            className="portal-form"
            onSuccess={close}
            resetOnSuccess={!item}
        >
            {({ errors, processing, recentlySuccessful }) => (
                <>
                    <label>
                        Title
                        <input ref={titleRef} name="title" defaultValue={item?.title} maxLength={200} required />
                        {errors.title && <span role="alert">{errors.title}</span>}
                    </label>
                    <label>
                        URL slug
                        <input
                            name="slug"
                            defaultValue={item?.slug}
                            maxLength={160}
                            required
                            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                            placeholder="retaining-wall-tender"
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Type
                        <select name="kind" defaultValue={item?.kind ?? 'procurement'}>
                            {Object.entries(opportunityKindLabels).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.kind && <span role="alert">{errors.kind}</span>}
                    </label>
                    <label>
                        Department
                        <input
                            name="department"
                            defaultValue={item?.department ?? ''}
                            maxLength={160}
                            placeholder="Department of Procurement"
                        />
                        {errors.department && <span role="alert">{errors.department}</span>}
                    </label>
                    <label>
                        Location
                        <input name="location" defaultValue={item?.location ?? ''} maxLength={160} />
                        {errors.location && <span role="alert">{errors.location}</span>}
                    </label>
                    <label>
                        Reference code
                        <input
                            name="reference_code"
                            defaultValue={item?.reference_code ?? ''}
                            maxLength={80}
                            placeholder="ANDMA-PROC-2026-01"
                        />
                        {errors.reference_code && <span role="alert">{errors.reference_code}</span>}
                    </label>
                    <label>
                        Short summary
                        <textarea name="summary" defaultValue={item?.summary ?? ''} rows={2} maxLength={500} />
                        {errors.summary && <span role="alert">{errors.summary}</span>}
                    </label>
                    <label>
                        Full details
                        <textarea name="body" defaultValue={item?.body} rows={6} maxLength={20000} required />
                        {errors.body && <span role="alert">{errors.body}</span>}
                    </label>
                    <label>
                        Contact email
                        <input
                            name="contact_email"
                            type="email"
                            defaultValue={item?.contact_email ?? ''}
                            maxLength={255}
                        />
                        {errors.contact_email && <span role="alert">{errors.contact_email}</span>}
                    </label>
                    <label>
                        Document URL
                        <input
                            name="document_url"
                            type="url"
                            defaultValue={item?.document_url ?? ''}
                            maxLength={500}
                            placeholder="https://"
                        />
                        {errors.document_url && <span role="alert">{errors.document_url}</span>}
                    </label>
                    <label>
                        Closes on
                        <input name="closes_on" type="date" defaultValue={item?.closes_on ?? ''} />
                        {errors.closes_on && <span role="alert">{errors.closes_on}</span>}
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" name="published" value="true" defaultChecked={item?.published} />
                        Publish on the public opportunities page
                    </label>
                    {errors.published && <p role="alert">{errors.published}</p>}
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save opportunity'}
                        </button>
                        {(close || cancel) && (
                            <button
                                type="button"
                                className="text-sm font-semibold hover:underline"
                                onClick={close ?? cancel}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                    {recentlySuccessful && <small role="status">Opportunity saved.</small>}
                </>
            )}
        </Form>
    );
}
