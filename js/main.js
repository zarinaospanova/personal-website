(function () {
  'use strict';

  /* ===== Settings: change these two values before publishing ===== */
  var CONFIG = {
    email: 'YOUR_PUBLIC_EMAIL@example.com',          // public email shown via the contact form
    github: 'https://github.com/YOUR_GITHUB_USERNAME' // your GitHub profile
  };

  var SUPPORTED = ['kk', 'ru', 'en', 'zh'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'site-lang';
  var currentLang = DEFAULT_LANG;
  var activeErrors = {}; // field id -> translation key, so errors re-translate on language change

  function lookup(obj, path) {
    return path.split('.').reduce(function (o, k) {
      return o && o[k] !== undefined ? o[k] : undefined;
    }, obj);
  }

  function t(key) {
    var v = lookup(window.I18N[currentLang], key);
    if (v === undefined) {
      v = lookup(window.I18N[DEFAULT_LANG], key);
      if (window.console) console.warn('Missing translation:', currentLang, key);
    }
    return v === undefined ? '' : v;
  }

  function readStoredLang() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked: ignore */ }
  }

  function pickInitialLang() {
    var param = new URLSearchParams(window.location.search).get('lang');
    if (SUPPORTED.indexOf(param) !== -1) return param;
    var stored = readStoredLang();
    if (SUPPORTED.indexOf(stored) !== -1) return stored;
    var nav = (navigator.language || '').slice(0, 2).toLowerCase();
    if (nav === 'kk' || nav === 'ru' || nav === 'zh') return nav;
    return DEFAULT_LANG;
  }

  function renderList(id, items, renderItem) {
    var list = document.getElementById(id);
    if (!list) return;
    list.textContent = '';
    items.forEach(function (item) { list.appendChild(renderItem(item)); });
  }

  function textLi(text) {
    var li = document.createElement('li');
    li.textContent = text;
    return li;
  }

  function courseLi(course) {
    var li = document.createElement('li');
    li.className = 'card';
    var h = document.createElement('h3');
    h.textContent = course.name;
    var p = document.createElement('p');
    p.textContent = course.desc;
    li.appendChild(h);
    li.appendChild(p);
    return li;
  }

  function jobLi(job) {
    var li = document.createElement('li');
    var meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = job.period;
    var h = document.createElement('h3');
    h.textContent = job.role;
    var org = document.createElement('p');
    org.textContent = job.company;
    li.appendChild(meta);
    li.appendChild(h);
    li.appendChild(org);
    if (job.desc) {
      var d = document.createElement('p');
      d.className = 'muted';
      d.textContent = job.desc;
      li.appendChild(d);
    }
    return li;
  }

  function applyLang(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : DEFAULT_LANG;
    var root = document.documentElement;
    root.lang = currentLang;

    document.title = t('meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    renderList('experience-list', t('experience.items'), jobLi);
    renderList('course-list', t('courses.items'), courseLi);
    renderList('hobby-list', t('interests.hobbies'), textLi);
    renderList('achievement-list', t('interests.achievements'), textLi);
    renderList('activity-list', t('interests.activities'), textLi);

    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    });

    Object.keys(activeErrors).forEach(function (fieldId) {
      document.getElementById(fieldId + '-error').textContent = t(activeErrors[fieldId]);
    });
    var status = document.getElementById('form-status');
    if (status && status.dataset.key) status.textContent = t(status.dataset.key);

    storeLang(currentLang);
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', currentLang);
      window.history.replaceState(null, '', url);
    } catch (e) { /* old browser: ignore */ }
  }

  /* ===== Contact form: validate, then open the visitor's email app ===== */
  function setError(fieldId, key) {
    var input = document.getElementById(fieldId);
    var out = document.getElementById(fieldId + '-error');
    if (key) {
      activeErrors[fieldId] = key;
      input.setAttribute('aria-invalid', 'true');
      out.textContent = t(key);
    } else {
      delete activeErrors[fieldId];
      input.removeAttribute('aria-invalid');
      out.textContent = '';
    }
  }

  function initForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      setError('f-name', name ? null : 'contact.errName');
      setError('f-email', emailOk ? null : 'contact.errEmail');
      setError('f-message', message.length >= 10 ? null : 'contact.errMessage');

      var status = document.getElementById('form-status');
      if (Object.keys(activeErrors).length) {
        status.textContent = '';
        delete status.dataset.key;
        document.getElementById(Object.keys(activeErrors)[0]).focus();
        return;
      }
      status.dataset.key = 'contact.success';
      status.textContent = t('contact.success');
      var body = message + '\n\n— ' + name + ' (' + email + ')';
      window.location.href = 'mailto:' + CONFIG.email +
        '?subject=' + encodeURIComponent(t('contact.subject')) +
        '&body=' + encodeURIComponent(body);
    });
  }

  /* ===== Mobile menu ===== */
  function initMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        toggle.focus();
      }
    });
  }

  /* ===== Gentle reveal animation (skipped if the user prefers reduced motion) ===== */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.I18N) {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    document.getElementById('github-link').href = CONFIG.github;
    document.getElementById('year').textContent = String(new Date().getFullYear());
    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      btn.addEventListener('click', function () { applyLang(btn.getAttribute('data-lang')); });
    });
    applyLang(pickInitialLang());
    initForm();
    initMenu();
    initReveal();
  });
})();
