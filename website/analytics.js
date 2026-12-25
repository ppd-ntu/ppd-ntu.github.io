'use strict';

(() => {
  // P²D GA4 stream: G-SN1NLSL2HJ. Only measure the published website.
  if (window.location.hostname !== 'ppd-ntu.github.io' || document.getElementById('ppd-google-tag')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // This deferred file runs after app.js sets the Chinese or English page title.
  window.gtag('set', {
    page_title: document.title,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  window.gtag('js', new Date());

  // Use the Google tag generated for this stream; it sends the initial pageview.
  const tag = document.createElement('script');
  tag.id = 'ppd-google-tag';
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-MRVTHXJL';
  document.head.appendChild(tag);
})();
