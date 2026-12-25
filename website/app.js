'use strict';

(() => {
  const english = new URLSearchParams(window.location.search).get('lang') === 'en';
  const content = (english ? window.PPD_CONTENT_EN : window.PPD_CONTENT) || window.PPD_CONTENT || {};
  const labels = {
    details: '研究問題與方法', readMore: '閱讀完整內容', personalPage: '個人頁面', defaultGroup: '研究成員',
    ...content.labels
  };
  document.documentElement.lang = english ? 'en' : 'zh-Hant';
  const languageLink = document.querySelector('#language-switch');
  languageLink.textContent = english ? '中文' : 'English';
  languageLink.href = (english ? '?' : '?lang=en') + window.location.hash;
  languageLink.setAttribute('aria-label', english ? '切換為中文' : 'Switch to English');
  languageLink.lang = english ? 'zh-Hant' : 'en';
  if (english) {
    const translations = {
      '#hero-title': 'Politics, Policy and Data Research Group',
      '#about-title': 'Questions, data, and shared inquiry.',
      '#about-statement': 'Politics raises questions. Policy connects ideas. Data opens new ways to explore.',
      '#research .section-intro': 'Research questions that connect political phenomena, data, and methods.',
      '#publications-title': 'Research Updates',
      '.research-copy > p:not(.eyebrow)': 'Conference presentations and research by our members. Visit their personal websites for full publication lists.',
      '#team-title': 'People behind the research.',
      '.team-copy > p:not(.eyebrow)': 'Meet the members and international collaborators of P²D.',
      '#contact-title': 'Start a conversation.'
    };
    for (const [selector, text] of Object.entries(translations)) document.querySelector(selector).textContent = text;
    for (const [hash, text] of Object.entries({'#about':'About P²D','#research':'Research Projects','#team':'Team','#contact':'Contact','#main':'Back to top'})) {
      document.querySelectorAll('a[href="' + hash + '"]').forEach(link => {
        if (!link.classList.contains('skip-link')) link.textContent = text;
      });
    }
    document.querySelector('.skip-link').textContent = 'Skip to main content';
    document.querySelector('#research .eyebrow').textContent = 'RESEARCH';
    document.querySelector('.menu-toggle').childNodes[0].nodeValue = 'Menu ';
    document.querySelector('.art-caption').textContent = 'Questions, research, and dialogue.';
    document.querySelectorAll('.about-text > .link-text').forEach(link => link.textContent = 'P²D on GitHub');
  }
  const menu = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');

  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    menu.querySelector('span').textContent = '＋';
    mobileNav.hidden = true;
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.querySelector('span').textContent = open ? '－' : '＋';
    mobileNav.hidden = !open;
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 801px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });

  const setText = (selector, text) => {
    if (typeof text === 'string') document.querySelector(selector).textContent = text;
  };
  if (content.title) document.title = content.title;
  if (content.description) document.querySelector('meta[name="description"]').content = content.description;
  document.querySelector('#preview-notice').hidden = content.preview === false;
  setText('#hero-intro', content.heroIntro);
  setText('#about-description', content.aboutDescription);
  setText('#about-note', content.aboutNote);
  setText('#year', new Date().getFullYear().toString());

  // Treat content as text, and allow only standard public web or email links.
  const safeUrl = value => {
    try {
      const url = new URL(value);
      return ['https:', 'http:', 'mailto:'].includes(url.protocol) ? url.href : null;
    } catch { return null; }
  };
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const externalLink = (text, value, className = 'link-text') => {
    const url = safeUrl(value);
    if (!url) return null;
    const link = element('a', className, text);
    link.href = url;
    if (!url.startsWith('mailto:')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    return link;
  };

  if (content.topics?.length) {
    const topics = document.querySelector('#topics');
    topics.replaceChildren(...content.topics.map(topic => {
      const article = element('article', 'topic-item');
      const icon = element('span', 'topic-icon', '◎');
      icon.setAttribute('aria-hidden', 'true');
      article.append(icon, element('h3', '', topic.title), element('p', '', topic.description));
      if (topic.pending) article.classList.add('topic-pending');
      if (topic.question || topic.methods) {
        const details = element('details', 'topic-details');
        details.append(element('summary', '', labels.details));
        if (topic.question) details.append(element('p', '', topic.question));
        if (topic.methods) details.append(element('p', 'topic-methods', topic.methods));
        article.append(details);
      }
      return article;
    }));
  }

  if (content.research?.length) {
    document.querySelector('#research-list').replaceChildren(...content.research.map(item => {
      const row = element('article', 'research-row');
      const details = element('div');
      details.append(element('h3', '', item.title), element('p', '', item.description));
      const link = externalLink(labels.readMore, item.url);
      if (link) details.append(link);
      row.append(element('span', 'research-type', item.type || '研究'), details);
      return row;
    }));
  }

  if (content.members?.length) {
    const team = document.querySelector('#team-content');
    team.className = 'member-list';
    const renderMember = person => {
      const member = element('article', 'member');
      if (person.photo && /^(assets\/)[a-zA-Z0-9_./-]+$/.test(person.photo)) {
        const portrait = element('img', 'member-portrait');
        portrait.src = person.photo;
        portrait.alt = person.name;
        portrait.loading = 'lazy';
        portrait.width = 352;
        portrait.height = 352;
        if (person.photoPosition) portrait.style.objectPosition = person.photoPosition;
        member.append(portrait);
      } else {
        const placeholder = element('div', 'member-portrait-placeholder', person.name.slice(0, 1));
        placeholder.setAttribute('aria-hidden', 'true');
        member.append(placeholder);
      }
      const info = element('div', 'member-info');
      info.append(element('h4', '', english && person.englishName ? person.englishName : person.name));
      if (person.englishName) info.append(element('p', 'member-english', english ? person.name : person.englishName));
      info.append(element('p', 'member-role', person.role), element('p', 'member-interests', person.interests));
      const link = externalLink(labels.personalPage, person.url);
      if (link) info.append(link);
      member.append(info);
      return member;
    };
    const groups = [...new Set(content.members.map(person => person.group || labels.defaultGroup))];
    team.replaceChildren(...groups.map(group => {
      const section = element('section', 'member-category');
      const heading = element('h3', 'member-category-title', group);
      const grid = element('div', 'member-grid');
      grid.append(...content.members.filter(person => (person.group || labels.defaultGroup) === group).map(renderMember));
      section.append(heading, grid);
      return section;
    }));
  }

  if (content.contact) {
    setText('#contact-description', content.contact.description);
    const link = document.querySelector('#contact-link');
    const url = safeUrl(content.contact.url);
    if (url) {
      link.href = url;
      if (url.startsWith('mailto:')) {
        link.removeAttribute('target');
        link.removeAttribute('rel');
      }
      setText('#contact-link', content.contact.label);
    }
  }
})();
