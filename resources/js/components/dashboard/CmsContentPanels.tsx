import { Form, Link } from '@inertiajs/react';
import { type Ref } from 'react';
import { DataTable, Modal, StatusPill, TableActions, TextButton } from './ui';

type BlogPost = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    body: string;
    cover_image: string | null;
    author_name: string | null;
    category: string | null;
    published_on: string | null;
    published: boolean;
};

type SitePage = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    body: string;
    sort_order: number;
    published: boolean;
};

type GalleryPhoto = {
    id: number;
    image_url: string;
    caption: string | null;
    sort_order: number;
    published: boolean;
};

type GalleryAlbum = {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    cover_image: string | null;
    sort_order: number;
    published_on: string | null;
    published: boolean;
    photos?: GalleryPhoto[];
};

export function BlogsPanel({
    posts,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    posts: BlogPost[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = posts.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Blog posts</h2>
                <StatusPill>
                    {posts.length} {posts.length === 1 ? 'post' : 'posts'}
                </StatusPill>
            </div>
            <DataTable columns={['Title', 'Category', 'Author', 'Status', '']} empty="No blog posts yet.">
                {posts.map((item) => (
                    <tr key={item.id}>
                        <td className="max-w-[16rem] font-medium wrap-anywhere">{item.title}</td>
                        <td className="whitespace-nowrap text-andma-ink-soft">{item.category || '—'}</td>
                        <td className="whitespace-nowrap text-andma-ink-soft">{item.author_name || '—'}</td>
                        <td>
                            <StatusPill tone={item.published ? 'success' : 'neutral'}>
                                {item.published ? 'Published' : 'Draft'}
                            </StatusPill>
                        </td>
                        <td>
                            <TableActions>
                                {item.published ? (
                                    <Link
                                        href={`/blogs/${item.slug}`}
                                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-brand hover:bg-[var(--brand-mint)]"
                                    >
                                        View
                                    </Link>
                                ) : null}
                                <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                <Form
                                    action={`/blog-posts/${item.id}`}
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
            <Modal open={composing} title="New blog post" onClose={closeComposer} wide>
                <BlogForm titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal open={Boolean(editingItem)} title="Edit blog post" onClose={() => setEditing(undefined)} wide>
                {editingItem ? <BlogForm item={editingItem} close={() => setEditing(undefined)} /> : null}
            </Modal>
        </>
    );
}

function BlogForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: BlogPost;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    return (
        <Form
            action={item ? `/blog-posts/${item.id}` : '/blog-posts'}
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
                            placeholder="preparedness-starts-at-home"
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Category
                        <input
                            name="category"
                            defaultValue={item?.category ?? ''}
                            maxLength={80}
                            placeholder="preparedness"
                        />
                        {errors.category && <span role="alert">{errors.category}</span>}
                    </label>
                    <label>
                        Author
                        <input
                            name="author_name"
                            defaultValue={item?.author_name ?? ''}
                            maxLength={120}
                            placeholder="ANDMA Media"
                        />
                        {errors.author_name && <span role="alert">{errors.author_name}</span>}
                    </label>
                    <label>
                        Short summary
                        <textarea
                            name="summary"
                            defaultValue={item?.summary ?? ''}
                            rows={2}
                            maxLength={500}
                        />
                        {errors.summary && <span role="alert">{errors.summary}</span>}
                    </label>
                    <label>
                        Full body
                        <textarea name="body" defaultValue={item?.body} rows={8} maxLength={50000} required />
                        {errors.body && <span role="alert">{errors.body}</span>}
                    </label>
                    <label>
                        Cover image URL
                        <input
                            name="cover_image"
                            type="url"
                            defaultValue={item?.cover_image ?? ''}
                            maxLength={500}
                            placeholder="https://"
                        />
                        {errors.cover_image && <span role="alert">{errors.cover_image}</span>}
                    </label>
                    <label>
                        Published on
                        <input name="published_on" type="date" defaultValue={item?.published_on ?? ''} />
                        {errors.published_on && <span role="alert">{errors.published_on}</span>}
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" name="published" value="true" defaultChecked={item?.published} />
                        Publish on the public blogs page
                    </label>
                    {errors.published && <p role="alert">{errors.published}</p>}
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save blog post'}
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
                    {recentlySuccessful && <small role="status">Blog post saved.</small>}
                </>
            )}
        </Form>
    );
}

export function PagesPanel({
    pages,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    pages: SitePage[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = pages.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Site pages</h2>
                <StatusPill>
                    {pages.length} {pages.length === 1 ? 'page' : 'pages'}
                </StatusPill>
            </div>
            <DataTable columns={['Title', 'Slug', 'Order', 'Status', '']} empty="No pages yet.">
                {pages.map((item) => (
                    <tr key={item.id}>
                        <td className="max-w-[16rem] font-medium wrap-anywhere">{item.title}</td>
                        <td className="whitespace-nowrap text-andma-ink-soft">/{item.slug}</td>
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
                                        href={`/pages/${item.slug}`}
                                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-brand hover:bg-[var(--brand-mint)]"
                                    >
                                        View
                                    </Link>
                                ) : null}
                                <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                <Form
                                    action={`/site-pages/${item.id}`}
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
            <Modal open={composing} title="New page" onClose={closeComposer} wide>
                <PageForm titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal open={Boolean(editingItem)} title="Edit page" onClose={() => setEditing(undefined)} wide>
                {editingItem ? <PageForm item={editingItem} close={() => setEditing(undefined)} /> : null}
            </Modal>
        </>
    );
}

function PageForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: SitePage;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    return (
        <Form
            action={item ? `/site-pages/${item.id}` : '/site-pages'}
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
                            placeholder="mandate"
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Sort order
                        <input
                            name="sort_order"
                            type="number"
                            defaultValue={item?.sort_order ?? 0}
                            min={0}
                        />
                        {errors.sort_order && <span role="alert">{errors.sort_order}</span>}
                    </label>
                    <label>
                        Short summary
                        <textarea
                            name="summary"
                            defaultValue={item?.summary ?? ''}
                            rows={2}
                            maxLength={500}
                        />
                        {errors.summary && <span role="alert">{errors.summary}</span>}
                    </label>
                    <label>
                        Full body
                        <textarea name="body" defaultValue={item?.body} rows={8} maxLength={50000} required />
                        {errors.body && <span role="alert">{errors.body}</span>}
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" name="published" value="true" defaultChecked={item?.published} />
                        Publish on the public pages list
                    </label>
                    {errors.published && <p role="alert">{errors.published}</p>}
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save page'}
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
                    {recentlySuccessful && <small role="status">Page saved.</small>}
                </>
            )}
        </Form>
    );
}

export function GalleryAlbumsPanel({
    albums,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    albums: GalleryAlbum[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = albums.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Gallery albums</h2>
                <StatusPill>
                    {albums.length} {albums.length === 1 ? 'album' : 'albums'}
                </StatusPill>
            </div>
            <DataTable columns={['Title', 'Photos', 'Order', 'Status', '']} empty="No gallery albums yet.">
                {albums.map((item) => (
                    <tr key={item.id}>
                        <td className="max-w-[16rem] font-medium wrap-anywhere">{item.title}</td>
                        <td className="tabular-nums">{item.photos?.length ?? 0}</td>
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
                                        href={`/gallery/${item.slug}`}
                                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-brand hover:bg-[var(--brand-mint)]"
                                    >
                                        View
                                    </Link>
                                ) : null}
                                <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                <Form
                                    action={`/gallery-albums/${item.id}`}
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
            <Modal open={composing} title="New gallery album" onClose={closeComposer} wide>
                <GalleryAlbumForm titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal open={Boolean(editingItem)} title="Edit gallery album" onClose={() => setEditing(undefined)} wide>
                {editingItem ? (
                    <div className="grid gap-6">
                        <GalleryAlbumForm item={editingItem} close={() => setEditing(undefined)} />
                        <div className="border-t border-[#eef1f6] pt-5">
                            <h3 className="mb-3 text-sm font-semibold">Photos</h3>
                            {editingItem.photos && editingItem.photos.length > 0 ? (
                                <ul className="mb-4 divide-y divide-[#eef1f6] rounded-xl border border-[#eef1f6]">
                                    {editingItem.photos.map((photo) => (
                                        <li
                                            key={photo.id}
                                            className="flex items-center justify-between gap-3 px-3 py-2.5 text-xs"
                                        >
                                            <span className="truncate">{photo.caption || photo.image_url}</span>
                                            <Form
                                                action={`/gallery-photos/${photo.id}`}
                                                method="delete"
                                                onBefore={() => window.confirm('Delete this photo?')}
                                            >
                                                {({ processing }) => (
                                                    <button
                                                        disabled={processing}
                                                        className="font-semibold text-andma-red-dark hover:underline"
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </Form>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mb-4 text-sm text-andma-ink-soft">No photos yet.</p>
                            )}
                            <Form
                                action={`/gallery-albums/${editingItem.id}/photos`}
                                method="post"
                                className="portal-form"
                                resetOnSuccess
                            >
                                {({ errors, processing, recentlySuccessful }) => (
                                    <>
                                        <label>
                                            Add photo URL
                                            <input
                                                name="image_url"
                                                defaultValue="/images/gallery/"
                                                maxLength={500}
                                                required
                                            />
                                            {errors.image_url && <span role="alert">{errors.image_url}</span>}
                                        </label>
                                        <label>
                                            Caption
                                            <input name="caption" maxLength={240} />
                                            {errors.caption && <span role="alert">{errors.caption}</span>}
                                        </label>
                                        <input type="hidden" name="published" value="true" />
                                        <button className="portal-button" disabled={processing}>
                                            Add photo
                                        </button>
                                        {recentlySuccessful && <small role="status">Photo added.</small>}
                                    </>
                                )}
                            </Form>
                        </div>
                    </div>
                ) : null}
            </Modal>
        </>
    );
}

function GalleryAlbumForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: GalleryAlbum;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    return (
        <Form
            action={item ? `/gallery-albums/${item.id}` : '/gallery-albums'}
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
                            placeholder="field-operations"
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Sort order
                        <input
                            name="sort_order"
                            type="number"
                            defaultValue={item?.sort_order ?? 0}
                            min={0}
                        />
                        {errors.sort_order && <span role="alert">{errors.sort_order}</span>}
                    </label>
                    <label>
                        Short summary
                        <textarea
                            name="summary"
                            defaultValue={item?.summary ?? ''}
                            rows={2}
                            maxLength={500}
                        />
                        {errors.summary && <span role="alert">{errors.summary}</span>}
                    </label>
                    <label>
                        Cover image path
                        <input
                            name="cover_image"
                            defaultValue={item?.cover_image ?? ''}
                            maxLength={500}
                            placeholder="/images/gallery/photo-field-1.jpg"
                        />
                        {errors.cover_image && <span role="alert">{errors.cover_image}</span>}
                    </label>
                    <label>
                        Published on
                        <input name="published_on" type="date" defaultValue={item?.published_on ?? ''} />
                        {errors.published_on && <span role="alert">{errors.published_on}</span>}
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" name="published" value="true" defaultChecked={item?.published} />
                        Publish on the public gallery
                    </label>
                    {errors.published && <p role="alert">{errors.published}</p>}
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save album'}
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
                    {recentlySuccessful && <small role="status">Album saved.</small>}
                </>
            )}
        </Form>
    );
}

type DisasterPublication = {
    id: number;
    slug: string;
    title_en: string;
    document_url: string | null;
    sort_order: number;
    published: boolean;
};

type DisasterType = {
    id: number;
    slug: string;
    code: string;
    title_en: string;
    title_dr: string;
    title_ps: string;
    summary_en: string | null;
    summary_dr: string | null;
    summary_ps: string | null;
    body_en: string | null;
    body_dr: string | null;
    body_ps: string | null;
    before_en: string | null;
    before_dr: string | null;
    before_ps: string | null;
    during_en: string | null;
    during_dr: string | null;
    during_ps: string | null;
    after_en: string | null;
    after_dr: string | null;
    after_ps: string | null;
    cover_image: string | null;
    icon: string | null;
    sort_order: number;
    published: boolean;
    publications?: DisasterPublication[];
};

export function HazardsPanel({
    hazards,
    composing,
    editing,
    setEditing,
    titleRef,
    closeComposer,
}: {
    hazards: DisasterType[];
    composing: boolean;
    editing?: number;
    setEditing: (id: number | undefined) => void;
    titleRef: Ref<HTMLInputElement>;
    closeComposer: () => void;
}) {
    const editingItem = hazards.find((item) => item.id === editing);

    return (
        <>
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold tracking-[-0.02em]">Disaster types</h2>
                <StatusPill>
                    {hazards.length} {hazards.length === 1 ? 'type' : 'types'}
                </StatusPill>
            </div>
            <DataTable columns={['Title', 'Code', 'Publications', 'Status', '']} empty="No disaster types yet.">
                {hazards.map((item) => (
                    <tr key={item.id}>
                        <td className="max-w-[16rem] font-medium wrap-anywhere">{item.title_en}</td>
                        <td className="whitespace-nowrap text-andma-ink-soft">{item.code}</td>
                        <td className="tabular-nums">{item.publications?.length ?? 0}</td>
                        <td>
                            <StatusPill tone={item.published ? 'success' : 'neutral'}>
                                {item.published ? 'Published' : 'Draft'}
                            </StatusPill>
                        </td>
                        <td>
                            <TableActions>
                                {item.published ? (
                                    <Link
                                        href={`/hazards/${item.slug}`}
                                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-andma-brand hover:bg-[var(--brand-mint)]"
                                    >
                                        View
                                    </Link>
                                ) : null}
                                <TextButton onClick={() => setEditing(item.id)}>Edit</TextButton>
                                <Form
                                    action={`/disaster-types/${item.id}`}
                                    method="delete"
                                    onBefore={() => window.confirm(`Delete “${item.title_en}”?`)}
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
            <Modal open={composing} title="New disaster type" onClose={closeComposer} wide>
                <HazardForm titleRef={titleRef} cancel={closeComposer} />
            </Modal>
            <Modal open={Boolean(editingItem)} title="Edit disaster type" onClose={() => setEditing(undefined)} wide>
                {editingItem ? (
                    <div className="grid gap-6">
                        <HazardForm item={editingItem} close={() => setEditing(undefined)} />
                        <div className="border-t border-[#eef1f6] pt-5">
                            <h3 className="mb-3 text-sm font-semibold">Publications</h3>
                            {editingItem.publications && editingItem.publications.length > 0 ? (
                                <ul className="mb-4 divide-y divide-[#eef1f6] rounded-xl border border-[#eef1f6]">
                                    {editingItem.publications.map((publication) => (
                                        <li
                                            key={publication.id}
                                            className="flex items-center justify-between gap-3 px-3 py-2.5 text-xs"
                                        >
                                            <span className="truncate">{publication.title_en}</span>
                                            <Form
                                                action={`/disaster-publications/${publication.id}`}
                                                method="delete"
                                                onBefore={() => window.confirm('Delete this publication?')}
                                            >
                                                {({ processing }) => (
                                                    <button
                                                        disabled={processing}
                                                        className="font-semibold text-andma-red-dark hover:underline"
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </Form>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mb-4 text-sm text-andma-ink-soft">No publications yet.</p>
                            )}
                            <Form
                                action={`/disaster-types/${editingItem.id}/publications`}
                                method="post"
                                className="portal-form"
                                resetOnSuccess
                            >
                                {({ errors, processing, recentlySuccessful }) => (
                                    <>
                                        <label>
                                            Publication title (EN)
                                            <input name="title_en" required maxLength={200} />
                                            {errors.title_en && <span role="alert">{errors.title_en}</span>}
                                        </label>
                                        <label>
                                            Title (DR)
                                            <input name="title_dr" required maxLength={200} />
                                        </label>
                                        <label>
                                            Title (PS)
                                            <input name="title_ps" required maxLength={200} />
                                        </label>
                                        <label>
                                            Slug
                                            <input
                                                name="slug"
                                                required
                                                maxLength={160}
                                                pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                                                placeholder={`${editingItem.slug}-guide`}
                                            />
                                            {errors.slug && <span role="alert">{errors.slug}</span>}
                                        </label>
                                        <label>
                                            Document URL
                                            <input name="document_url" maxLength={500} />
                                        </label>
                                        <input type="hidden" name="published" value="true" />
                                        <button className="portal-button" disabled={processing}>
                                            Add publication
                                        </button>
                                        {recentlySuccessful && <small role="status">Publication added.</small>}
                                    </>
                                )}
                            </Form>
                        </div>
                    </div>
                ) : null}
            </Modal>
        </>
    );
}

function HazardForm({
    item,
    close,
    titleRef,
    cancel,
}: {
    item?: DisasterType;
    close?: () => void;
    titleRef?: Ref<HTMLInputElement>;
    cancel?: () => void;
}) {
    return (
        <Form
            action={item ? `/disaster-types/${item.id}` : '/disaster-types'}
            method={item ? 'put' : 'post'}
            className="portal-form"
            onSuccess={close}
            resetOnSuccess={!item}
        >
            {({ errors, processing, recentlySuccessful }) => (
                <>
                    <label>
                        Title (EN)
                        <input
                            ref={titleRef}
                            name="title_en"
                            defaultValue={item?.title_en}
                            maxLength={200}
                            required
                        />
                        {errors.title_en && <span role="alert">{errors.title_en}</span>}
                    </label>
                    <label>
                        Title (DR)
                        <input name="title_dr" defaultValue={item?.title_dr} maxLength={200} required />
                    </label>
                    <label>
                        Title (PS)
                        <input name="title_ps" defaultValue={item?.title_ps} maxLength={200} required />
                    </label>
                    <label>
                        Slug
                        <input
                            name="slug"
                            defaultValue={item?.slug}
                            maxLength={160}
                            required
                            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                            placeholder="flood"
                        />
                        {errors.slug && <span role="alert">{errors.slug}</span>}
                    </label>
                    <label>
                        Code
                        <input
                            name="code"
                            defaultValue={item?.code}
                            maxLength={16}
                            required
                            placeholder="FL"
                        />
                        {errors.code && <span role="alert">{errors.code}</span>}
                    </label>
                    <label>
                        Sort order
                        <input
                            name="sort_order"
                            type="number"
                            defaultValue={item?.sort_order ?? 0}
                            min={0}
                        />
                    </label>
                    <label>
                        Summary (EN)
                        <textarea name="summary_en" defaultValue={item?.summary_en ?? ''} rows={2} />
                    </label>
                    <label>
                        Summary (DR)
                        <textarea name="summary_dr" defaultValue={item?.summary_dr ?? ''} rows={2} />
                    </label>
                    <label>
                        Summary (PS)
                        <textarea name="summary_ps" defaultValue={item?.summary_ps ?? ''} rows={2} />
                    </label>
                    <label>
                        Body (EN)
                        <textarea name="body_en" defaultValue={item?.body_en ?? ''} rows={4} />
                    </label>
                    <label>
                        Body (DR)
                        <textarea name="body_dr" defaultValue={item?.body_dr ?? ''} rows={4} />
                    </label>
                    <label>
                        Body (PS)
                        <textarea name="body_ps" defaultValue={item?.body_ps ?? ''} rows={4} />
                    </label>
                    <label>
                        Before (EN)
                        <textarea name="before_en" defaultValue={item?.before_en ?? ''} rows={3} />
                    </label>
                    <label>
                        During (EN)
                        <textarea name="during_en" defaultValue={item?.during_en ?? ''} rows={3} />
                    </label>
                    <label>
                        After (EN)
                        <textarea name="after_en" defaultValue={item?.after_en ?? ''} rows={3} />
                    </label>
                    <label>
                        Cover image path
                        <input
                            name="cover_image"
                            defaultValue={item?.cover_image ?? ''}
                            maxLength={500}
                            placeholder="/images/gallery/photo-field-1.jpg"
                        />
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" name="published" value="true" defaultChecked={item?.published} />
                        Publish on the public hazards pages
                    </label>
                    <div className="flex items-center gap-4">
                        <button className="portal-button" disabled={processing}>
                            {item ? 'Save changes' : 'Save disaster type'}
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
                    {recentlySuccessful && <small role="status">Disaster type saved.</small>}
                </>
            )}
        </Form>
    );
}
