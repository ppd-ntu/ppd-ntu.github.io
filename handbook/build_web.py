"""Build the public bilingual handbook from content.json (Python 3 standard library)."""
from pathlib import Path
import hashlib
import html
import json

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'website'
SOURCE = Path(__file__).with_name('content.json')


def escape(value):
    return html.escape(str(value), quote=True)


def version(name):
    return hashlib.sha256((SITE / name).read_bytes()).hexdigest()[:8]


def render_article(data, lang, version_label, date, reference):
    english = lang == 'en'
    contents = 'Contents' if english else '目錄'
    download = 'Download English PDF' if english else '下載中文 PDF'
    current = 'Team and research projects' if english else '團隊與研究計畫'
    public = 'Public edition' if english else '公開版'
    scope = 'How to use this handbook' if english else '使用方式'
    source_url = reference['url']
    original = 'Original handbook (PDF)' if english else '原手冊（PDF）'
    chapters = []
    links = []
    for number, section in enumerate(data['sections'], 1):
        anchor = lang + '-' + section['id']
        links.append(f'<li><a href="#{escape(anchor)}">{escape(section["title"])}</a></li>')
        items = ''.join(
            f'<div><dt>{escape(item["label"])}</dt><dd>{escape(item["text"])}</dd></div>'
            for item in section['items']
        )
        note = ''
        if section.get('referenceNote'):
            page_url = source_url + '#page=' + str(section['referencePage'])
            note = (f'<p class="source-note"><a href="{escape(page_url)}" target="_blank" rel="noopener noreferrer">'
                    f'{escape(section["referenceNote"])}</a></p>')
        chapters.append(
            f'<section class="chapter" id="{escape(anchor)}" aria-labelledby="{escape(anchor)}-title">'
            f'<h2 id="{escape(anchor)}-title"><span class="chapter-number">{number:02}</span>'
            f'<span>{escape(section["title"])}</span></h2><p class="lead">{escape(section["lead"])}</p>'
            f'<dl>{items}</dl>{note}</section>'
        )
    if english:
        closing_title = 'Contact, version and acknowledgements'
        contact = 'For collaboration or other administrative enquiries, please contact our administrative assistant, Siu Wai Chan.'
        reference_title = 'Reference and preparation'
        credit = ('The structure and selected research-practice topics draw on Stefan Müller’s '
                  'Handbook: Text and Policy Research Group (October 2025), University College Dublin. '
                  'This P²D handbook was written independently for our collaboration.')
        preparation = ('Drafted and translated with AI assistance from P²D’s public information. '
                       'This is the initial public edition. Please send corrections or suggestions to the administrative contact above; '
                       'updated editions will state their date and version.')
        version_text = f'Version {version_label} · {date} · Reference-note revision'
    else:
        closing_title = '聯絡、版本與致謝'
        contact = '合作或其他行政事宜，請聯繫行政助理陳紹威同學。'
        reference_title = '參考與編製'
        credit = ('手冊架構與部分合作實務主題，參考了都柏林大學學院（UCD）Stefan Müller 的 '
                  'Handbook: Text and Policy Research Group（2025 年 10 月版）。本手冊依 P²D 的合作情境另行撰寫。')
        preparation = ('本手冊以 P²D 公開資料為基礎，經 AI 協助整理與中英文起草，此為公開初版。'
                       '如有更正或建議，請寄信給上述行政聯絡窗口；後續修訂會註明日期與版本。')
        version_text = f'版本 {version_label} · {date} · 引用註記修訂版'
    return f'''<article id="handbook-{lang}" lang="{'en' if english else 'zh-Hant'}"{' hidden' if english else ''}>
  <header class="handbook-heading">
    <p class="eyebrow">P²D RESEARCH GROUP @ NTU</p>
    <h1>{escape(data['title'])}</h1>
    <p class="subtitle">{escape(data['subtitle'])}</p>
    <p class="metadata">v{escape(version_label)} · {escape(date)} · {public}</p>
    <p class="intro">{escape(data['intro'])}</p>
    <p class="scope"><strong>{scope}{': ' if english else '：'}</strong>{escape(data['scope'])}</p>
    <p class="source-note">{escape(data['attribution'])} <a href="{escape(source_url)}" target="_blank" rel="noopener noreferrer">{original}</a></p>
    <div class="actions"><a href="files/ppd-handbook-{lang}.pdf?v={escape(version_label)}" type="application/pdf" download>{download}</a><a href="./{'?lang=en' if english else ''}#research">{current}</a></div>
  </header>
  <nav class="contents" aria-label="{contents}"><h2>{contents}</h2><ol>{''.join(links)}</ol></nav>
  {''.join(chapters)}
  <section class="closing" id="{lang}-contact" aria-labelledby="{lang}-contact-title">
    <h2 id="{lang}-contact-title">{closing_title}</h2><p>{escape(contact)}</p>
    <p><a href="mailto:chansw11559@gmail.com">chansw11559@gmail.com</a> · <a href="https://github.com/ppd-ntu">P²D GitHub</a></p>
    <h3>{reference_title}</h3><p>{escape(credit)}</p>
    <p class="reference-entry"><a href="{escape(source_url)}" target="_blank" rel="noopener noreferrer">{escape(reference['author'])}. {reference['year']}. <em>{escape(reference['title'])}</em>. {escape(reference['edition'])}. {escape(reference['institution'])}.</a></p>
    <p>{escape(preparation)}</p><p class="metadata">{escape(version_text)}</p>
  </section>
</article>'''


def main():
    data = json.loads(SOURCE.read_text())
    assert len(data['zh']['sections']) == len(data['en']['sections'])
    assert [s['id'] for s in data['zh']['sections']] == [s['id'] for s in data['en']['sections']]
    articles = '\n'.join(render_article(data[lang], lang, data['version'], data['date'], data['reference']) for lang in ['zh', 'en'])
    document = f'''<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#14213d">
  <meta name="description" content="P²D 研究合作手冊：跨國學術合作、資料與程式碼、大語言模型、共同寫作與行政聯絡。">
  <title>P²D 研究合作手冊</title>
  <link rel="icon" href="assets/brand/favicon.png?v=24baf555" type="image/png" sizes="32x32">
  <link rel="icon" href="assets/brand/mark-full.svg?v=8f633f77" type="image/svg+xml" sizes="any">
  <link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png?v=b4531f32" sizes="180x180">
  <link rel="stylesheet" href="handbook.css?v={version('handbook.css')}">
  <script src="handbook.js?v={version('handbook.js')}" defer></script>
  <script src="analytics.js?v=1" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">跳到手冊內容</a>
  <header class="masthead"><div class="shell masthead-inner">
    <a class="brand" href="./" aria-label="P²D"><img src="assets/brand/mark-reversed.svg" alt="P²D" width="44" height="44"></a>
    <nav aria-label="P²D"><a id="home-link" href="./">P²D 官網</a><a id="handbook-language" href="handbook.html?lang=en" lang="en">English</a></nav>
  </div></header>
  <main class="shell" id="main"><noscript><p><a href="files/ppd-handbook-en.pdf">English handbook (PDF)</a></p></noscript>{articles}</main>
  <footer class="site-footer"><div class="shell"><span>P²D · Research Collaboration Handbook · v{escape(data['version'])}</span><a id="footer-home" href="./">返回 P²D 官網</a></div></footer>
</body>
</html>
'''
    (SITE / 'handbook.html').write_text(document)
    print('Built website/handbook.html')


if __name__ == '__main__':
    main()
