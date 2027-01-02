'use strict';

(() => {
  const english = new URLSearchParams(window.location.search).get('lang') === 'en';
  const lang = english ? 'en' : 'zh';
  const copy = english ? {
    skip: 'Skip to main content', team: 'Team', updates: 'Research Updates', outputs: 'Outputs',
    projects: 'Projects', handbook: 'Handbook', contact: 'Contact', support: 'Supported by', menu: 'Menu',
    title: 'Research Collaboration Handbook',
    description: 'Practical guidance for P²D members and collaborators. Read the handbook in Chinese or English in a new tab, view release notes and find previous editions.',
    latest: 'Latest edition', current: 'Current version', changes: 'In this edition',
    downloadZh: 'Read Chinese PDF', downloadEn: 'Read English PDF',
    archiveZh: 'Chinese PDF', archiveEn: 'English PDF', history: 'Previous editions',
    historyIntro: 'Previous editions remain available for reference. Please use the latest edition when starting a new collaboration.',
    feedback: 'For corrections or suggestions, contact:',
    unavailable: 'The version list could not be refreshed. The latest PDF links above remain available.',
    fallbackNotes: ["Explains the aims of just, fair and transparent collaboration and support for early-career researcher development, and updates the subtitle and UCD reference.", "Revises the wording in both languages and uses Taiwanese terminology in the Chinese edition.", "Defines authorship through substantive contribution, review and approval, and accountability; explains author order and dispute resolution; places references on the final page.", "Thickens the light grey borders around member photographs in both editions."]
  } : {
    skip: '跳到主要內容', team: '團隊', updates: '研究動態', outputs: '研究成果', projects: '研究計畫',
    handbook: '手冊', contact: '聯絡', support: '研究獎助', menu: '選單', title: '研究合作手冊',
    description: '供 P²D 成員與合作夥伴參考的研究合作指引。可在新分頁閱讀中英文 PDF，並查閱更新說明與歷史版本。',
    latest: '最新版本', current: '目前版本', changes: '本版更新', downloadZh: '閱讀中文 PDF',
    downloadEn: 'Read English PDF', archiveZh: '中文 PDF', archiveEn: 'English PDF', history: '歷史版本',
    historyIntro: '舊版保留供查閱；開始新的合作時，請使用上方最新版本。',
    feedback: '更正與建議請聯繫行政窗口：', unavailable: '版本列表暫時無法更新，仍可使用上方連結閱讀最新 PDF。',
    fallbackNotes: ["說明公正、公平、透明合作及協助職涯初期研究者發展的目的，更新副標與 UCD 參考說明。", "修整中英文措辭；中文採臺灣慣用語。", "以實質貢獻、審閱核准及責任界定共同作者資格，說明作者排序與爭議處理，參考文獻統一置於末頁。", "中英文成員照片改用較粗的淺灰框線。"]
  };
  document.documentElement.lang = english ? 'en' : 'zh-Hant';
  document.title = english ? 'Handbook and editions | P²D' : '研究合作手冊與版本｜P²D';
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const text = copy[node.dataset.i18n];
    if (typeof text === 'string') node.textContent = text;
  });
  document.querySelectorAll('[data-home-section]').forEach(link => {
    link.href = 'index.html' + (english ? '?lang=en' : '') + '#' + link.dataset.homeSection;
  });
  document.querySelectorAll('[data-home-link]').forEach(link => {
    link.href = 'index.html' + (english ? '?lang=en' : '');
    link.setAttribute('aria-label', english ? 'P²D home' : 'P²D 首頁');
  });
  document.querySelectorAll('[data-handbook-link]').forEach(link => {
    link.href = 'handbook.html' + (english ? '?lang=en' : '');
  });
  document.querySelector('[data-nav-label]').setAttribute('aria-label', english ? 'Main menu' : '主選單');
  const languageLink = document.querySelector('#language-switch');
  const updateLanguageLink = () => {
    languageLink.href = 'handbook.html' + (english ? '' : '?lang=en') + window.location.hash;
  };
  languageLink.textContent = english ? '中文' : 'English';
  languageLink.lang = english ? 'zh-Hant' : 'en';
  languageLink.setAttribute('aria-label', english ? '切換為中文' : 'Switch to English');
  updateLanguageLink();
  window.addEventListener('hashchange', updateLanguageLink);
  document.querySelector('#year').textContent = String(new Date().getFullYear());

  const menu = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const symbol = document.querySelector('[data-menu-symbol]');
  mobileNav.setAttribute('aria-label', english ? 'Mobile menu' : '行動版選單');
  const closeMenu = () => {
    menu.setAttribute('aria-expanded', 'false');
    symbol.textContent = '＋';
    mobileNav.hidden = true;
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    symbol.textContent = open ? '－' : '＋';
    mobileNav.hidden = !open;
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 1051px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  };
  const formatDate = value => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Invalid release date');
    const date = new Date(value + 'T12:00:00Z');
    if (Number.isNaN(date.getTime())) throw new Error('Invalid release date');
    return new Intl.DateTimeFormat(english ? 'en-GB' : 'zh-TW', {year: 'numeric', month: english ? 'long' : 'numeric', day: 'numeric', timeZone: 'UTC'}).format(date);
  };
  const pageLabel = release => {
    const zh = release.files.zh.pages;
    const en = release.files.en.pages;
    return zh === en ? (english ? `${zh} pages in each language` : `每份 ${zh} 頁`)
      : (english ? `Chinese: ${zh} pages · English: ${en} pages` : `中文 ${zh} 頁 · 英文 ${en} 頁`);
  };
  const fileHref = file => {
    if (!/^files\/(?:handbook\/v\d+(?:\.\d+)*\/)?ppd-handbook-(?:zh|en)\.pdf$/.test(file.path)) throw new Error('Invalid PDF path');
    if (!/^[a-f0-9]{64}$/.test(file.sha256)) throw new Error('Invalid PDF hash');
    if (!Number.isInteger(file.pages) || file.pages < 1) throw new Error('Invalid PDF page count');
    return file.path + '?v=' + file.sha256.slice(0, 10);
  };
  const pdfLink = (release, fileLang, latest) => {
    const file = release.files[fileLang];
    const text = latest ? (fileLang === 'zh' ? copy.downloadZh : copy.downloadEn)
      : (fileLang === 'zh' ? copy.archiveZh : copy.archiveEn);
    const node = make('a', latest ? 'download-link' + (fileLang === 'en' ? ' download-link-secondary' : '') : '', text);
    node.href = fileHref(file);
    node.setAttribute('aria-label', text + (english ? ', version ' : '，版本 ') + release.version + (english ? ' (opens in a new tab)' : '（另開新分頁）'));
    node.type = 'application/pdf';
    node.hreflang = fileLang === 'zh' ? 'zh-Hant' : 'en';
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
    return node;
  };
  const renderNotes = (target, notes) => {
    target.replaceChildren(...notes.map(note => make('li', '', note)));
  };
  // Localize each static edition from its own page counts if metadata is unavailable.
  document.querySelectorAll('[data-pages-zh][data-pages-en]').forEach(node => {
    const zh = Number(node.dataset.pagesZh);
    const en = Number(node.dataset.pagesEn);
    if (Number.isInteger(zh) && zh > 0 && Number.isInteger(en) && en > 0) {
      node.textContent = pageLabel({files: {zh: {pages: zh}, en: {pages: en}}});
    }
  });
  // Keep the static PDF reading links usable when release metadata is unavailable.
  if (english) {
    document.querySelector('#latest-date').textContent = formatDate('2027-01-02');
    renderNotes(document.querySelector('#latest-notes'), copy.fallbackNotes);
    document.querySelectorAll('#release-history time').forEach(node => { node.textContent = formatDate(node.dateTime); });
    document.querySelectorAll('#release-history a').forEach(node => { node.textContent = node.hreflang === 'en' ? copy.archiveEn : copy.archiveZh; });
  }

  fetch('handbook-releases.json?v=53c765b914', {cache: 'no-cache'})
    .then(response => {
      if (!response.ok) throw new Error('Release metadata unavailable');
      return response.json();
    })
    .then(data => {
      if (!Array.isArray(data.releases) || !/^\d+(?:\.\d+)*$/.test(data.latest)) throw new Error('Invalid release metadata');
      const latest = data.releases.find(release => release.version === data.latest);
      if (!latest) throw new Error('Latest edition unavailable');
      for (const release of data.releases) {
        if (!/^\d+(?:\.\d+)*$/.test(release.version)) throw new Error('Invalid release version');
        formatDate(release.date);
        fileHref(release.files.zh);
        fileHref(release.files.en);
        if (!Array.isArray(release.notes?.[lang]) || !release.notes[lang].every(note => typeof note === 'string')) throw new Error('Invalid release notes');
      }
      document.querySelector('#latest-version').textContent = 'v' + latest.version;
      const date = document.querySelector('#latest-date');
      date.dateTime = latest.date;
      date.textContent = formatDate(latest.date);
      document.querySelector('#latest-pages').textContent = pageLabel(latest);
      document.querySelector('#latest-downloads').replaceChildren(pdfLink(latest, 'zh', true), pdfLink(latest, 'en', true));
      renderNotes(document.querySelector('#latest-notes'), latest.notes[lang]);
      const history = data.releases.filter(release => release.version !== data.latest).map(release => {
        const item = make('li');
        const article = make('article');
        article.append(make('h3', '', 'v' + release.version));
        const meta = make('p', 'release-meta');
        const time = make('time', '', formatDate(release.date));
        time.dateTime = release.date;
        meta.append(time, make('span', '', pageLabel(release)));
        const downloads = make('div', 'archive-downloads');
        downloads.append(pdfLink(release, 'zh', false), pdfLink(release, 'en', false));
        article.append(meta, downloads);
        if (release.notes[lang].length) article.append(make('p', 'archive-note', release.notes[lang].join(' ')));
        item.append(article);
        return item;
      });
      document.querySelector('#release-history').replaceChildren(...history);
    })
    .catch(() => {
      const notice = document.querySelector('#release-notice');
      notice.textContent = copy.unavailable;
      notice.hidden = false;
    });
})();
