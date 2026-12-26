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

Both languages use a first-person introduction, direct project summaries, plain-text navigation, a white page background and restrained heading styles. The logo, Palm Boulevard artwork, circular portraits, portrait halos and contact links are retained. Formal project names, funding and application notes, member records, conference notices and publication citations follow the supplied records. Empty introductory notes are hidden, and formal project names appear on their own line within each project paragraph. The Chinese hero mark follows the title height with a 40vw size limit to protect the mobile layout.

## Current content

The introduction identifies P²D as an informal research group based at GIND, College of Social Sciences, National Taiwan University, and links each institution to its official website. Collaborators are in Taiwan, Italy, Spain and the United Kingdom. The hero reads “P²D RESEARCH GROUP @ NTU” and uses a faint, transparent line drawing inspired by NTU’s Royal Palm Boulevard. It sits on the right, with its top and bottom aligned to the full adjacent copy block, from the eyebrow to the introduction. A horizontal-only 1.35× stretch extends the artwork. It is then shifted left toward the copy by 64px on desktop, 32px on tablet and 16px on mobile, preserving its width and vertical alignment. Shared padding variables keep this alignment responsive without changing text or logo placement; slight overscan removes transparent image margins. Both languages share this styling. The transparent PNG in `website/assets/ntu-palm-avenue-lineart.png` was generated for this website with imagegen.

The team categories are parallel: Taiwan Research Members and International Research Members. There are six displayed members, with three people per desktop row and 120px circular portraits. The international members are Li Tang, Edoardo Alberto Viganò and Javier Martínez-Cantó. Li Tang uses the photo supplied by the user. Email, website and verified GitHub badges appear directly below each name, before the affiliation. All six Email links are supplied or publicly verified.

International affiliations are translated into Chinese on the Chinese page; Javier’s affiliation uses full institution names without a parenthetical abbreviation. Portraits have a pale gray ring and soft glow, bounce gently on hover and open the member’s website in a new tab. Reduced-motion preferences disable the animation. Li Tang’s interest paragraph has one line of extra space above it in both languages. Yen-Chieh Liao and Edoardo’s interest paragraphs use compact spacing. Gui Ping Liang and Stanley Lai are listed as MA students at GIND, National Taiwan University.

Research Updates is a single list, with no year or theme group headings. It contains three conference notices (2026 EPSA/APSA and two 2027 presentations). No working-paper entries are currently displayed. No R&R label is displayed for Knocking on the Wrong Door.

Research Outputs is a separate section with 25 unique published journal articles from 2022–2026 by Yen-Chieh Liao, Li Tang, Edoardo Alberto Viganò and Javier Martínez-Cantó. Shared papers appear once. See PUBLICATION-SOURCES.md for citation metadata and verification links. Uses journal issue years when assigned, otherwise formal online-publication years.

No private donation record or original source proposal is included.

Research Projects shows each of the four themes as a heading and a single paragraph with the supplied project name, summary, methods and relevant support or application note. The first uses the NSTC project label. The second credits University of Birmingham School of Government and Department of Economics research funds. The third marks the 2027–2028 NSTC–CSIC personnel-exchange application as in progress. The fourth credits the user-supplied IDAS Internship Fund name for research assistant internship support. Project labels are set per theme. There are no expandable bars.

## Analytics

Google Analytics 4 measures the published `ppd-ntu.github.io` website in both languages. The P²D Website stream uses Measurement ID `G-SN1NLSL2HJ` and the Google tag generated for that stream, `GTM-MRVTHXJL`. `website/analytics.js` loads once, after the page title is translated, and excludes localhost and other preview hostnames. Initial pageviews are handled by the Google tag; no additional manual pageview is sent. Google signals and ad personalization are disabled in the on-page settings.

The implementation follows the [Google tag installation guide](https://developers.google.com/tag-platform/gtagjs). View visits in the P²D property in Google Analytics, including Realtime and Pages and screens.

## Source files

- Chinese copy: `website/site-content.js`
- English copy: `website/site-content.en.js`
- Page structure and rendering: `website/index.html`, `website/app.js`
- Styles: `website/styles.css`, `website/portraits.css`, `website/brand-theme.css`
- Original brand assets and member photos: `website/assets/`

Changes to `website/` on `main` trigger the GitHub Pages deployment. The workflow can also be run manually from GitHub Actions.
