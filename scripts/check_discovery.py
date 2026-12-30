"""Validate the portfolio and the sitemaps served by independent Pages projects."""
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.request import urlopen

BASE = 'https://bassimatte.github.io/'
ROOT = Path(__file__).resolve().parents[1]

def urls(data):
    root = ET.fromstring(data)
    assert root.tag == '{http://www.sitemaps.org/schemas/sitemap/0.9}urlset'
    items = [e.findtext('{*}loc') for e in root]
    assert items and len(items) == len(set(items))
    assert all(x.startswith(BASE) and '#' not in x for x in items)
    return set(items)

def fetch(url):
    with urlopen(url, timeout=30) as response:
        return response.read().decode('utf-8-sig')

def check(read):
    pages = urls(read('sitemap.xml'))
    assert pages == set(read('sitemap.txt').splitlines()), 'XML and TXT differ'
    maps = {s.split(': ', 1)[1] for s in read('robots.txt').splitlines() if s.startswith('Sitemap: ')}
    for app in ('', 'mantice/', 'campana/', 'glorb/', 'filigrana/', 'maresono/', 'digitakt-mod-index/'):
        assert BASE + app + 'sitemap.xml' in maps, app
    return pages, maps

pages, maps = check(lambda p: (ROOT / p).read_text(encoding='utf-8'))
for url in pages:
    path = url[len(BASE):]
    if path.startswith(('it/', 'officina/', 'aliseo/', 'guides/')):
        assert (ROOT / path / 'index.html').is_file(), path
print(len(pages), 'portfolio URLs')
if '--live' in sys.argv:
    assert check(lambda p: fetch(BASE+p)) == (pages, maps), 'Deployment differs from repository'
    for m in sorted(maps - {BASE+'sitemap.xml', BASE+'sitemap.txt'}):
        assert m.startswith(BASE)
        subset = urls(fetch(m))
        print(m, len(subset))
        if '/digitakt-mod-index/' not in m:
            assert subset <= pages, subset - pages
    for url in sorted(pages):
        assert '<html' in fetch(url).lower(), url
