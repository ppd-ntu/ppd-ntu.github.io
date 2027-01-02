# P²D handbook source

The public handbook is available in [Chinese](https://ppd-ntu.github.io/handbook.html) and [English](https://ppd-ntu.github.io/handbook.html?lang=en), with a PDF in each language. The first public edition is version 1.0, dated 2 January 2027.

## Edit and rebuild

1. Edit the corresponding Chinese and English fields in `content.json`. Keep section IDs and ordering parallel. Update the date and version for a new edition.
2. Run `python3 handbook/build_web.py` from the repository root. It rebuilds `website/handbook.html` and the handbook CSS/JavaScript cache references using only the Python standard library.
3. To rebuild the PDFs, run `python3 handbook/build_pdf.py`. This requires PyMuPDF and XeLaTeX with `fontspec`, `xeCJK`, `geometry`, `fancyhdr`, `enumitem`, `titlesec` and `hyperref`. The current font setup uses Fira Sans from `~/Library/Fonts` and the macOS STHeiti fonts. Generated files are placed in the ignored `handbook/build/` folder.
4. Inspect both PDFs and copy only `ppd-handbook-zh.pdf` and `ppd-handbook-en.pdf` into `website/files/`. Confirm the web and PDF copies contain the same chapter text before publishing.
5. Preview the site using the repository's normal local preview command. Check the two homepage handbook links, language switch, contents, downloads, administrative email and phone layout before committing.

The first edition was drafted and translated with AI assistance using P²D's public information. It gives practical guidance for project-level discussion rather than setting employment terms, a universal meeting schedule or funding commitments. The public website remains the source for current members, project descriptions and funding/application statuses.

## Reference

The idea of a public research-group handbook was inspired by Stefan Müller, *Handbook: Text and Policy Research Group* (October 2025), University College Dublin: <https://text-and-policy.com/files/handbook-text-and-policy-research-group.pdf>.

P²D's text was written independently for its own collaboration. No UCD logo, internal communication channel, employment arrangement or project document has been incorporated.
