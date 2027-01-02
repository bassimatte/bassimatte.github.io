"""Render the shared navigation for GitHub Pages HTML."""

import json
from html import escape
from pathlib import Path
from textwrap import indent

NAVIGATION = json.loads(Path(__file__).with_name("site-navigation.json").read_text())
STYLESHEET = '<link rel="stylesheet" href="/public/site-navigation.css?v=portfolio-layout">'
SCRIPT = '<script src="/public/home-navigation.js?v=site-header" defer></script>'


def site_header(english_path, italian_path=None, *, italian=False):
    language = "it" if italian else "en"
    home = "/it/" if italian else "/"
    home_page = english_path == "/"
    home_href = "#top" if home_page else home
    home_label = "Matteo Bassi, pagina iniziale" if italian else "Matteo Bassi, home"
    navigation_label = "Navigazione principale" if italian else "Primary navigation"
    language_label = "Selezione lingua" if italian else "Language selection"
    links = []
    for href, label in NAVIGATION[language].items():
        if href.startswith("#") and not home_page:
            href = home + href
        links.append(f'<a href="{escape(href, quote=True)}">{escape(label)}</a>')

    def language_link(code, href, label, title="", text=None):
        active = ' class="active" aria-current="page"' if code == language else ""
        hint = f' title="{escape(title, quote=True)}"' if title else ""
        return (
            f'<a href="{escape(href, quote=True)}" hreflang="{code}" lang="{code}"'
            f' aria-label="{escape(label, quote=True)}"{hint}{active}>{escape(text or code.upper())}</a>'
        )

    english = language_link("en", english_path, "English")
    italian_link = (
        language_link("it", italian_path, "Italiano")
        if italian_path else language_link("it", "/it/", "Home IT · Pagina iniziale in italiano", "Pagina iniziale in italiano", "Home IT")
    )
    desktop_links = indent("\n".join(links), "    ")
    mobile_links = indent("\n".join(links), "      ")
    return f'''<header class="site-header portfolio-header">
  <a class="wordmark" href="{home_href}" aria-label="{home_label}">
    <span class="wordmark-mark">MB</span><span class="wordmark-handle">/ bassimat</span>
  </a>
  <nav class="portfolio-desktop-nav" aria-label="{navigation_label}">
{desktop_links}
  </nav>
  <details class="portfolio-mobile-menu">
    <summary>Menu <span aria-hidden="true"></span></summary>
    <nav class="portfolio-mobile-nav" aria-label="{navigation_label}">
{mobile_links}
    </nav>
  </details>
  <div class="language-switcher" aria-label="{language_label}">
    {english}
    <i aria-hidden="true">/</i>
    {italian_link}
  </div>
</header>'''
