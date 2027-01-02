"""Generate the static listening library. No dependencies or changes to the instruments."""
import html,json,re,sys
from pathlib import Path
from xml.etree import ElementTree as ET
from site_header import SCRIPT, STYLESHEET, site_header

root=Path(__file__).resolve().parents[1]
base='https://bassimatte.github.io'
data=json.loads((root/'scripts/instruments.json').read_text())
checking='--check' in sys.argv
urls=[]
esc=html.escape

def write(path,content):
    file=root/path
    if checking:
        assert file.read_text()==content, 'Regenerate '+path
    else:
        file.parent.mkdir(parents=True,exist_ok=True)
        file.write_text(content)

def link(url,title,*,button=False):
    styles=' class="button button-primary"' if button else ''
    return f'<a{styles} href="{esc(url)}">{esc(title)}</a>'

def label(k):
    item=data[k]
    return item['name']+' · '+item['format']

def guide(k):
    return '/guides/'+k+'/'

def screenshot(image):
    if not image:
        return ''
    src=esc(image['src'])
    alt=esc(image['alt'])
    width=image['width']
    height=image['height']
    return (
        '<figure class="guide-screenshot">'
        f'<a href="{src}" aria-label="View full-size screenshot: {alt}">'
        f'<img src="{src}" alt="{alt}" width="{width}" height="{height}" loading="lazy" decoding="async">'
        f'</a><figcaption>{esc(image["caption"])}</figcaption></figure>'
    )

def guide_label(k):
    if k=='mantice-vst3':
        return 'MANTICE VST3'
    if k in ('plateau-live','emberfield-live'):
        return data[k]['name'].removesuffix(' for Live')+' · Max for Live'
    return label(k)

def guide_resources(k,d,faq=None):
    fmt=d['format']
    action={'Browser':'Play online','iPad':'View Aliseo','VST3':'Download & install',
            'Max for Live':'View on GitHub' if d['url'].startswith('https://github.com/') else 'Get the device'}
    secondary=link(faq,'FAQ') if faq else link(guide(k),'Read the guide')
    resources=[link(d['url'],action[fmt],button=True),secondary]
    if d['manual']:
        reference={'aliseo':'Aliseo help','glorb':'Getting started'}.get(k,'Technical reference')
        resources.append(link(d['manual'],reference))
    return '\n  '.join(resources)

def main_guide(k,d,faq,example,cards,rights):
    related=''.join(link(guide(j),guide_label(j),button=i==0) for i,j in enumerate(d['related']))
    fmt=d['format']
    title={'mantice':'MANTICE','mantice-vst3':'MANTICE VST3'}.get(k,d['name'])
    if fmt=='VST3' and not title.endswith(' VST3'):
        title+=' VST3'
    items=guide_resources(k,d,faq)
    help_links=[link(faq,'Frequently asked questions →')]
    if fmt=='VST3':
        help_links.insert(0,link(d['url']+'#installation','Installation instructions →'))
    template=(root/'scripts'/'overviews'/(k+'.html')).read_text()
    content=template.format(
        requirements=esc(d['requirements']),
        screenshot=screenshot(d['screenshot']), example=example if 'audio' in d else '',
    )
    assert 'data-study=' not in content and 'guide-screenshot' in content,k
    assert ('<audio ' in content)==('audio' in d),k
    subject=d['subject'] if k=='mantice-vst3' else fmt+' / '+d['subject']
    nav_name=title.removesuffix(' VST3')
    help_items='\n  '.join(help_links)
    lead=d['overview'].get('lead',d['overview']['description'])
    return f"""<small>{esc(subject)}</small>
<h1>{esc(title)}</h1>
<p class="lead">{esc(lead)}</p>
<nav aria-label="{esc(nav_name)} resources">
  {items}
</nav>

{content}<nav aria-label="More help">
  {help_items}
</nav>

<h2>Things to try</h2>
<div class="grid">{cards}</div>

{rights}
<h2>Other instruments</h2>
<nav aria-label="Other instruments">{related}</nav>
"""

def exercise_diagram(diagram):
    if 'columns' in diagram:
        columns=''.join(
            f'<div><span>{esc(label)}</span><strong>{esc(value)}</strong></div>'
            for label,value in diagram['columns']
        )
        return f"""<figure class="bar-diagram">
  <div class="exercise-comparison">{columns}</div>
  <figcaption>{esc(diagram['caption'])}</figcaption>
</figure>"""

    ticks=''.join(f'<span>{n}</span>' for n in range(1,10))
    upper=''
    if 'first' in diagram:
        upper=f'<div class="bar-row"><span>{esc(diagram["first"])}</span><span>{esc(diagram["second"])}</span></div>'
    return f"""<figure class="bar-diagram">
  <div aria-hidden="true">
    <div class="bar-ruler">{ticks}</div>
    {upper}<div class="bar-row"><span>{esc(diagram['drone'])}</span></div>
  </div>
  <figcaption>{esc(diagram['caption'])}</figcaption>
</figure>"""

def guided_exercise(k,d,faq,entry,example):
    path=guide(k)
    product=guide_label(k)
    labels=d['overview']['exerciseLabels']
    slug=entry['slug']
    position=list(labels).index(slug)+1
    title=labels[slug]
    template=(root/'scripts'/'exercises'/k/(slug+'.html')).read_text()
    content=template.format(diagram=exercise_diagram(entry['diagram']), requirements=esc(d['requirements']))
    assert 'class="bar-diagram"' in content and '<aside>' in content and '<ol>' in content,slug
    others=''.join(f'<a href="{path}{key}/"><b>{esc(name)}&nbsp;<span class="exercise-symbol" aria-hidden="true">↗︎</span></b></a>'
                   for key,name in labels.items() if key!=slug)
    related=''.join(link(guide(j),guide_label(j),button=i==0) for i,j in enumerate(d['related']))
    listening=''
    if 'audio' in entry:
        src=entry['audio']
        assert src.startswith('/public/audio/') and (root/src[1:]).is_file(),src
        content=f"""<figure>
  <figcaption id="example-caption">{esc(entry['caption'])}</figcaption>
  <audio controls preload="metadata" src="{esc(src)}" aria-label="{esc(d['name']+' · '+title)}" aria-describedby="example-caption"></audio>
</figure>

{content}"""
    elif example:
        summary='Listen to an example' if d.get('audio') else 'Optional listening exercise'
        listening=f"""<details>
  <summary>{summary}</summary>
  {example}
</details>
"""
    lesson=f"""<small>{link(path,product)} <span>· Exercise {position} of {len(labels)}</span></small>
<h1>{esc(title)}</h1>
<p class="lead">{esc(entry['lead'])}</p>
<nav aria-label="{esc(product)} resources">
  {guide_resources(k,d,faq)}
</nav>

{content}
{listening}<nav aria-label="More help">
  {link(path,product+' guide →')}
  {link(faq,'Frequently asked questions →')}
</nav>

<h2>Other exercises</h2>
<div class="grid">{others}</div>
<h2>Other instruments</h2>
<nav aria-label="Other instruments">{related}</nav>
"""
    page(path+slug+'/',title+' with '+product,entry['lead'],lesson,exercise=True)

def page(path,title,description,content,kind='TechArticle',extra=None,*,exercise=False):
    style='<link rel="stylesheet" href="/guides/exercises.css">\n' if exercise else ''
    if kind=='FAQPage':
        style='<link rel="stylesheet" href="/guides/faq.css">\n'
    url=base+path
    assert url not in urls
    urls.append(url)
    schema={'@context':'https://schema.org','@type':kind,'name':title,'url':url,'description':description,'author':{'@type':'Person','name':'Matteo Bassi','alternateName':'bassimat','url':base+'/'},**(extra or {})}
    write(path[1:]+'index.html',f'''<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)} · bassimat</title>
<meta name="description" content="{esc(description)}"><link rel="canonical" href="{url}">
<meta property="og:url" content="{url}"><meta property="og:type" content="website">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(description)}">
<link rel="stylesheet" href="/app/globals.css">
<link rel="stylesheet" href="/guides/library.css?v=site-header">
{style}{STYLESHEET}
<script type="application/ld+json">{json.dumps(schema,ensure_ascii=False).replace('<','&lt;')}</script>
<script defer src="/public/analytics.js"></script><script defer src="/guides/listen.js"></script>
{SCRIPT}</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
{site_header(path)}
<div class="guide-library">
<main id="main">{content}</main><footer><a href="/">Matteo Bassi</a><a href="/guides/">All guides</a><a href="/officina/">VST3 catalog</a><a href="/support/">Support my work</a></footer></div></body></html>
''')

def product_name(k):
    item=data[k]
    if 'faq' in item:  # GLORB maintains its own FAQ.
        return item['name']
    return item['answers']['name']

def faq_page(k,d,path):
    faq=d['answers']
    name=product_name(k)
    title=name+' FAQ'
    subject={'Browser':'Browser instrument','VST3':d['subject'],
             'Max for Live':'Max for Live','iPad':'iPad · Digitakt II'}[d['format']]
    parts=[f'<small>{esc(subject)}</small><h1>{esc(title)}</h1>',
           f'<p class="lead">{esc(faq["intro"])}</p>',
           f'<nav aria-label="Resources">{guide_resources(k,d)}</nav>']
    entities=[]
    for topic,rows in faq['groups'].items():
        parts.append(f'<section class="faq-group"><h2>{esc(topic)}</h2>')
        for question,answer in rows:
            # Mark control names in the HTML, keeping the schema plain text.
            assert question.endswith('?') and answer and answer.count('*')%2==0,question
            text=re.sub(r'\*([^*]+)\*',r'<strong>\1</strong>',esc(answer))
            parts.append(f'<details><summary>{esc(question)}</summary><p>{text}</p></details>')
            entities.append({'@type':'Question','name':question,
                             'acceptedAnswer':{'@type':'Answer','text':answer.replace('*','')}})
        parts.append('</section>')
    assert len(entities)>=10,k
    rights={'aliseo':'Privacy','plateau-vst3':'Source and licence (ZIP)',
            'plateau-live':'Source and licence','mantice':'Audio credits',
            'filigrana':'Licences','maresono':'Recording rights'}.get(k,'Licence')
    help_links=[link(guide(k),name+' guide →')]
    if d['format']=='VST3':
        help_links.append(link(d['url']+'#installation','Installation instructions →'))
    help_links.append(link(d['rights'],rights))
    parts.append('<h2>More help</h2><nav aria-label="More help">'+''.join(help_links)+'</nav>')
    related=''.join(link(guide(j),product_name(j)+(' · Browser' if data[j]['format']=='Browser' else ''),
                         button=i==0) for i,j in enumerate(d['related']))
    parts.append('<h2>Other instruments</h2><nav aria-label="Other instruments">'+related+'</nav>')
    page(path,title,faq['intro'],'\n'.join(parts),'FAQPage',{'mainEntity':entities})

resource_labels = {
    'sci-fi-sound-generator': 'Sci-fi sound generator',
    '8-bit-sound-generator': '8-bit sound generator',
    'ui-sound-generator': 'UI sound generator',
}

index='<small>Sound making / Matteo Bassi</small><h1>Instrument guides</h1><p class="lead">Choose your instrument or app. Each guide starts with something you can try right away.</p>'
for fmt in dict.fromkeys(d['format'] for d in data.values()):
    index+=f'<h2>{fmt}</h2><div class="grid">'
    for k,d in data.items():
        if d['format']==fmt:
            index+=f'<a href="{guide(k)}"><b>{esc(product_name(k))} ↗</b>{esc(d["subject"])}</a>'
    index+='</div>'
page('/guides/','Instrument guides for browser, VST3, Max for Live and iPad','Listen to examples, try a first patch and find workflows and answers for bassimat instruments.',index,'CollectionPage')
for k,d in data.items():
    path=guide(k)
    utility=d['format']=='iPad'
    faq=d.get('faq',path+'faq/')
    assert len(d['lessons'])>=2 and len(d['related'])>=2
    rights='<h2>Usage and credits</h2><p>'+esc(d['license'])+'</p>'+link(d['rights'],'Privacy' if utility else 'License or credits')
    example=''
    if 'audio' in d:
        example=f'<figure><figcaption>{esc(d["caption"])}</figcaption><audio controls preload="none" src="{esc(d["audio"])}"></audio>'
        if k in ['campana','mantice']:
            example+=link('https://freesound.org/people/bassimat/sounds/'+('855297' if k=='campana' else '860122')+'/','Listen on Freesound')
        example+='</figure>'
    elif not utility:
        caption=f'{d["illustration"]}. Your browser generates these tones independently of {guide_label(k)}.'
        example=f'<figure><figcaption>{esc(caption)}</figcaption><button class="button button-primary" type="button" data-study="{k}">Play study</button><span role="status"></span></figure>'
    custom=d['overview']
    assert [e['slug'] for e in d['lessons']]==list(custom['exerciseLabels']),k
    cards=''
    for entry in d['lessons']:
        slug=entry['slug']
        href=path+slug+'/'
        cards+=f'<a href="{href}"><b>{esc(custom["exerciseLabels"][slug])} ↗</b></a>'
        guided_exercise(k,d,faq,entry,example)
    if d['further']:
        for slug in d['further']:
            title = resource_labels.get(slug, slug.replace('-', ' ').capitalize())
            cards += link('/'+k+'/'+slug+'/', title+' ↗')
    if d.get('support'):
        rights+='<h2>Optional support</h2><p>'+esc(d['support'])+'</p>'+link('/support/','♡ Support '+d['name'])
    overview=main_guide(k,d,faq,example,cards,rights)
    page(path,custom['title'],custom['description'],overview)
    if 'faq' not in d:
        faq_page(k,d,faq)
xml=(root/'sitemap.xml').read_text()
xml=re.sub(r'\s*<!-- guides:start -->.*?<!-- guides:end -->','',xml,flags=re.S)
xml=xml.rstrip().removesuffix('</urlset>').rstrip()+'\n  <!-- guides:start -->\n'+''.join('  <url><loc>'+u+'</loc></url>\n' for u in urls)+'  <!-- guides:end -->\n</urlset>\n'
all_urls=[e.findtext('{*}loc') for e in ET.fromstring(xml)]
assert len(set(all_urls))==len(all_urls)
write('sitemap.xml',xml)
write('sitemap.txt','\n'.join(all_urls)+'\n')
llms=(root/'llms.txt').read_text().split('## Instrument guides')[0].rstrip()
write('llms.txt',llms+'\n\n## Instrument guides\n\n'+''.join(f'- [{label(k)}]({base}{guide(k)}): {d["description"]}\n' for k,d in data.items()))
print(len(data),'products,',len(urls),'guide URLs,',len(all_urls),'total')

# Catch a new portfolio entry without documentation, even if its author forgot
# to register it in the guide catalog. A visible product link is the contract.
home=(root/'index.html').read_text()
published={'/'+key+'/' for key in re.findall(r'data-sample-project="([a-z0-9-]+)"',home) if key!='archive'}
published.update(re.findall(r'href="(/officina/[^/"]+/)"',home))
published.add('/aliseo/')
missing=published-{d['url'] for d in data.values()}
assert not missing, f'Add instrument guides for {sorted(missing)}'
for key,d in data.items():
    assert d['url'].startswith('https://') or base+d['url'] in all_urls,key
    if d['format']!='iPad' and not d.get('audio'):
        # Simulated studies belong only on the exercise pages.
        folder=root/'guides'/key
        study_pages=[p for p in folder.glob('*/index.html') if p.parent.name!='faq']
        assert d.get('illustration') and study_pages,key
        for p in study_pages:
            assert f'data-study="{key}"' in p.read_text(),p
    if d.get('faq'):
        assert base+d['faq'] in all_urls
    for slug in d['further']:
        assert base+'/'+key+'/'+slug+'/' in all_urls
if checking:
    actual={base+'/'+p.parent.relative_to(root).as_posix()+'/' for p in (root/'guides').rglob('index.html')}
    assert actual==set(urls), 'Remove stale generated pages or register them in the guide catalog'
