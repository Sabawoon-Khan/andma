import CatalogBoard from '../components/CatalogBoard';
import type { CatalogMeta, NewsArticle } from '../components/news';
import type { UiCopy } from '../types/page';

export default function Announcements({
    ui,
    articles,
    meta,
}: {
    ui: UiCopy;
    articles: NewsArticle[];
    meta: CatalogMeta;
}) {
    return <CatalogBoard section="announcements" ui={ui} articles={articles} meta={meta} />;
}
