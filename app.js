(() => {
  'use strict';
  const data = window.siteData;
  const translations = window.siteCopy;
  const root = document.documentElement;
  const currentPage = document.body.dataset.page || 'home';
  const pageFiles = { home: 'index.html', research: 'research.html', education: 'education.html', contact: 'contact.html' };
  const paperList = document.querySelector('#paper-list');
  const tabs = Array.from(document.querySelectorAll('[data-filter]'));
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('#main-nav');
  let filter = 'all';
  let toastTimer;
  let savedLanguage;
  try { savedLanguage = localStorage.getItem('cl-language'); } catch {}
  const queryLanguage = new URLSearchParams(location.search).get('lang');
  let language = ['en', 'zh'].includes(queryLanguage) ? queryLanguage : savedLanguage === 'zh' ? 'zh' : 'en';

  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const localize = (value) => typeof value === 'object' && value !== null ? value[language] ?? value.en : value;
  const text = (key) => translations[language][key] ?? key;
  const icon = (name) => '<i data-lucide="' + escape(name) + '" aria-hidden="true"></i>';
  const refreshIcons = () => window.lucide?.createIcons({ attrs: { 'aria-hidden': 'true' } });
  const store = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const safeHref = (value) => {
    try {
      const parsed = new URL(value, location.href);
      return ['https:', 'http:', 'mailto:', 'file:'].includes(parsed.protocol) ? escape(value) : '#';
    } catch { return '#'; }
  };
  const link = (url, label, symbol, external = false) => '<a href="' + safeHref(url) + '"' +
    (external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + icon(symbol) +
    '<span>' + escape(label) + '</span></a>';
  const title = (paper) => language === 'zh' && paper.titleZh ? paper.titleZh : paper.title;
  const subtitle = (paper) => language === 'zh' && paper.subtitleZh ? paper.subtitleZh : paper.subtitle;
  const requestUrl = (paper) => 'mailto:' + data.email + '?subject=' + encodeURIComponent('Manuscript request: ' + paper.title);

  function paperMarkup(paper, expanded) {
    let actions = '';
    if (paper.pdf) actions += link(paper.pdf, text('pdf'), 'file-text', true);
    if (paper.url) actions += link(paper.url, text(paper.linkType === 'ssrn' ? 'ssrnLink' : paper.linkType === 'doi' ? 'doiLink' : paper.linkType === 'cnki' ? 'cnkiLink' : paper.linkType === 'code' ? 'codeLink' : 'projectLink'), paper.linkType === 'code' ? 'code-2' : 'arrow-up-right', true);
    if (paper.type === 'working' && !paper.pdf && !(paper.linkType === 'ssrn' && paper.url)) actions += link(requestUrl(paper), text('request'), 'mail');
    if (paper.citation) actions += '<button type="button" data-citation="' + escape(paper.id) + '">' + icon('copy') + '<span>' + escape(text('citation')) + '</span></button>';
    return '<article class="paper-item ' + (paper.type === 'published' ? 'published' : '') + '" aria-labelledby="paper-' + escape(paper.id) + '">' +
      '<div class="paper-meta"><span class="paper-type">' + escape(text(paper.type === 'working' ? 'workingLabel' : 'publishedLabel')) + '</span>' +
      '<span class="meta-divider" aria-hidden="true">/</span><span>' + escape(localize(paper.topic)) + '</span>' +
      (paper.year ? '<span class="meta-divider" aria-hidden="true">/</span><span>' + escape(paper.year) + '</span>' : '') + '</div>' +
      '<h2 id="paper-' + escape(paper.id) + '">' + escape(title(paper)) + '</h2>' +
      (subtitle(paper) ? '<p class="paper-subtitle">' + escape(subtitle(paper)) + '</p>' : '') +
      (paper.status ? '<p class="paper-status">' + escape(localize(paper.status)) + '</p>' : '') +
      (paper.authors ? '<p class="paper-authors">' + escape(paper.authors) + '</p>' : '') +
      (paper.journal ? '<p class="paper-journal">' + escape(localize(paper.journal)) + '</p>' : '') +
      '<div class="paper-links">' + actions + '</div>' +
      (paper.description ? '<details class="paper-details" data-paper="' + escape(paper.id) + '"' + (expanded.has(paper.id) ? ' open' : '') + '><summary>' + icon('chevron-down') + escape(text('overview')) + '</summary><p>' + escape(localize(paper.description)) + '</p></details>' : '') + '</article>';
  }

  function renderFocus() {
    const list = document.querySelector('#research-interests');
    if (!list) return;
    const keys = Object.keys(translations.en).filter((key) => /^focus\d+$/.test(key))
      .sort((left, right) => Number(left.slice(5)) - Number(right.slice(5)));
    list.innerHTML = keys.map((key) => '<li>' + escape(translations[language][key] ?? translations.en[key]) + '</li>').join('');
  }

  function renderPapers() {
    if (!paperList) return;
    const expanded = new Set(Array.from(paperList.querySelectorAll('details[open]')).map((item) => item.dataset.paper));
    const papers = data.papers.filter((paper) => filter === 'all' || paper.type === filter);
    paperList.innerHTML = papers.map((paper) => paperMarkup(paper, expanded)).join('');
    tabs.forEach((tab) => {
      const selected = tab.dataset.filter === filter;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.querySelector('.tab-count').textContent = data.papers.filter((paper) => tab.dataset.filter === 'all' || paper.type === tab.dataset.filter).length;
    });
    paperList.setAttribute('aria-labelledby', 'tab-' + filter);
    document.querySelector('#research-status').textContent = papers.length + ' ' + text('selection');
    refreshIcons();
  }

  function educationMarkup() {
    return data.education.map((item) => '<article class="education-item"><p class="entry-date">' + escape(localize(item.date)) + '</p><h2>' + escape(localize(item.organization)) + '</h2><p class="degree">' + escape(localize(item.degree)) + '</p><p class="place">' + escape(localize(item.detail)) + '</p></article>').join('');
  }

  function updateThemeButton() {
    const button = document.querySelector('.theme-button');
    if (!button) return;
    const dark = root.dataset.theme === 'dark';
    button.innerHTML = icon(dark ? 'sun' : 'moon');
    button.setAttribute('aria-label', text(dark ? 'themeLight' : 'themeDark'));
    button.title = button.getAttribute('aria-label');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#171c19' : '#fcfcfb');
    refreshIcons();
  }

  function setMenu(open) {
    if (!menu || !nav) return;
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', text(open ? 'closeMenu' : 'menu'));
    menu.title = menu.getAttribute('aria-label');
    menu.innerHTML = icon(open ? 'x' : 'menu');
    refreshIcons();
  }

  function render() {
    root.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.title = currentPage === 'home' ? text('pageTitle') : text(currentPage) + ' | ' + text('name');
    document.querySelectorAll('[data-page-link]').forEach((anchor) => {
      anchor.setAttribute('href', pageFiles[anchor.dataset.pageLink] + '?lang=' + language);
    });
    nav?.querySelectorAll('[data-nav]').forEach((anchor) => {
      if (anchor.dataset.nav === currentPage) anchor.setAttribute('aria-current', 'page');
      else anchor.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = text(element.dataset.i18n); });
    document.querySelectorAll('[data-language]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    document.querySelectorAll('.copy-email').forEach((button) => { button.title = text('copyEmail'); button.setAttribute('aria-label', text('copyEmail')); });
    document.querySelector('.dialog-close')?.setAttribute('aria-label', text('close'));
    document.querySelectorAll('[data-profile-link]').forEach((anchor) => {
      const key = anchor.dataset.profileLink;
      anchor.setAttribute('href', key === 'email' ? 'mailto:' + data.email : data[key]);
    });
    renderFocus();
    renderPapers();
    if (document.querySelector('#education-list')) document.querySelector('#education-list').innerHTML = educationMarkup();
    updateThemeButton();
    setMenu(false);
    refreshIcons();
  }

  async function copy(value) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      const toast = document.querySelector('.toast');
      clearTimeout(toastTimer);
      toast.textContent = text('copied');
      toast.hidden = false;
      toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
    } catch {
      const dialog = document.querySelector('#copy-dialog');
      if (!dialog) return;
      const textarea = dialog.querySelector('textarea');
      textarea.value = value;
      dialog.showModal();
      textarea.focus();
      textarea.select();
    }
  }

  document.querySelectorAll('[data-language]').forEach((button) => button.addEventListener('click', () => {
    language = button.dataset.language;
    store('cl-language', language);
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    try { history.replaceState(null, '', url); } catch {}
    render();
  }));
  document.querySelector('.theme-button')?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store('cl-theme', root.dataset.theme);
    updateThemeButton();
  });
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => { filter = tab.dataset.filter; renderPapers(); });
    tab.addEventListener('keydown', (event) => {
      const target = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      tabs[target].focus();
      filter = tabs[target].dataset.filter;
      renderPapers();
    });
  });
  paperList?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-citation]');
    if (button) {
      const paper = data.papers.find((item) => item.id === button.dataset.citation);
      if (paper?.citation) copy(paper.citation);
    }
  });
  document.querySelector('.copy-email')?.addEventListener('click', () => copy(data.email));
  document.querySelector('.dialog-close')?.addEventListener('click', () => document.querySelector('#copy-dialog').close());
  menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav?.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
  });
  document.addEventListener('click', (event) => {
    if (menu?.getAttribute('aria-expanded') === 'true' && !event.composedPath().includes(document.querySelector('.site-header'))) setMenu(false);
  });
  window.matchMedia('(min-width: 621px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

  render();
})();
