"""Refresh the static public content snapshot from the ANDMA directory."""

import concurrent.futures
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

from bs4 import BeautifulSoup, Comment, Tag

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / 'resources/js/components/andma-source-content.json'
SNAPSHOT = ROOT / 'resources/content/andma-pages.json'
PAGE_LINKS = ROOT / 'resources/js/components/andma-page-links.json'
OFFICIAL_HOST = 'andma.gov.af'
SOURCE_ALIASES = {
    'https://andma.gov.af/en/coordination-and-integration-mine-action-0':
        'https://andma.gov.af/en/coordination-and-integration-mine-action',
}
ALLOWED_TAGS = set('a abbr b blockquote br caption dd div dl dt em figcaption figure h2 h3 h4 h5 h6 hr i img li ol p s small span strong sub sup table tbody td th thead tr u ul'.split())
OMIT_TAGS = set('button form iframe input link meta noscript script select style svg textarea title'.split())


def page_id(url):
    path = [part for part in urlsplit(url).path.split('/') if part]
    slug = path[-1] if path else 'home'
    if not re.fullmatch(r'[a-zA-Z0-9-]+', slug):
        slug = 'page'
    suffix = hashlib.sha256(url.encode()).hexdigest()[:12]
    return f'{slug.lower()}-{suffix}'


def is_page(url):
    info = urlsplit(url)
    return info.hostname == OFFICIAL_HOST and not info.path.startswith('/sites/') and not info.path.endswith('.pdf')


def seed_entries():
    for locale, content in json.loads(INDEX.read_text()).items():
        for section in content['sections'].values():
            yield section['url'], section['title'], locale, []
            for item in section['items']:
                yield item['url'], item['title'], locale, item.get('images', [])
            for url in section['documents']:
                yield url, unquote(urlsplit(url).path.split('/')[-1]), locale, []
        for group in content['menu']:
            for item in group['links']:
                yield item['url'], item['title'], locale, item.get('images', [])
        for topic, url in content['work'].items():
            yield url, topic, locale, []


def fetch(url):
    try:
        response = subprocess.run(
            ['curl', '-fsSL', '--retry', '1', '--max-time', '12', url],
            capture_output=True, check=True, timeout=30,
        )
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired):
        return None
    soup = BeautifulSoup(response.stdout, 'html.parser')
    main = soup.find('main')
    if not main:
        return None
    heading = main.find('h1') or main.select_one('.section-header')
    if heading:
        content = heading
        while content.parent is not main:
            content = content.parent
        for sibling in main.find_all(recursive=False):
            if sibling is not content:
                sibling.decompose()
    if not heading:
        heading = soup.find('h1')
    title = heading.get_text(' ', strip=True) if heading else ''
    for node in main.select(
        '.breadcrumb, .sharethis-inline-share-buttons, .section-header, '
        '.visually-hidden, .sr-only, .pager, .view-filters'
    ):
        if node.name != 'h1':
            node.decompose()
    heading = main.find('h1')
    if heading:
        heading.decompose()
    return soup.html.get('lang'), title, main, {
        link['hreflang']: urljoin(url, link['href'])
        for link in soup.select('link[hreflang][href]')
    }


def safe_url(value, base):
    url = urljoin(base, value)
    info = urlsplit(url)
    if info.scheme == 'https' and info.hostname:
        return url
    if info.scheme in ('mailto', 'tel'):
        return url
    return None


def sanitize(main, base, local_links):
    for node in main.find_all(string=lambda value: isinstance(value, Comment)):
        node.extract()
    for node in list(main.find_all(True)):
        if not node.name:
            continue
        if node.name in OMIT_TAGS:
            node.decompose()
            continue
        if node.name not in ALLOWED_TAGS:
            node.unwrap()
            continue
        original = node.attrs
        node.attrs = {}
        for source_class, local_class in (
            ('card', 'andma-library-card'),
            ('card-title', 'andma-library-card-title'),
            ('card-header', 'andma-library-card-header'),
            ('card-footer', 'andma-library-card-footer'),
        ):
            if source_class in original.get('class', []):
                node['class'] = local_class
                break
        if node.name == 'a' and original.get('href'):
            href = safe_url(original['href'], base)
            if href:
                node['href'] = local_links.get(href, href)
        elif node.name == 'img':
            src = safe_url(original.get('src', ''), base) if original.get('src') else None
            if not src or urlsplit(src).scheme != 'https':
                node.decompose()
                continue
            node.attrs = {'src': src, 'alt': original.get('alt', ''), 'loading': 'lazy'}
        elif node.name in ('td', 'th'):
            for key in ('colspan', 'rowspan'):
                value = original.get(key, '')
                if value.isascii() and value.isdigit():
                    node[key] = value
    return main.decode_contents()


def main():
    entries = {}
    titles = {}
    seeds = list(seed_entries())
    previous = json.loads(SNAPSHOT.read_text()) if SNAPSHOT.exists() else {}
    directory = json.loads(INDEX.read_text())
    archives = {section['url'] for data in directory.values() for section in data['sections'].values()}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        archive_pages = dict(zip(sorted(archives), pool.map(fetch, sorted(archives))))
    for url, snapshot in archive_pages.items():
        if snapshot:
            language, _, content, _ = snapshot
        else:
            page = previous.get(page_id(url), {})
            language = page.get('locale', 'en')
            content = BeautifulSoup(page.get('html', ''), 'html.parser')
        for anchor in content.select('a[href]'):
            href = urljoin(url, anchor['href'])
            if href.startswith('/portal/library/'):
                linked_page = previous.get(href.rsplit('/', 1)[-1])
                if linked_page:
                    href = linked_page['source']
            info = urlsplit(href)
            label = anchor.get_text(' ', strip=True)
            if (
                label and info.hostname == OFFICIAL_HOST
                and info.path.startswith(('/en/', '/dr/', '/ps/', '/index.php/'))
                and not info.query and not info.fragment and is_page(href)
            ):
                seeds.append((SOURCE_ALIASES.get(href, href), label, language or 'en', []))
    for url, title, locale, images in seeds:
        entries.setdefault(url, (title, locale, images))
        titles.setdefault(url, {})[locale] = title
    links = {url: '/portal/library/' + page_id(url) for url in entries}
    source_links = {**links, **{old: links[new] for old, new in SOURCE_ALIASES.items() if new in links}}
    pages = {}
    unavailable = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futures = {
            url: pool.submit(fetch, url) for url in entries
            if is_page(url) and url not in archive_pages and not ('--retry-missing' in sys.argv and previous.get(page_id(url), {}).get('html'))
        }
        for url, (fallback, locale, images) in entries.items():
            snapshot = futures[url].result() if url in futures else archive_pages.get(url)
            key = page_id(url)
            if snapshot:
                language, title, content, alternates = snapshot
                pages[key] = {
                    'title': title or fallback,
                    'source': url,
                    'locale': language if language in ('en', 'dr', 'ps') else locale,
                    'html': sanitize(content, url, source_links),
                    'alternates': {lang: source_links[href] for lang, href in alternates.items() if href in source_links},
                }
            elif key in previous and previous[key].get('html'):
                pages[key] = previous[key]
                html = BeautifulSoup(pages[key]['html'], 'html.parser')
                for anchor in html.select('a[href]'):
                    anchor['href'] = links.get(anchor['href'], anchor['href'])
                pages[key]['html'] = html.decode_contents()
            else:
                pages[key] = {
                    'title': fallback,
                    'source': url,
                    'locale': locale,
                    'alternateTitles': titles[url],
                    'kind': 'unavailable' if is_page(url) else
                            'gallery' if images else
                            'video' if urlsplit(url).hostname in ('youtu.be', 'www.youtube.com') else 'document',
                }
                if images:
                    pages[key]['images'] = images
                if is_page(url):
                    unavailable.append(url)
    for url in unavailable[:]:
        if '/index.php/' not in url:
            continue
        canonical = pages.get(page_id(url.replace('/index.php/', '/', 1)))
        if canonical and canonical.get('html'):
            pages[page_id(url)] = canonical
            unavailable.remove(url)
    repair_local_links(pages, links)
    mark_empty_pages(pages)
    SNAPSHOT.write_text(json.dumps(pages, ensure_ascii=False, indent=2) + '\n')
    PAGE_LINKS.write_text(json.dumps(links, ensure_ascii=False, indent=4) + '\n')
    print(f'{len(pages)} local pages, {len(unavailable)} source fetch failures')
    print(*unavailable, sep='\n')


def repair_local_links(pages, links):
    replacements = {f'/portal/library/{page_id(old)}': links[new] for old, new in SOURCE_ALIASES.items() if new in links}
    valid = set(links.values())
    for page in pages.values():
        if 'alternates' in page:
            page['alternates'] = {
                language: resolved for language, href in page['alternates'].items()
                if (resolved := replacements.get(href, href)) in valid
            }
        if 'html' not in page:
            continue
        content = BeautifulSoup(page['html'], 'html.parser')
        for link in content.select('a[href^="/portal/library/"]'):
            resolved = replacements.get(link['href'], link['href'])
            if resolved in valid:
                link['href'] = resolved
            else:
                link.unwrap()
        page['html'] = content.decode_contents()


def mark_empty_pages(pages):
    for page in pages.values():
        if 'html' not in page:
            continue
        content = BeautifulSoup(page['html'], 'html.parser')
        if not content.get_text(strip=True) and not content.find('img'):
            page.pop('html')
            page['kind'] = 'empty'


if __name__ == '__main__':
    main()
