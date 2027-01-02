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
  const updateLanguageHref = () => {
    languageLink.href = (english ? '?' : '?lang=en') + window.location.hash;
  };
  updateLanguageHref();
  window.addEventListener('hashchange', updateLanguageHref);
  languageLink.setAttribute('aria-label', english ? '切換為中文' : 'Switch to English');
  languageLink.lang = english ? 'zh-Hant' : 'en';
  document.querySelectorAll('[data-handbook-link]').forEach(link => {
    link.href = 'handbook.html' + (english ? '?lang=en' : '');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.title = english ? 'Opens in a new tab' : '另開新分頁';
  });
  if (english) {
    document.querySelectorAll('[data-handbook-nav]').forEach(link => {
      (link.querySelector('.nav-label') || link).textContent = 'Handbook';
    });
    const translations = {
      '#hero-title': 'Politics, Policy and Data Research Group',
      '#about-title': 'About P²D',
      '#about-handbook-link': 'Members’ Handbook',
      '#publications-title': 'Research Updates',
      '.research-copy > p:not(.eyebrow)': 'Conference presentations and research updates for 2025–2027.',
      '#outputs-title': 'Research Outputs',
      '#outputs-intro': 'Published articles by Yen-Chieh Liao, Li Tang, Edoardo Alberto Viganò, and Javier Martínez-Cantó, 2022–2026.',
      '#team-title': 'Research Members',
      '#contact-title': 'Contact',
      '#funding-title': 'Supported by',
      '#funding-note': 'We thank the following institutions for supporting our research and academic exchange.'
    };
    for (const [selector, text] of Object.entries(translations)) {
      const target = document.querySelector(selector);
      if (target) target.textContent = text;
    }
    for (const [hash, text] of Object.entries({'#about':'About P²D','#research':'Projects','#publications':'Research Updates','#research-outputs':'Outputs','#team':'Team','#contact':'Contact','#funding':'Supported by','#main':'Back to top'})) {
      document.querySelectorAll('a[href="' + hash + '"]').forEach(link => {
        if (!link.classList.contains('skip-link')) (link.querySelector('.nav-label') || link).textContent = text;
      });
    }
    document.querySelector('.skip-link').textContent = 'Skip to main content';
    document.querySelector('.menu-toggle').childNodes[0].nodeValue = 'Menu ';
    document.querySelector('#about-github-link').textContent = 'P²D on GitHub';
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
  window.matchMedia('(min-width: 1051px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });

  const setText = (selector, text) => {
    const target = document.querySelector(selector);
    if (target && typeof text === 'string') target.textContent = text;
  };
  if (content.title) document.title = content.title;
  if (content.description) document.querySelector('meta[name="description"]').content = content.description;
  document.querySelector('#preview-notice').hidden = content.preview === false;
  setText('#hero-intro', content.heroIntro);
  setText('#about-description', content.aboutDescription);
  setText('#about-note', content.aboutNote);
  document.querySelector('#about-note').hidden = !content.aboutNote;
  setText('#year', new Date().getFullYear().toString());

  // Match the Chinese mark to the title itself, including when the title wraps.
  if (!english) {
    const heroTitle = document.querySelector('#hero-title');
    const heroRow = document.querySelector('.hero-title-row');
    const alignHeroMark = () => {
      const height = heroTitle.getBoundingClientRect().height;
      if (height > 0) heroRow.style.setProperty('--hero-title-height', `${height}px`);
    };
    alignHeroMark();
    if ('ResizeObserver' in window) {
      new ResizeObserver(alignHeroMark).observe(heroTitle);
    } else {
      window.addEventListener('resize', alignHeroMark);
    }
  }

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

  if (content.aboutDescriptionParts?.length) {
    document.querySelector('#about-description').replaceChildren(...content.aboutDescriptionParts.map(part =>
      typeof part === 'string' ? document.createTextNode(part) :
        externalLink(part.text, part.url, 'inline-link') || document.createTextNode(part.text)
    ));
  }

  const memberBadge = (label, url, type) => {
    const link = externalLink('', url, 'member-badge');
    if (!link) return null;
    link.title = label;
    link.setAttribute('aria-label', label);
    const ns = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(ns, 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    icon.classList.add('member-badge-icon');
    const shape = (tag, attributes) => {
      const node = document.createElementNS(ns, tag);
      for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
      icon.append(node);
    };
    if (type === 'github') {
      shape('path', {d:'M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.6 6.4-7A5.4 5.4 0 0 0 19 4.8a5.1 5.1 0 0 0-.1-3.7S17.7.7 15 2.5a13.4 13.4 0 0 0-7 0C5.3.7 4.1 1.1 4.1 1.1A5.1 5.1 0 0 0 4 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22'});
    } else if (type === 'email') {
      shape('rect', {x:'3',y:'5',width:'18',height:'14',rx:'2'});
      shape('path', {d:'m3 6 9 7 9-7'});
    } else {
      shape('circle', {cx:'12',cy:'12',r:'9'});
      shape('ellipse', {cx:'12',cy:'12',rx:'4',ry:'9'});
      shape('path', {d:'M3 12h18'});
    }
    link.append(icon);
    return link;
  };

  if (content.topics?.length) {
    const topics = document.querySelector('#topics');
    topics.replaceChildren(...content.topics.map(topic => {
      const article = element('article', 'topic-item');
      const description = [topic.description, topic.methods].filter(Boolean).join(' ');
      const paragraph = element('p');
      if (topic.projectTitle) {
        const projectLabel = topic.projectLabel ?? (english ? 'Research project' : '研究計畫');
        const projectName = (projectLabel ? projectLabel + (english ? ': ' : '：') : '') + topic.projectTitle;
        const projectTitle = element(topic.projectTitleItalic ? 'em' : 'strong', 'project-name', projectName);
        if (!english && topic.projectTitle === '原住民政治菁英之代表宣稱、分配政治與身分邊界政治') {
          projectTitle.replaceChildren(document.createTextNode(projectName.slice(0, -2)), element('span', 'project-name-ending', projectName.slice(-2)));
        }
        paragraph.append(projectTitle, document.createTextNode(' '));
      }
      paragraph.append(document.createTextNode(description));
      if (topic.support) paragraph.append(document.createTextNode(' ' + topic.support));
      if (topic.application) paragraph.append(document.createTextNode(' ' + topic.application));
      article.append(element('h3', '', topic.title), paragraph);
      if (topic.pending) article.classList.add('topic-pending');
      return article;
    }));
  }

  if (content.research?.length) {
    const entries = [];
    for (const item of content.research) {
      const row = element('article', 'research-row');
      const details = element('div');
      details.append(element('h3', '', item.title), element('p', '', item.description));
      const link = externalLink(labels.readMore, item.url);
      if (link) details.append(link);
      row.append(details);
      entries.push(row);
    }
    document.querySelector('#research-list').replaceChildren(...entries);
  }

  if (content.workingPapers?.length) {
    const papers = content.workingPapers.flatMap(group => group.papers);
    const entries = papers.map((paper, index) => {
        const item = element('article', 'research-row working-paper');
        if (index === 0) item.id = 'working-papers';
        const title = element('h3');
        title.append((!english && externalLink(paper.title, paper.url, 'paper-title-link')) || document.createTextNode(paper.title));
        item.append(title);
        if (!english) return item;
        const metadata = element('p', 'working-paper-meta');
        metadata.append(document.createTextNode('(with '));
        paper.coauthors.forEach((author, index) => {
          if (index) metadata.append(document.createTextNode(index === paper.coauthors.length - 1 ? ' and ' : ', '));
          metadata.append(externalLink(author.name, author.url) || document.createTextNode(author.name));
        });
        metadata.append(document.createTextNode(')'));
        if (paper.status) {
          metadata.append(document.createTextNode(' · '));
          const status = externalLink('', paper.url, 'paper-status') || element('span', 'paper-status');
          const emphasis = element('em');
          emphasis.append(element('strong', '', paper.status));
          status.append(emphasis);
          metadata.append(status);
        }
        item.append(metadata);
        if (paper.links?.length) {
          const resources = element('p', 'working-paper-resources');
          for (const resource of paper.links) {
            const link = externalLink(resource.label, resource.url);
            if (link) resources.append(link);
          }
          if (resources.childElementCount) item.append(resources);
        }
        return item;
    });
    document.querySelector('#research-list').append(...entries);
  }

  if (content.publications?.length) {
    document.querySelector('#outputs-list').replaceChildren(...content.publications.map(paper => {
      const row = element('article', 'publication-row');
      const heading = element('h3');
      const title = (!english && paper.titleZh) || paper.title;
      heading.append(externalLink(title, paper.url, 'publication-title-link') || document.createTextNode(title));
      const authors = element('p', 'publication-authors', paper.authors.join(', '));
      const citation = element('p', 'publication-citation');
      citation.append(document.createTextNode(paper.year + ' · '), element('em', '', paper.venue));
      if (paper.citation) citation.append(document.createTextNode(' ' + paper.citation));
      row.append(heading, authors, citation);
      return row;
    }));
  }

  if (content.members?.length) {
    const team = document.querySelector('#team-content');
    team.className = 'member-list';
    const renderMember = person => {
      const member = element('article', 'member');
      const displayName = english && person.englishName ? person.englishName : person.name;
      let portrait;
      if (person.photo && /^(assets\/)[a-zA-Z0-9_./-]+$/.test(person.photo)) {
        portrait = element('img', 'member-portrait');
        portrait.src = person.photo;
        portrait.alt = displayName;
        portrait.loading = 'lazy';
        portrait.width = 352;
        portrait.height = 352;
        if (person.photoPosition) portrait.style.objectPosition = person.photoPosition;
      } else {
        portrait = element('div', 'member-portrait-placeholder', person.name.slice(0, 1));
        portrait.setAttribute('aria-hidden', 'true');
      }
      const portraitLink = externalLink('', person.url, 'member-portrait-link');
      if (portraitLink) {
        portraitLink.setAttribute('aria-label', english ? displayName + ' — personal website (opens in a new tab)' : '個人網站：' + displayName + '（另開新分頁）');
        portraitLink.append(portrait);
        member.append(portraitLink);
      } else {
        member.append(portrait);
      }
      const info = element('div', 'member-info' + (person.interestsSpacing === 'none' ? ' member-info-compact' : ''));
      info.append(element('h4', '', english && person.englishName ? person.englishName : person.name));
      if (person.englishName) info.append(element('p', 'member-english', english ? person.name : person.englishName));
      const badges = element('div', 'member-links');
      const websiteBadge = memberBadge((english ? 'Website' : '網站') + ' — ' + displayName, person.url, 'website');
      if (person.email) {
        const emailBadge = memberBadge('Email — ' + displayName, 'mailto:' + person.email, 'email');
        if (emailBadge) badges.append(emailBadge);
      }
      if (websiteBadge) badges.append(websiteBadge);
      if (person.github) {
        const githubBadge = memberBadge('GitHub — ' + displayName, person.github, 'github');
        if (githubBadge) badges.append(githubBadge);
      }
      if (badges.childElementCount) info.append(badges);
      const interestsClass = 'member-interests' + (person.interestsSpacing === 'one-line' ? ' member-interests-one-line' : person.interestsSpacing === 'two-lines' ? ' member-interests-spaced' : '');
      info.append(element('p', 'member-role', person.role), element('p', interestsClass, person.interests));
      member.append(info);
      return member;
    };
    const groups = [...new Set(content.members.map(person => person.group || labels.defaultGroup))];
    team.replaceChildren(...groups.map(group => {
      const section = element('section', 'member-category');
      if (group === '國際研究成員' || group === 'International Collaborators') section.classList.add('member-category-international');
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
