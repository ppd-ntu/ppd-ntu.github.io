'use strict';

(() => {
  const english = new URLSearchParams(window.location.search).get('lang') === 'en';
  const lang = english ? 'en' : 'zh';
  const copy = english ? {
    skip: 'Skip to main content', team: 'Team', updates: 'Research Updates', outputs: 'Outputs',
    projects: 'Projects', handbook: 'Handbook', contact: 'Contact', support: 'Supported by', menu: 'Menu',
    title: 'Research Collaboration Handbook',
    description: 'Practical guidance for P²D members and collaborators. Download the handbook in Chinese or English, read release notes and find previous editions.',
    latest: 'Latest edition', current: 'Current version', changes: 'In this edition',
    downloadZh: 'Download Chinese PDF', downloadEn: 'Download English PDF',
    archiveZh: 'Chinese PDF', archiveEn: 'English PDF', history: 'Previous editions',
    historyIntro: 'Previous editions remain available for reference. Please use the latest edition when starting a new collaboration.',
    feedback: 'For corrections or suggestions, contact:',
    unavailable: 'The version list could not be refreshed. The latest PDF downloads above remain available.',
    fallbackNotes: ["Body text is now black.", "All cover text uses one size; the P²D logo aligns with the title and subtitle, and the NTU Graduate Institute of National Development logo is included.", "Cards with a photograph on the left and text on the right present the research interests of NTU members and the administrative assistant.", "The four research projects include updated application statuses and guidance on prioritizing data access when discussing a project with the PI.", "Guidance on proposing responsibilities, following existing contracts for working hours, and discussing authorship and multiple-paper arrangements at the start of a collaboration is expanded.", "Each analysis records the model version, date, full prompt, parameters and processing steps to support replication.", "Adds arrangements for career development, professional seminars, coursework, self-study and online training.", "Clarifies support for applications for academic exchange, scholarships and international collaboration."]
  } : {
    skip: '跳到主要內容', team: '團隊', updates: '研究動態', outputs: '研究成果', projects: '研究計畫',
    handbook: '手冊', contact: '聯絡', support: '研究獎助', menu: '選單', title: '研究合作手冊',
    description: '供 P²D 成員與合作夥伴參考的研究合作指引。這裡提供中英文 PDF、更新說明與歷史版本。',
    latest: '最新版本', current: '目前版本', changes: '本版更新', downloadZh: '下載中文 PDF',
    downloadEn: 'Download English PDF', archiveZh: '中文 PDF', archiveEn: 'English PDF', history: '歷史版本',
    historyIntro: '舊版保留供查閱；開始新的合作時，請使用上方最新版本。',
    feedback: '更正與建議請聯繫行政窗口：', unavailable: '版本列表暫時無法更新，仍可使用上方連結下載最新 PDF。',
    fallbackNotes: ["正文改為黑色。", "封面所有文字統一字級，P²D Logo 與標題、副標上下對齊，並加入臺大國發所 Logo。", "以左照右文卡片呈列臺大成員與行政助理研究興趣。", "列出四項研究計畫，更新計畫申請狀態與資料取得優先的 PI 討論原則。", "更新分工提案、依既有合約安排工時，以及合作開始時的署名與多篇文章安排。", "補充每次保留模型版本、日期、完整 prompt、參數與處理步驟，以便重現分析。", "新增職涯發展、專業研討、修課自學與線上課程培訓安排。", "補充交流、獎學金與國際合作申請的支持。"]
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
  const downloadLink = (release, fileLang, latest) => {
    const file = release.files[fileLang];
    const text = latest ? (fileLang === 'zh' ? copy.downloadZh : copy.downloadEn)
      : (fileLang === 'zh' ? copy.archiveZh : copy.archiveEn);
    const node = make('a', latest ? 'download-link' + (fileLang === 'en' ? ' download-link-secondary' : '') : '', text);
    node.href = fileHref(file);
    node.setAttribute('aria-label', text + (english ? ', version ' : '，版本 ') + release.version);
    node.type = 'application/pdf';
    node.hreflang = fileLang === 'zh' ? 'zh-Hant' : 'en';
    node.download = `ppd-handbook-${fileLang}${latest ? '' : '-v' + release.version}.pdf`;
    return node;
  };
  const renderNotes = (target, notes) => {
    target.replaceChildren(...notes.map(note => make('li', '', note)));
  };
  // Keep the static downloads usable even when the release metadata is unavailable.
  if (english) {
    document.querySelector('#latest-date').textContent = formatDate('2027-01-02');
    document.querySelector('#latest-pages').textContent = 'Chinese: 9 pages · English: 10 pages';
    renderNotes(document.querySelector('#latest-notes'), copy.fallbackNotes);
    document.querySelectorAll('#release-history time').forEach(node => { node.textContent = formatDate(node.dateTime); });
    document.querySelectorAll('#release-history .release-meta span').forEach(node => { node.textContent = '8 pages in each language'; });
    document.querySelectorAll('#release-history a').forEach(node => { node.textContent = node.hreflang === 'en' ? copy.archiveEn : copy.archiveZh; });
  }

  fetch('handbook-releases.json?v=f143acbf1f', {cache: 'no-cache'})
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
      document.querySelector('#latest-downloads').replaceChildren(downloadLink(latest, 'zh', true), downloadLink(latest, 'en', true));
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
        downloads.append(downloadLink(release, 'zh', false), downloadLink(release, 'en', false));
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
