# Website development

The website source and bilingual introduction are maintained at https://github.com/ppd-ntu/ppd-ntu.github.io . GitHub Pages publishes the `website/` directory using the Deploy PPD website workflow.

## Preview

Run from this folder:

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory website
```

Open http://127.0.0.1:8080/ . Use the language switch or add `?lang=en` for English.

## Editing in VS Code

Open this repository folder in VS Code, including its `.git` folder and the `website/` subfolder. The site is plain HTML, CSS and JavaScript: no compilation, npm install or build command is needed.

- Chinese copy: `website/site-content.js`
- English copy: `website/site-content.en.js`
- Layout and styling: `website/brand-theme.css`
- Page structure and asset references: `website/index.html`
- Logo, artwork and portraits: `website/assets/`

Use the VS Code terminal to run the preview command above. Save edits, then refresh the browser. When changing a CSS or JavaScript file, update its `?v=` value in `website/index.html` to a new value so published browsers load the new version. The existing values use the first eight characters of each file's SHA-256 hash; a new unique version string also works.

Commit the intended changes using VS Code Source Control or Git. With the existing SSH setup, publish from the repository folder using `git push git@github.com:ppd-ntu/ppd-ntu.github.io.git main`. GitHub Actions then deploys the `website/` folder automatically. Chinese and English share the layout; edit both content files when changing their corresponding text.

## Academic style

Both languages use concise introductions, direct project summaries, plain-text navigation, a white page background and restrained heading styles. The logo, Palm Boulevard artwork, circular portraits, portrait halos and contact links are retained. Formal project names, funding and application notes, member records, conference notices and publication citations follow the supplied records. Empty introductory notes are hidden, and formal project names appear on their own line within each project paragraph. The Chinese hero mark follows the title height with a 40vw size limit to protect the mobile layout.

## Current content

Both introductions are justified with their last line left-aligned. The English introduction uses automatic hyphenation; at widths up to 600px it uses 15px text with normal wrapping while preserving justification and automatic hyphenation.

The introduction identifies P²D as an informal interdisciplinary academic research collaboration based at GIND, College of Social Sciences, National Taiwan University. It links each institution to its official website and uses the same content width as the following sections. The English introduction and English paragraphs in both READMEs use “GIND x College of Social Sciences based in National Taiwan University”; the Chinese introduction and Chinese README paragraphs link National Taiwan University and the College of Social Sciences without an “x” between them, retaining “x” before GIND. Members come from Taiwan, Italy, Spain and the United Kingdom. The introduction describes collaboration on cross-national research projects and papers, and the aim of informing public policy and industry, helping the world better understand Taiwan, and connecting Taiwan with the world.

The hero reads “P²D RESEARCH GROUP @ NATIONAL TAIWAN UNIVERSITY”. Its English introduction uses one sentence, listing the methods before the research topics. Fu Bell appears on the left and Royal Palm Boulevard on the right, over a continuous node-and-line network. Two staggered repeating layers fill the original SVG’s transparent left margin; a gentle central fade keeps white text readable. The decorative `.hero-network` layer covers the full banner, is hidden from assistive technology and does not participate in layout or intercept clicks. Both languages share the same background settings. Landmark illustrations use a fixed responsive box (200px desktop, 220px tablet, 240px phone); Fu Bell keeps its natural aspect ratio, is centred vertically and fades on smaller screens (.24 desktop, .22 tablet, .20 phone; palm opacity is .26/.24/.22). The original palm image retains its size, position and opacity. The bell was generated using built-in imagegen, with the official NTU visitor-center depiction as a structural reference and the existing palm drawing as a style reference. Assets are `website/assets/ntu-fu-bell-lineart.png`, `website/assets/ntu-palm-avenue-lineart.png` and `website/assets/network-field.svg`.

`website/network.js` enhances the original SVG network into independently moving nodes. It reuses the source coordinates, links, colors and circle sizes; each point chooses bounded random destinations and eases between them on its own 9–16-second schedule (11–18 seconds on phones). The base travel radius is 22px on desktop and 14px on phones, with a per-node 0.8–1.2 multiplier. Links follow the node endpoints without changing brightness or flashing. The network layer itself stays fixed. Desktop rendering is capped at 30fps and phones at 15fps. The animation pauses when the banner is offscreen or the tab is hidden, resumes without elapsed-time jumps, and shows the original static geometry when reduced motion is enabled. ResizeObserver rebuilds the graph for the banner size. The static SVG background remains available when JavaScript or source loading is unavailable. Fu Bell, palms, Logo, text and page layout remain fixed.

Member summaries within each group share grid rows on wider screens, with the original single-column flow on phones. A small 0.65rem gap separates members’ appointments from their research interests in both languages. Article titles in Research Outputs use sentence case while retaining proper nouns and abbreviations.

The team categories are Members @ National Taiwan University and International Collaborators (「研究成員 @ 台灣大學」與「國際研究成員」). There are seven displayed members: four in the NTU category and three international collaborators, with three people per desktop row and 120px circular portraits. The international members are Li Tang, Edoardo Alberto Viganò and Javier Martínez-Cantó. Li Tang and Siu Wai Chan use photos supplied by the user; Chan’s original image is stored unchanged at `website/assets/portraits/chan-siu-wai.jpg`. Available email, website and verified GitHub badges appear directly below each name, before any affiliation. All seven email links are supplied or publicly verified.

International affiliations are translated into Chinese on the Chinese page; Javier’s affiliation uses full institution names without a parenthetical abbreviation. Portraits have a pale gray ring and soft glow; portraits linked to a personal website bounce gently on hover and open that website in a new tab. Reduced-motion preferences disable the animation. A small gap separates supplied roles from research interests; summaries within each group align horizontally on wider screens. Gui Ping Liang and Stanley Lai are listed as MA students at GIND, National Taiwan University. Siu Wai Chan (陳紹威) follows Stanley Lai in the NTU category and begins a second row on desktop. Chan’s name, category, email and photo were supplied by the user. The latest user confirmation sets Chan’s role to 行政助理 / Administrative Assistant and removes the public research-interest description in both languages. No affiliation text, personal website or GitHub profile was supplied, so these are omitted.

Research Updates is a single list, with no year or theme group headings. It contains three conference notices (2026 EPSA/APSA and two 2027 presentations). No working-paper entries are currently displayed. No R&R label is displayed for Knocking on the Wrong Door.

Research Outputs is a separate section with 25 unique published journal articles from 2022–2026 by Yen-Chieh Liao, Li Tang, Edoardo Alberto Viganò and Javier Martínez-Cantó. Shared papers appear once. See PUBLICATION-SOURCES.md for citation metadata and verification links. Uses journal issue years when assigned, otherwise formal online-publication years.

No private donation record or original source proposal is included.

Research Projects shows each of the four themes as a heading and a single paragraph with the supplied project name, summary, methods and relevant support or application note. Each paragraph spans the full section width. The bilingual summaries expand the source proposals’ research questions, data and methods while preserving formal project names and current funding or application notes. All four formal project titles appear in bold italics without label prefixes in both languages. Chinese and English project paragraphs and formal names are justified at all widths, with their last line left-aligned. English body copy uses automatic hyphenation. On screens up to 600px, the justified English introduction and project paragraphs use 15px text with normal line wrapping, while retaining automatic hyphenation; formal names also allow automatic hyphenation. Wider screens retain the original typography and manual hyphenation for English formal names. The second credits University of Birmingham School of Government and Department of Economics research funds. The third describes ongoing research and displays only “Application in progress” for the application note. The fourth credits the user-supplied IDAS Internship Fund name for research assistant internship support. Relevant funding and application notes appear at the end of the corresponding project paragraphs; the Indigenous representation project omits its funding note in Chinese while retaining the user-supplied NSTC 2027–2029 note in English. There are no expandable bars.

The final “Supported by” section (「研究獎助」 in Chinese) displays the official NSTC, University of Birmingham, National Taiwan University, College of Social Sciences and Graduate Institute of National Development logos on white. A short bilingual note thanks the institutions for supporting research and academic exchange. Each logo keeps its original colour and aspect ratio, with individual widths for visual balance. The Birmingham mark uses a 210px display width to give its crest and wordmark comparable visual weight to the longer adjacent logos. The institute mark is the current black bilingual logo from its official website, displayed at 260px to match the university and college logo widths while preserving its original aspect ratio. The College of Social Sciences uses its current official bilingual header logo at 260px, next to the existing university logo. The five logos use two columns on wider screens, with the final institute mark centered across both columns, and one column on phones. On screens up to 600px, logo rows have an 80px minimum height instead of the desktop 96px to reduce vertical spacing without changing logo sizes. All link to the institutions’ official websites. Original assets and source URLs are documented in CONTENT-SOURCES.md.

## Analytics

Google Analytics 4 measures the published `ppd-ntu.github.io` website in both languages. The P²D Website stream uses Measurement ID `G-SN1NLSL2HJ` and the Google tag generated for that stream, `GTM-MRVTHXJL`. `website/analytics.js` loads once, after the page title is translated, and excludes localhost and other preview hostnames. Initial pageviews are handled by the Google tag; no additional manual pageview is sent. Google signals and ad personalization are disabled in the on-page settings.

The implementation follows the [Google tag installation guide](https://developers.google.com/tag-platform/gtagjs). View visits in the P²D property in Google Analytics, including Realtime and Pages and screens.

## Source files

The handbook is maintained separately in the PPD-Handbook Dropbox/Overleaf project as editable Chinese and English LaTeX sources. The homepage provides one “成員工作手冊 / Members’ Handbook” link to the handbook and editions page. Chinese and English PDF downloads are available on that page; the homepage no longer has separate PDF links. The former full-text website edition and its JSON source/build workflow remain retired. The contact section routes collaboration and other administrative enquiries to Administrative Assistant Siu Wai Chan (陳紹威), `chansw11559@gmail.com`.

- Chinese copy: `website/site-content.js`
- English copy: `website/site-content.en.js`
- Page structure and rendering: `website/index.html`, `website/app.js`
- Styles: `website/styles.css`, `website/portraits.css`, `website/brand-theme.css`
- Original brand assets and member photos: `website/assets/`

Changes to `website/` on `main` trigger the GitHub Pages deployment. The workflow can also be run manually from GitHub Actions.
