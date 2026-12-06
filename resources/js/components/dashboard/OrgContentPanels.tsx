import { Form, Link } from '@inertiajs/react';
import { type Ref, useState } from 'react';

import WarningMap from '../WarningMap';
import { DataTable, Modal, StatusPill, TableActions, TextButton } from './ui';

type Partner = {
    id: number;
    slug: string;
    name_en: string;
    name_dr: string;
    name_ps: string;
    logo_url: string;
    website_url: string | null;
    focus_en: string | null;
    focus_dr: string | null;
    focus_ps: string | null;
    summary_en: string | null;
    summary_dr: string | null;
    summary_ps: string | null;
    body_en: string | null;
    body_dr: string | null;
    body_ps: string | null;
    sort_order: number;
    published: boolean;
};

type DirectorateKind = 'central' | 'provincial';
type Directorate = {
    id: number;
    kind: DirectorateKind;
    slug: string;
    name_en: string;
    name_dr: string;
    name_ps: string;
    summary_en: string | null;
    summary_dr: string | null;
    summary_ps: string | null;
    body_en: string | null;
    body_dr: string | null;
    body_ps: string | null;
    phone: string | null;
    email: string | null;
    sort_order: number;
    published: boolean;
};

type LeadershipMember = {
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
    published: boolean;
};

export function PartnersPanel({
    partners,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    partners: Partner[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = partners.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Partners</h2>
                <StatusPill>
                    {partners.length} {partners.length === 1 ? 'partner' : 'partners'}
                </StatusPill>
            </div>
            <DataTable columns={['Name', 'Focus', 'Order', 'Status', '']} empty="No partners yet.">
                {partners.map((item) => (
                    <tr key={item.id}>
                        <td className="max-w-[16rem] font-medium wrap-anywhere">{item.name_en}</td>
                        <td className="max-w-[12rem] text-andma-ink-soft wrap-anywhere">{item.focus_en || '—'}</td>
                        <td className="tabular-nums">{item.sort_order}</td>
                        <td>
                            <StatusPill tone={item.published ? 'success' : 'neutral'}>
                                {item.published ? 'Published' : 'Draft'}
                            </StatusPill>
                        </td>
                        <td>
                            <TableActions>
                                {item.published ? (
                                    <Link
                                        href={`/partners/${item.slug}`}
                                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-brand hover:bg-[var(--brand-mint)]"
                                    >
                                        View
                                    </Link>
                                ) : null}
                                <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                <Form
                                    action={`/partner-listings/${item.id}`}
                                    method="delete"
                                    onBefore={() => window.confirm(`Delete “${item.name_en}”?`)}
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
            <Modal open={composing} title="New partner" onClose={closeComposer} wide>
                <PartnerForm titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal open={Boolean(editingItem)} title="Edit partner" onClose={() => setEditing(undefined)} wide>
                {editingItem ? <PartnerForm item={editingItem} close={() => setEditing(undefined)} /> : null}
            </Modal>
        </>
    );
}

function PartnerForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: Partner;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    return (
        <Form
            action={item ? `/partner-listings/${item.id}` : '/partner-listings'}
            method={item ? 'put' : 'post'}
            className="portal-form"
            onSuccess={close}
            resetOnSuccess={!item}
        >
            {({ errors, processing, recentlySuccessful }) => (
                <>
                    <label>
                        Name (English)
                        <input ref={titleRef} name="name_en" defaultValue={item?.name_en} maxLength={160} required />
                        {errors.name_en && <span role="alert">{errors.name_en}</span>}
                    </label>
                    <label>
                        Name (Dari)
                        <input name="name_dr" defaultValue={item?.name_dr} maxLength={160} required />
                        {errors.name_dr && <span role="alert">{errors.name_dr}</span>}
                    </label>
                    <label>
                        Name (Pashto)
                        <input name="name_ps" defaultValue={item?.name_ps} maxLength={160} required />
                        {errors.name_ps && <span role="alert">{errors.name_ps}</span>}
                    </label>
                    <label>
                        URL slug
                        <input
                            name="slug"
                            defaultValue={item?.slug}
                            maxLength={160}
                            required
                            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Logo URL or path
                        <input name="logo_url" defaultValue={item?.logo_url} maxLength={500} required />
                        {errors.logo_url && <span role="alert">{errors.logo_url}</span>}
                    </label>
                    <label>
                        Website
                        <input name="website_url" defaultValue={item?.website_url ?? ''} maxLength={500} />
                        {errors.website_url && <span role="alert">{errors.website_url}</span>}
                    </label>
                    <label>
                        Focus (English)
                        <input name="focus_en" defaultValue={item?.focus_en ?? ''} maxLength={160} />
                    </label>
                    <label>
                        Focus (Dari)
                        <input name="focus_dr" defaultValue={item?.focus_dr ?? ''} maxLength={160} />
                    </label>
                    <label>
                        Focus (Pashto)
                        <input name="focus_ps" defaultValue={item?.focus_ps ?? ''} maxLength={160} />
                    </label>
                    <label>
                        Summary (English)
                        <textarea name="summary_en" defaultValue={item?.summary_en ?? ''} rows={2} maxLength={500} />
                    </label>
                    <label>
                        Summary (Dari)
                        <textarea name="summary_dr" defaultValue={item?.summary_dr ?? ''} rows={2} maxLength={500} />
                    </label>
                    <label>
                        Summary (Pashto)
                        <textarea name="summary_ps" defaultValue={item?.summary_ps ?? ''} rows={2} maxLength={500} />
                    </label>
                    <label>
                        Body (English)
                        <textarea name="body_en" defaultValue={item?.body_en ?? ''} rows={4} maxLength={10000} />
                    </label>
                    <label>
                        Body (Dari)
                        <textarea name="body_dr" defaultValue={item?.body_dr ?? ''} rows={4} maxLength={10000} />
                    </label>
                    <label>
                        Body (Pashto)
                        <textarea name="body_ps" defaultValue={item?.body_ps ?? ''} rows={4} maxLength={10000} />
                    </label>
                    <label>
                        Sort order
                        <input name="sort_order" type="number" defaultValue={item?.sort_order ?? 0} min={0} />
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" name="published" value="true" defaultChecked={item?.published} />
                        Publish on the public partners page
                    </label>
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save partner'}
                        </button>
                        {(close || cancel) && (
                            <button type="button" className="text-sm font-semibold hover:underline" onClick={close ?? cancel}>
                                Cancel
                            </button>
                        )}
                    </div>
                    {recentlySuccessful && <small role="status">Partner saved.</small>}
                </>
            )}
        </Form>
    );
}

export function DirectoratesPanel({
    directorates,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    directorates: Directorate[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = directorates.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Directorates</h2>
                <StatusPill>
                    {directorates.length} {directorates.length === 1 ? 'unit' : 'units'}
                </StatusPill>
            </div>
            <DataTable columns={['Name', 'Type', 'Contact', 'Status', '']} empty="No directorates yet.">
                {directorates.map((item) => (
                    <tr key={item.id}>
                        <td className="max-w-[16rem] font-medium wrap-anywhere">{item.name_en}</td>
                        <td className="capitalize whitespace-nowrap">{item.kind}</td>
                        <td className="text-andma-ink-soft">
                            {item.email || item.phone || '—'}
                        </td>
                        <td>
                            <StatusPill tone={item.published ? 'success' : 'neutral'}>
                                {item.published ? 'Published' : 'Draft'}
                            </StatusPill>
                        </td>
                        <td>
                            <TableActions>
                                {item.published ? (
                                    <Link
                                        href={`/directorates/${item.slug}`}
                                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-brand hover:bg-[var(--brand-mint)]"
                                    >
                                        View
                                    </Link>
                                ) : null}
                                <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                <Form
                                    action={`/directorate-listings/${item.id}`}
                                    method="delete"
                                    onBefore={() => window.confirm(`Delete “${item.name_en}”?`)}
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
            <Modal open={composing} title="New directorate" onClose={closeComposer} wide>
                <DirectorateForm titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal open={Boolean(editingItem)} title="Edit directorate" onClose={() => setEditing(undefined)} wide>
                {editingItem ? (
                    <DirectorateForm item={editingItem} close={() => setEditing(undefined)} />
                ) : null}
            </Modal>
        </>
    );
}

function DirectorateForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: Directorate;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    return (
        <Form
            action={item ? `/directorate-listings/${item.id}` : '/directorate-listings'}
            method={item ? 'put' : 'post'}
            className="portal-form"
            onSuccess={close}
            resetOnSuccess={!item}
        >
            {({ errors, processing, recentlySuccessful }) => (
                <>
                    <label>
                        Name (English)
                        <input ref={titleRef} name="name_en" defaultValue={item?.name_en} maxLength={160} required />
                        {errors.name_en && <span role="alert">{errors.name_en}</span>}
                    </label>
                    <label>
                        Name (Dari)
                        <input name="name_dr" defaultValue={item?.name_dr} maxLength={160} required />
                    </label>
                    <label>
                        Name (Pashto)
                        <input name="name_ps" defaultValue={item?.name_ps} maxLength={160} required />
                    </label>
                    <label>
                        URL slug
                        <input
                            name="slug"
                            defaultValue={item?.slug}
                            maxLength={160}
                            required
                            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Type
                        <select name="kind" defaultValue={item?.kind ?? 'central'}>
                            <option value="central">Central</option>
                            <option value="provincial">Provincial</option>
                        </select>
                    </label>
                    <label>
                        Summary (English)
                        <textarea name="summary_en" defaultValue={item?.summary_en ?? ''} rows={2} maxLength={500} />
                    </label>
                    <label>
                        Summary (Dari)
                        <textarea name="summary_dr" defaultValue={item?.summary_dr ?? ''} rows={2} maxLength={500} />
                    </label>
                    <label>
                        Summary (Pashto)
                        <textarea name="summary_ps" defaultValue={item?.summary_ps ?? ''} rows={2} maxLength={500} />
                    </label>
                    <label>
                        Body (English)
                        <textarea name="body_en" defaultValue={item?.body_en ?? ''} rows={4} maxLength={20000} />
                    </label>
                    <label>
                        Body (Dari)
                        <textarea name="body_dr" defaultValue={item?.body_dr ?? ''} rows={4} maxLength={20000} />
                    </label>
                    <label>
                        Body (Pashto)
                        <textarea name="body_ps" defaultValue={item?.body_ps ?? ''} rows={4} maxLength={20000} />
                    </label>
                    <label>
                        Phone
                        <input name="phone" defaultValue={item?.phone ?? ''} maxLength={80} />
                    </label>
                    <label>
                        Email
                        <input name="email" type="email" defaultValue={item?.email ?? ''} maxLength={255} />
                    </label>
                    <label>
                        Sort order
                        <input name="sort_order" type="number" defaultValue={item?.sort_order ?? 0} min={0} />
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" name="published" value="true" defaultChecked={item?.published} />
                        Publish on the public directorates page
                    </label>
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save directorate'}
                        </button>
                        {(close || cancel) && (
                            <button type="button" className="text-sm font-semibold hover:underline" onClick={close ?? cancel}>
                                Cancel
                            </button>
                        )}
                    </div>
                    {recentlySuccessful && <small role="status">Directorate saved.</small>}
                </>
            )}
        </Form>
    );
}

export function LeadershipPanel({
    members,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    members: LeadershipMember[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = members.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Leadership</h2>
                <StatusPill>
                    {members.length} {members.length === 1 ? 'member' : 'members'}
                </StatusPill>
            </div>
            <DataTable columns={['Name', 'Title', 'Reports to', 'Status', '']} empty="No leadership members yet.">
                {members.map((item) => {
                    const parent = members.find((member) => member.id === item.parent_id);
                    return (
                        <tr key={item.id}>
                            <td className="max-w-[14rem] font-medium wrap-anywhere">{item.name_en}</td>
                            <td className="max-w-[14rem] text-andma-ink-soft wrap-anywhere">{item.title_en}</td>
                            <td className="whitespace-nowrap text-andma-ink-soft">{parent?.name_en || 'Top level'}</td>
                            <td>
                                <StatusPill tone={item.published ? 'success' : 'neutral'}>
                                    {item.published ? 'Published' : 'Draft'}
                                </StatusPill>
                            </td>
                            <td>
                                <TableActions>
                                    <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                    <Form
                                        action={`/leadership-members/${item.id}`}
                                        method="delete"
                                        onBefore={() => window.confirm(`Delete “${item.name_en}”?`)}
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
                    );
                })}
            </DataTable>
            <Modal open={composing} title="New leadership member" onClose={closeComposer} wide>
                <LeadershipForm members={members} titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal open={Boolean(editingItem)} title="Edit leadership member" onClose={() => setEditing(undefined)} wide>
                {editingItem ? (
                    <LeadershipForm
                        item={editingItem}
                        members={members}
                        close={() => setEditing(undefined)}
                    />
                ) : null}
            </Modal>
        </>
    );
}

function LeadershipForm({
    item,
    members,
    close,
    titleRef,
    cancel,
}: {
    item?: LeadershipMember;
    members: LeadershipMember[];
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    const parents = members.filter((member) => member.id !== item?.id);

    return (
        <Form
            action={item ? `/leadership-members/${item.id}` : '/leadership-members'}
            method={item ? 'put' : 'post'}
            className="portal-form"
            onSuccess={close}
            resetOnSuccess={!item}
        >
            {({ errors, processing, recentlySuccessful }) => (
                <>
                    <label>
                        Name (English)
                        <input ref={titleRef} name="name_en" defaultValue={item?.name_en} maxLength={160} required />
                        {errors.name_en && <span role="alert">{errors.name_en}</span>}
                    </label>
                    <label>
                        Name (Dari)
                        <input name="name_dr" defaultValue={item?.name_dr} maxLength={160} required />
                    </label>
                    <label>
                        Name (Pashto)
                        <input name="name_ps" defaultValue={item?.name_ps} maxLength={160} required />
                    </label>
                    <label>
                        Title (English)
                        <input name="title_en" defaultValue={item?.title_en} maxLength={200} required />
                    </label>
                    <label>
                        Title (Dari)
                        <input name="title_dr" defaultValue={item?.title_dr} maxLength={200} required />
                    </label>
                    <label>
                        Title (Pashto)
                        <input name="title_ps" defaultValue={item?.title_ps} maxLength={200} required />
                    </label>
                    <label>
                        URL slug
                        <input
                            name="slug"
                            defaultValue={item?.slug}
                            maxLength={160}
                            required
                            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Reports to
                        <select name="parent_id" defaultValue={item?.parent_id ?? ''}>
                            <option value="">Top level</option>
                            {parents.map((member) => (
                                <option key={member.id} value={member.id}>
                                    {member.name_en}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Photo URL
                        <input name="photo_url" defaultValue={item?.photo_url ?? ''} maxLength={500} />
                    </label>
                    <label>
                        Bio (English)
                        <textarea name="bio_en" defaultValue={item?.bio_en ?? ''} rows={3} maxLength={5000} />
                    </label>
                    <label>
                        Bio (Dari)
                        <textarea name="bio_dr" defaultValue={item?.bio_dr ?? ''} rows={3} maxLength={5000} />
                    </label>
                    <label>
                        Bio (Pashto)
                        <textarea name="bio_ps" defaultValue={item?.bio_ps ?? ''} rows={3} maxLength={5000} />
                    </label>
                    <label>
                        Sort order
                        <input name="sort_order" type="number" defaultValue={item?.sort_order ?? 0} min={0} />
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" name="published" value="true" defaultChecked={item?.published} />
                        Publish on the About page
                    </label>
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save member'}
                        </button>
                        {(close || cancel) && (
                            <button type="button" className="text-sm font-semibold hover:underline" onClick={close ?? cancel}>
                                Cancel
                            </button>
                        )}
                    </div>
                    {recentlySuccessful && <small role="status">Leadership member saved.</small>}
                </>
            )}
        </Form>
    );
}


type WarningType = 'flood' | 'earthquake' | 'storm' | 'landslide' | 'drought' | 'mine' | 'other';
type WarningSeverity = 'advisory' | 'watch' | 'warning' | 'emergency';
type WarningStatus = 'draft' | 'active' | 'expired' | 'cancelled';
type Warning = {
    id: number;
    slug: string;
    title: string;
    warning_type: WarningType;
    severity: WarningSeverity;
    status: WarningStatus;
    starts_on: string | null;
    ends_on: string | null;
    details: string;
    location: string;
    latitude: number;
    longitude: number;
};

const warningTypeLabels: Record<WarningType, string> = {
    flood: 'Flood',
    earthquake: 'Earthquake',
    storm: 'Storm',
    landslide: 'Landslide',
    drought: 'Drought',
    mine: 'Mine',
    other: 'Other',
};

const warningSeverityLabels: Record<WarningSeverity, string> = {
    advisory: 'Advisory',
    watch: 'Watch',
    warning: 'Warning',
    emergency: 'Emergency',
};

const warningStatusLabels: Record<WarningStatus, string> = {
    draft: 'Draft',
    active: 'Active',
    expired: 'Expired',
    cancelled: 'Cancelled',
};

export function WarningsPanel({
    warnings,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    warnings: Warning[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = warnings.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Early warnings</h2>
                <StatusPill>
                    {warnings.length} {warnings.length === 1 ? 'warning' : 'warnings'}
                </StatusPill>
            </div>
            <DataTable
                columns={['Title', 'Type', 'Severity', 'Location', 'Status', '']}
                empty="No warnings yet."
            >
                {warnings.map((item) => (
                    <tr key={item.id}>
                        <td className="max-w-[14rem] font-medium wrap-anywhere">{item.title}</td>
                        <td className="whitespace-nowrap">{warningTypeLabels[item.warning_type]}</td>
                        <td>
                            <StatusPill
                                tone={
                                    item.severity === 'emergency'
                                        ? 'danger'
                                        : item.severity === 'warning'
                                          ? 'warn'
                                          : 'neutral'
                                }
                            >
                                {warningSeverityLabels[item.severity]}
                            </StatusPill>
                        </td>
                        <td className="max-w-[10rem] text-andma-ink-soft wrap-anywhere">{item.location}</td>
                        <td>
                            <StatusPill tone={item.status === 'active' ? 'danger' : 'neutral'}>
                                {warningStatusLabels[item.status]}
                            </StatusPill>
                        </td>
                        <td>
                            <TableActions>
                                {item.status !== 'draft' && item.status !== 'cancelled' ? (
                                    <Link
                                        href={`/warnings/${item.slug}`}
                                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-brand hover:bg-[var(--brand-mint)]"
                                    >
                                        View
                                    </Link>
                                ) : null}
                                <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                <Form
                                    action={`/warning-listings/${item.id}`}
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
            <Modal open={composing} title="New warning" onClose={closeComposer} wide>
                <WarningForm titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal open={Boolean(editingItem)} title="Edit warning" onClose={() => setEditing(undefined)} wide>
                {editingItem ? <WarningForm item={editingItem} close={() => setEditing(undefined)} /> : null}
            </Modal>
        </>
    );
}

function WarningForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: Warning;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    const [latitude, setLatitude] = useState(item?.latitude ?? 34.5553);
    const [longitude, setLongitude] = useState(item?.longitude ?? 69.2075);

    return (
        <Form
            action={item ? `/warning-listings/${item.id}` : '/warning-listings'}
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
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Type
                        <select name="warning_type" defaultValue={item?.warning_type ?? 'flood'}>
                            {Object.entries(warningTypeLabels).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Severity
                        <select name="severity" defaultValue={item?.severity ?? 'warning'}>
                            {Object.entries(warningSeverityLabels).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Status
                        <select name="status" defaultValue={item?.status ?? 'draft'}>
                            {Object.entries(warningStatusLabels).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Location
                        <input name="location" defaultValue={item?.location} maxLength={200} required />
                        {errors.location && <span role="alert">{errors.location}</span>}
                    </label>
                    <div className="space-y-2">
                        <p className="text-sm font-semibold text-andma-ink">Map location</p>
                        <p className="text-xs text-andma-ink-soft">
                            Click the map to place this warning, or type coordinates below.
                        </p>
                        <WarningMap
                            pickable
                            latitude={latitude}
                            longitude={longitude}
                            onPick={(lat, lng) => {
                                setLatitude(Number(lat.toFixed(6)));
                                setLongitude(Number(lng.toFixed(6)));
                            }}
                            heightClassName="h-56"
                            ariaLabel="Pick warning location on the map"
                        />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <label>
                            Latitude
                            <input
                                name="latitude"
                                type="number"
                                step="any"
                                value={latitude}
                                onChange={(event) => setLatitude(Number(event.target.value))}
                                required
                            />
                            {errors.latitude && <span role="alert">{errors.latitude}</span>}
                        </label>
                        <label>
                            Longitude
                            <input
                                name="longitude"
                                type="number"
                                step="any"
                                value={longitude}
                                onChange={(event) => setLongitude(Number(event.target.value))}
                                required
                            />
                            {errors.longitude && <span role="alert">{errors.longitude}</span>}
                        </label>
                    </div>
                    <label>
                        Starts on
                        <input name="starts_on" type="date" defaultValue={item?.starts_on ?? ''} />
                    </label>
                    <label>
                        Ends on
                        <input name="ends_on" type="date" defaultValue={item?.ends_on ?? ''} />
                    </label>
                    <label>
                        Details
                        <textarea name="details" defaultValue={item?.details} rows={6} maxLength={50000} required />
                        {errors.details && <span role="alert">{errors.details}</span>}
                    </label>
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save warning'}
                        </button>
                        {(close || cancel) && (
                            <button type="button" className="text-sm font-semibold hover:underline" onClick={close ?? cancel}>
                                Cancel
                            </button>
                        )}
                    </div>
                    {recentlySuccessful && <small role="status">Warning saved.</small>}
                </>
            )}
        </Form>
    );
}
