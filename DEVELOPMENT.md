# Website development

The website source and bilingual introduction are maintained at https://github.com/ppd-ntu/ppd-ntu.github.io . GitHub Pages publishes the `website/` directory using the Deploy PPD website workflow.

## Preview

Run from this folder:

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory website
```

Open http://127.0.0.1:8080/ . Use the language switch or add `?lang=en` for English.

## Current content

The introduction identifies P²D as an informal research group based at GIND, College of Social Sciences, National Taiwan University, and links each institution to its official website. Collaborators are in Taiwan, Italy, Spain and the United Kingdom. The hero reads “P²D RESEARCH GROUP @ NTU” and uses a faint, transparent line drawing inspired by NTU’s Royal Palm Boulevard. It sits on the right, with its top and bottom aligned to the full adjacent copy block, from the eyebrow to the introduction. A horizontal-only 1.35× stretch extends the artwork. It is then shifted left toward the copy by 64px on desktop, 32px on tablet and 16px on mobile, preserving its width and vertical alignment. Shared padding variables keep this alignment responsive without changing text or logo placement; slight overscan removes transparent image margins. Both languages share this styling. The transparent PNG in `website/assets/ntu-palm-avenue-lineart.png` was generated for this website with imagegen.

The team categories are parallel: Taiwan Research Members and International Research Members. There are six displayed members, with three people per desktop row and 120px circular portraits. The international members are Li Tang, Edoardo Alberto Viganò and Javier Martínez-Cantó. Li Tang uses the photo supplied by the user. Email, website and verified GitHub badges appear directly below each name, before the affiliation. All six Email links are supplied or publicly verified.

International affiliations are translated into Chinese on the Chinese page; Javier’s affiliation uses full institution names without a parenthetical abbreviation. Portraits have a pale gray ring and soft glow, bounce gently on hover and open the member’s website in a new tab. Reduced-motion preferences disable the animation. Li Tang and Edoardo’s interest paragraphs each have one line of extra space above them in both languages.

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
