/* =========================================================================
   MAIN — opener, navigation, dialogs, toasts, reveal animations, wiring
   ========================================================================= */
(function () {
  'use strict';

  const W = (window.Wedding = window.Wedding || {});
  const OPENED_KEY = 'mo-wedding-opened';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- UI helpers ---------------- */
  const ui = {
    toast(message, ms) {
      const region = document.getElementById('toast-region');
      // keep toasts above an open modal (modals live in the browser's top layer)
      const host = document.querySelector('dialog[open]') || document.body;
      if (region.parentElement !== host) host.appendChild(region);
      const el = document.createElement('div');
      el.className = 'toast';
      el.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-info"/></svg><span></span>';
      el.querySelector('span').textContent = message;
      region.appendChild(el);
      while (region.children.length > 2) region.firstElementChild.remove();
      setTimeout(() => {
        el.classList.add('is-leaving');
        setTimeout(() => el.remove(), 320);
      }, ms || 5200);
    },
    openDialog(dlg) {
      if (!dlg) return;
      if (typeof dlg.showModal === 'function') {
        if (!dlg.open) dlg.showModal();
      } else {
        dlg.setAttribute('open', '');
      }
    }
  };
  W.ui = ui;

  function setupDialogs() {
    document.querySelectorAll('dialog.modal').forEach((dlg) => {
      dlg.addEventListener('click', (e) => {
        if (e.target.closest('[data-close]')) { dlg.close ? dlg.close() : dlg.removeAttribute('open'); return; }
        // click on backdrop closes
        if (e.target === dlg) dlg.close();
      });
    });
  }

  /* ---------------- Opening screen ---------------- */
  function setupOpener() {
    const opener = document.getElementById('opener');
    const main = document.getElementById('main');
    const header = document.getElementById('site-header');
    let alreadyOpened = false;
    try { alreadyOpened = sessionStorage.getItem(OPENED_KEY) === '1'; } catch (e) { /* ignore */ }

    const reveal = () => {
      document.body.classList.remove('is-locked');
      main.inert = false;
      header.inert = false;
      document.querySelector('.site-footer').inert = false;
    };

    if (alreadyOpened) {
      opener.classList.add('is-hidden');
      reveal();
      return;
    }

    main.inert = true;
    header.inert = true;
    document.querySelector('.site-footer').inert = true;
    document.getElementById('open-invitation').focus({ preventScroll: true });

    const open = () => {
      try { sessionStorage.setItem(OPENED_KEY, '1'); } catch (e) { /* ignore */ }
      opener.classList.add('is-opening');
      reveal();
      setTimeout(() => {
        opener.classList.add('is-hidden');
        const title = document.getElementById('hero-title');
        if (title) { title.setAttribute('tabindex', '-1'); title.focus({ preventScroll: true }); }
      }, reduceMotion ? 50 : 1300);
    };
    document.getElementById('open-invitation').addEventListener('click', open);
  }

  /* ---------------- Navigation ---------------- */
  function setupNav() {
    const header = document.getElementById('site-header');
    const nav = document.getElementById('primary-nav');
    const toggle = document.getElementById('nav-toggle');

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    window.matchMedia('(min-width: 961px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // scroll-spy
    const links = Array.from(document.querySelectorAll('.nav__link'));
    const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            links.forEach((a) => {
              const active = a.getAttribute('href') === '#' + en.target.id;
              a.classList.toggle('is-active', active);
              if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
            });
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach((s) => spy.observe(s));
    }
  }

  /* ---------------- Reveal on scroll ---------------- */
  function setupReveal() {
    const els = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------------- Couple photo fallback ---------------- */
  function setupPhoto() {
    const img = document.getElementById('couple-photo');
    if (!img) return;
    const fail = () => img.closest('.arch-frame').classList.add('is-missing');
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) fail();
  }

  /* ---------------- Calendar dialog ---------------- */
  let calScope = 'both';
  function updateCalDialog() {
    const dlg = document.getElementById('calendar-dialog');
    const single = document.getElementById('cal-dialog-google');
    const both = document.getElementById('cal-dialog-google-both');
    dlg.querySelectorAll('input[name="cal-scope"]').forEach((r) => { r.checked = r.value === calScope; });
    if (calScope === 'both') {
      single.hidden = true;
      both.hidden = false;
    } else {
      single.hidden = false;
      both.hidden = true;
      single.href = W.calendar.googleUrl(calScope);
    }
    const info = document.getElementById('calendar-dialog-event');
    info.textContent = calScope === 'both'
      ? W.i18n.t('ev.wedding.title') + ' · ' + W.i18n.t('ev.reception.title')
      : W.i18n.t('ev.' + calScope + '.title') + ' — ' + W.i18n.t('ev.' + calScope + '.date') + ', ' + W.i18n.t('ev.' + calScope + '.time');
  }
  function openCalendar(scope) {
    calScope = scope || 'both';
    updateCalDialog();
    ui.openDialog(document.getElementById('calendar-dialog'));
  }
  function setupCalendarDialog() {
    const dlg = document.getElementById('calendar-dialog');
    dlg.addEventListener('change', (e) => {
      if (e.target.name === 'cal-scope') { calScope = e.target.value; updateCalDialog(); }
    });
    document.getElementById('cal-dialog-ics').addEventListener('click', () => downloadIcs(calScope));
    document.addEventListener('langchange', () => { if (dlg.open) updateCalDialog(); });
  }

  function downloadIcs(scope) {
    const ok = W.calendar.downloadICS(scope);
    ui.toast(W.i18n.t(ok ? 'cal.icsReady' : 'cal.icsFail'), 7000);
  }

  /* ---------------- Global action delegation ---------------- */
  function setupActions() {
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-action]');
      if (el) {
        const ev = el.dataset.event;
        switch (el.dataset.action) {
          case 'open-share': W.sharing.open(null); break;
          case 'share-event': W.sharing.open(ev); break;
          case 'calendar-menu': openCalendar(ev); break;
          case 'calendar-both': openCalendar('both'); break;
          case 'ics': downloadIcs(ev); break;
          case 'open-pdf': W.pdf.open(); break;
        }
        return;
      }
      const g = e.target.closest('[data-cal-google], #cal-dialog-google');
      if (g) ui.toast(W.i18n.t('cal.googleOpened'), 6500);
    });
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    document.documentElement.classList.remove('no-js');
    W.i18n.init();
    W.countdown.init();
    W.calendar.init();
    W.sharing.init();
    W.pdf.init();
    setupDialogs();
    setupCalendarDialog();
    setupActions();
    setupNav();
    setupReveal();
    setupPhoto();
    setupOpener();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
