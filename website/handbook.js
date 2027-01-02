'use strict';

(() => {
  const english = new URLSearchParams(window.location.search).get('lang') === 'en';
  const current = english ? 'en' : 'zh';
  const other = english ? 'zh' : 'en';
  document.documentElement.lang = english ? 'en' : 'zh-Hant';
  document.querySelector('#handbook-zh').hidden = english;
  document.querySelector('#handbook-en').hidden = !english;
  document.title = english ? 'P²D Research Collaboration Handbook' : 'P²D 研究合作手冊';
  if (english) document.querySelector('meta[name="description"]').content = 'P²D Research Collaboration Handbook: cross-national projects, data and code, large language models, coauthorship and administrative contacts.';
  const home = document.querySelector('#home-link');
  home.href = english ? './?lang=en' : './';
  home.textContent = english ? 'P²D website' : 'P²D 官網';
  document.querySelector('.brand').href = home.href;
  document.querySelector('.skip-link').textContent = english ? 'Skip to handbook' : '跳到手冊內容';
  const language = document.querySelector('#handbook-language');
  language.textContent = english ? '中文' : 'English';
  language.lang = english ? 'zh-Hant' : 'en';
  language.setAttribute('aria-label', english ? '切換為中文' : 'Switch to English');
  const updateLanguageHref = () => {
    const hash = window.location.hash.replace('#' + current + '-', '#' + other + '-');
    language.href = (english ? 'handbook.html' : 'handbook.html?lang=en') + hash;
  };
  updateLanguageHref();
  window.addEventListener('hashchange', updateLanguageHref);
  document.querySelector('#footer-home').href = home.href;
  document.querySelector('#footer-home').textContent = english ? 'Back to P²D' : '返回 P²D 官網';
})();
