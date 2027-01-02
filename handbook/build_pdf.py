#!/usr/bin/env python3
"""Build P²D bilingual handbook PDFs from the shared handbook JSON."""
from __future__ import annotations

import argparse
from datetime import date
import os
import json
import re
import shutil
import subprocess
import unicodedata
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SOURCE = ROOT / 'handbook/content.json'
DEFAULT_OUTPUT = ROOT / 'handbook/build'
LOGO = ROOT / 'website/assets/brand/mark-full.svg'
FONT_DIR = Path(os.environ.get('P2D_FONT_DIR', Path.home() / 'Library/Fonts'))
CJK_FONT_DIR = Path(os.environ.get('P2D_CJK_FONT_DIR', '/System/Library/Fonts'))
XELATEX = shutil.which('xelatex') or '/Library/TeX/texbin/xelatex'
REFERENCE = 'https://text-and-policy.com/files/handbook-text-and-policy-research-group.pdf'


def tex(value: str) -> str:
    value = str(value)
    return ''.join({'\\': r'\textbackslash{}', '&': r'\&', '%': r'\%',
                    '$': r'\$', '#': r'\#', '_': r'\_', '{': r'\{', '}': r'\}',
                    '~': r'\textasciitilde{}', '^': r'\textasciicircum{}'}.get(c, c)
                   for c in value)


def plain(value) -> str:
    if isinstance(value, list):
        return '\n\n'.join(str(v) for v in value)
    return str(value)


def paragraph(value) -> str:
    return '\n\n'.join(tex(p) for p in re.split(r'\n\s*\n', plain(value)))


def normalized_pdf_text(value: str) -> str:
    # Disregard whitespace and line-end hyphenation introduced by PDF layout.
    return re.sub(r'[\s\u200b\u2060\-–—]', '',
                  unicodedata.normalize('NFKC', plain(value)).replace('\u00ad', ''))


def build_document(data: dict, lang: str, build: Path) -> str:
    copy = data[lang]
    english = lang == 'en'
    reference = data.get('reference', {
        'author': 'Müller, Stefan', 'year': 2025,
        'title': 'Handbook: Text and Policy Research Group',
        'edition': 'October 2025', 'institution': 'University College Dublin',
        'url': REFERENCE,
    })
    reference_url = reference['url']
    edition = 'First edition' if english else '初版'
    published = date.fromisoformat(data['date'])
    months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    date_label = (f'{published.day} {months[published.month - 1]} {published.year}' if english
                  else f'{published.year} 年 {published.month} 月 {published.day} 日')
    title = copy['title']
    subtitle = copy['subtitle']
    contents_title = 'In this handbook' if english else '閱讀指南'
    group_name = 'Politics, Policy and Data Research Group' if english else '政治、政策與資料研究群'
    admin_title = 'Administrative contact' if english else '行政聯絡'
    admin_name = 'Siu Wai Chan · Administrative Assistant' if english else '陳紹威同學 · 行政助理'
    source_title = 'About this edition' if english else '版本與編輯說明'
    credit_title = 'Acknowledgement' if english else '參考與致謝'
    ai_title = 'Editorial note' if english else '編輯說明'
    credit_text = (
        'The idea of a public working handbook was informed by Stefan Müller’s '
        'Handbook: Text and Policy Research Group (October 2025), University College Dublin. '
        'The P²D text was written independently for this collaboration. '
        'This reference does not imply endorsement or institutional affiliation.'
        if english else
        '本手冊的形式參考 Stefan Müller 於都柏林大學學院（UCD）編寫的 '
        'Handbook: Text and Policy Research Group（2025 年 10 月版）。'
        'P²D 內容依自身合作情境獨立撰寫；此處致謝不表示對方背書或機構隸屬關係。'
    )
    editorial_text = (
        'Drafted and translated with AI assistance from P²D’s public information; initial public edition. '
        'This is a practical working guide and may be revised as projects develop. '
        'Private project documents are not included. The website carries the current edition.'
        if english else
        '本手冊以 P²D 公開資料為基礎，經 AI 協助整理與中英文起草；此為公開初版。手冊提供合作實務指引，'
        '內容可隨計畫進展與合作經驗修訂，不收錄內部計畫文件；最新版本以網站為準。'
    )
    contact_text = (
        'For collaboration or other administrative enquiries, please contact our administrative assistant, Siu Wai Chan.'
        if english else
        '合作或其他行政事宜，請聯繫行政助理陳紹威同學。'
    )
    website = 'https://ppd-ntu.github.io/handbook.html' + ('?lang=en' if english else '')
    title_font = r'\fontsize{29}{38}\selectfont' if not english else r'\fontsize{27}{34}\selectfont'
    display_title = tex(title).replace(' Handbook', r'\\ Handbook') if english else tex(title)
    contents = r'\begin{enumerate}' + '\n' + '\n'.join(
        r'\item \hyperlink{' + section['id'] + '}{' + tex(section['title']) + '}' for section in copy['sections']
    ) + '\n' + r'\end{enumerate}'
    attribution = ''
    if copy.get('attribution'):
        source_label = 'Source handbook (PDF)' if english else '參考手冊（PDF）'
        attribution = (r'{\fontsize{9}{12}\selectfont\color{muted}'
                       + paragraph(copy['attribution']) + r'\par '
                       + r'\href{' + reference_url + '}{' + tex(source_label) + r'}\par}')
    bibliography = (tex(reference['author']) + '. ' + tex(reference['year'])
                    + r'. \textit{' + tex(reference['title']) + '}. '
                    + tex(reference['edition']) + '. ' + tex(reference['institution']) + '.')
    sections = []
    for i, section in enumerate(copy['sections']):
        if i % 2 == 0:
            sections.append(r'\clearpage')
        elif i:
            sections.append(r'\vspace{15mm}')
        sections.append(r'\hypertarget{' + section['id'] + '}{}')
        sections.append(r'\section*{\textcolor{softink}{' + f'{i+1:02d}' + r'}\enspace ' + tex(section['title']) + '}')
        if section.get('lead'):
            sections.append(r'{\color{muted}' + paragraph(section['lead']) + r'}\par\vspace{2mm}')
        for item in section['items']:
            sections.append(r'\subsection*{' + tex(item['label']) + '}')
            sections.append(paragraph(item['text']) + r'\par')
        if section.get('referenceNote'):
            source_page_url = reference_url + '#page=' + str(section['referencePage'])
            sections.append(r'\vspace{2mm}{\fontsize{9}{12}\selectfont\color{muted}'
                            + r'\href{' + source_page_url + '}{'
                            + tex(section['referenceNote']) + r'}\par}')
    body = '\n'.join(sections)
    return rf'''\documentclass[11pt,a4paper]{{article}}
\usepackage[margin=23mm,headheight=18pt,headsep=8mm,footskip=12mm]{{geometry}}
\usepackage{{fontspec,xeCJK,xcolor,graphicx,fancyhdr,enumitem,titlesec,hyperref}}
\setmainfont[Path={FONT_DIR.as_posix()}/,BoldFont=FiraSans-Bold.otf,ItalicFont=FiraSans-Italic.otf,BoldItalicFont=FiraSans-BoldItalic.otf]{{FiraSans-Regular.otf}}
\setCJKmainfont[Path={CJK_FONT_DIR.as_posix()}/,BoldFont={{STHeiti Medium.ttc}}]{{STHeiti Light.ttc}}
\definecolor{{navy}}{{HTML}}{{14213D}}
\definecolor{{muted}}{{HTML}}{{526074}}
\definecolor{{rulegray}}{{HTML}}{{DCE2EB}}
\definecolor{{softink}}{{HTML}}{{6F829B}}
\color{{navy}}
\hypersetup{{unicode=true,colorlinks=true,urlcolor=navy,linkcolor=navy,pdftitle={{{tex(title)}}},pdfauthor={{P²D — Politics, Policy and Data Research Group}},pdfsubject={{Research collaboration handbook, version {tex(data['version'])}}},pdfkeywords={{P2D, PPD, research, collaboration, handbook}}}}
\urlstyle{{same}}
\setlength{{\parindent}}{{0pt}}
\setlength{{\parskip}}{{4.5pt}}
\linespread{{1.26}}
\emergencystretch=2em
\setlist[enumerate]{{leftmargin=1.8em,itemsep=2pt,topsep=3pt}}
\titleformat{{\section}}{{\normalfont\Large\bfseries\color{{navy}}}}{{}}{{0pt}}{{}}
\titlespacing*{{\section}}{{0pt}}{{0pt}}{{7mm}}
\titleformat{{\subsection}}{{\normalfont\normalsize\bfseries\color{{navy}}}}{{}}{{0pt}}{{}}
\titlespacing*{{\subsection}}{{0pt}}{{4mm}}{{1mm}}
\pagestyle{{fancy}}
\fancyhf{{}}
\fancyhead[L]{{\small P²D \enspace|\enspace {tex('Research Collaboration Handbook' if english else '研究合作手冊')}}}
\fancyhead[R]{{\small v{tex(data['version'])}}}
\fancyfoot[L]{{\small\color{{muted}}{tex(date_label)}}}
\fancyfoot[R]{{\small\color{{muted}}\thepage}}
\renewcommand{{\headrulewidth}}{{0.4pt}}
\renewcommand{{\footrulewidth}}{{0pt}}
\makeatletter\renewcommand{{\headrule}}{{\hbox to\headwidth{{\color{{rulegray}}\leaders\hrule height \headrulewidth\hfill}}}}\makeatother
\begin{{document}}
\thispagestyle{{empty}}
\begingroup
\linespread{{1.1}}\selectfont
\setlength{{\parskip}}{{3pt}}
\includegraphics[width=18mm]{{{(build / 'ppd-mark.png').as_posix()}}}
\vspace{{5mm}}

{{\small\color{{muted}}P²D RESEARCH GROUP @ NTU}}\par
\vspace{{4mm}}
{{{title_font}\bfseries {display_title}}}\par
\vspace{{4mm}}
{{\large\color{{muted}}{tex(subtitle)}}}\par
\vspace{{5mm}}
{{\small {tex(edition)}\enspace ·\enspace v{tex(data['version'])}\enspace ·\enspace {tex(date_label)}}}\par
\vspace{{5mm}}
\textcolor{{rulegray}}{{\rule{{\linewidth}}{{0.5pt}}}}
\vspace{{5mm}}

{paragraph(copy['intro'])}\par
\vspace{{2mm}}
{{\color{{muted}}{paragraph(copy['scope'])}}}\par
\vspace{{3mm}}
{attribution}
\vspace{{4mm}}
{{\bfseries {tex(contents_title)}}}\par
{{\fontsize{{9.5}}{{12}}\selectfont {contents}}}
\vfill
{{\small\color{{muted}}{tex(group_name)}\par
\href{{https://ppd-ntu.github.io/}}{{ppd-ntu.github.io}}}}
\endgroup

{body}
\clearpage
\section*{{{tex(source_title)}}}
{{\color{{muted}}v{tex(data['version'])}\enspace ·\enspace {tex(edition)}\enspace ·\enspace {tex(date_label)}}}\par
\subsection*{{{tex(credit_title)}}}
{tex(credit_text)}\par
{bibliography}\par
\href{{{reference_url}}}{{{tex('Original handbook (PDF)' if english else '原始手冊（PDF）')}}}\par
\subsection*{{{tex(ai_title)}}}
{tex(editorial_text)}\par
\subsection*{{{tex(admin_title)}}}
{tex(contact_text)}\par
{tex(admin_name)}\par
\href{{mailto:chansw11559@gmail.com}}{{chansw11559@gmail.com}}\par
\vspace{{8mm}}
{{\bfseries {tex('Current handbook' if english else '線上手冊')}}}\par
\href{{{website}}}{{{tex(website)}}}\par
\href{{https://github.com/ppd-ntu}}{{github.com/ppd-ntu}}
\end{{document}}
'''


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source', type=Path, default=DEFAULT_SOURCE)
    parser.add_argument('--output', type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    args.source = args.source.resolve()
    args.output = args.output.resolve()
    data = json.loads(args.source.read_text())
    args.output.mkdir(parents=True, exist_ok=True)
    build = args.output / 'pdf-build'
    build.mkdir(exist_ok=True)
    svg = fitz.open(stream=LOGO.read_bytes(), filetype='svg')
    svg[0].get_pixmap(matrix=fitz.Matrix(5, 5), alpha=True).save(build / 'ppd-mark.png')
    audit = {}
    for lang in ('zh', 'en'):
        stem = 'ppd-handbook-' + lang
        source = build / (stem + '.tex')
        source.write_text(build_document(data, lang, build))
        for _ in range(2):
            result = subprocess.run([XELATEX, '-interaction=nonstopmode',
                                     '-halt-on-error', '-output-directory=' + str(build), str(source)],
                                    cwd=build, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
            (build / (stem + '-compile.txt')).write_text(result.stdout)
            if result.returncode:
                raise SystemExit(result.stdout[-8000:])
        dest = args.output / (stem + '.pdf')
        dest.write_bytes((build / (stem + '.pdf')).read_bytes())
        pdf = fitz.open(dest)
        texts = [page.get_text() for page in pdf]
        headings_present = [section['title'] in '\n'.join(texts) for section in data[lang]['sections']]
        # CJK text extraction can include layout spaces; normalized text still must contain all headings.
        if lang == 'zh':
            normalized = re.sub(r'\s+', '', '\n'.join(texts))
            headings_present = [re.sub(r'\s+', '', s['title']) in normalized for s in data[lang]['sections']]
        link_records = [link for page in pdf for link in page.get_links()]
        internal_links = [link for link in link_records if link.get('kind') in (fitz.LINK_GOTO, fitz.LINK_NAMED)]
        toc_valid = (len(internal_links) == len(data[lang]['sections']) and
                     all(0 <= link.get('page', -1) < len(pdf) for link in internal_links))
        complete_text = normalized_pdf_text('\n'.join(texts))
        core_paragraphs = [data[lang]['intro'], data[lang]['scope']]
        core_paragraphs += [section['lead'] for section in data[lang]['sections']]
        core_paragraphs += [item[key] for section in data[lang]['sections']
                            for item in section['items'] for key in ('label', 'text')]
        notes = ([data[lang]['attribution']] if data[lang].get('attribution') else [])
        notes += [section['referenceNote'] for section in data[lang]['sections']
                  if section.get('referenceNote')]
        source_url = data.get('reference', {}).get('url', REFERENCE)
        source_links = [link for link in link_records if link.get('uri', '').startswith(source_url)]
        outside_page = []
        for page_number, page in enumerate(pdf):
            for block in page.get_text('dict')['blocks']:
                for line in block.get('lines', []):
                    for span in line['spans']:
                        x0, y0, x1, y1 = span['bbox']
                        if x0 < 0 or y0 < 0 or x1 > page.rect.width + 1 or y1 > page.rect.height + 1:
                            outside_page.append(page_number + 1)
        audit[lang] = {'pages': len(pdf), 'all_section_titles_present': all(headings_present),
                       'links': len(link_records), 'toc_links_valid': toc_valid,
                       'all_core_paragraphs_present': all(normalized_pdf_text(t) in complete_text for t in core_paragraphs),
                       'core_paragraphs_checked': len(core_paragraphs),
                       'attribution_notes_present': all(normalized_pdf_text(t) in complete_text for t in notes),
                       'attribution_notes_checked': len(notes),
                       'source_pdf_links': len(source_links),
                       'out_of_page_text_boxes': len(outside_page),
                       'characters_per_page': [len(t) for t in texts],
                       'short_pages': [i+1 for i,t in enumerate(texts) if len(t.strip()) < 200],
                       'overfull_warnings': len(re.findall(r'Overfull \\hbox', result.stdout))}
        for page_number, label in ((0,'cover'), (1,'body')):
            pdf[page_number].get_pixmap(matrix=fitz.Matrix(1.25,1.25), alpha=False).save(
                args.output / f'handbook-{lang}-{label}.png')
        if len(pdf) > 2:
            pdf[2].get_pixmap(matrix=fitz.Matrix(1.25,1.25), alpha=False).save(
                args.output / f'handbook-{lang}-communication.png')
            note_rects = pdf[2].search_for('Related discussion' if lang == 'en' else '相關參考')
            if note_rects:
                note = note_rects[0]
                clip = fitz.Rect(55, max(0, note.y0 - 14), pdf[2].rect.width - 55,
                                 min(pdf[2].rect.height, note.y1 + 35))
                pdf[2].get_pixmap(matrix=fitz.Matrix(2,2), clip=clip, alpha=False).save(
                    args.output / f'handbook-{lang}-source-note-proof.png')
        (args.output / (stem + '.txt')).write_text('\n\f\n'.join(texts))
    (args.output / 'pdf-audit.json').write_text(json.dumps(audit, ensure_ascii=False, indent=2))
    print(json.dumps(audit, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
