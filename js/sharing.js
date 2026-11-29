/* =========================================================================
   SHARING — Web Share API with WhatsApp / Facebook / copy fallbacks
   ========================================================================= */
(function () {
  'use strict';

  const W = (window.Wedding = window.Wedding || {});
  let dialog, preview, context = null; // context: null (whole invitation) | 'wedding' | 'reception'

  function invitationText(lang) {
    return W.i18n.tl(lang || W.i18n.lang(), 'share.message', { url: W.siteUrl() });
  }

  function eventText(key, lang) {
    lang = lang || W.i18n.lang();
    const e = W.calendar.eventInfo(key, lang);
    return W.i18n.tl(lang, 'share.eventMessage', {
      event: e.name,
      groom: W.i18n.tl(lang, 'names.groom'),
      bride: W.i18n.tl(lang, 'names.bride'),
      date: e.date,
      time: e.time,
      venue: e.venue,
      address: e.address,
      map: e.mapUrl,
      url: W.siteUrl()
    });
  }

  function currentText() { return context ? eventText(context) : invitationText(); }

  async function copy(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* fall through to legacy method */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      // inside a modal <dialog> everything else is inert, so the helper must live in the dialog
      (document.querySelector('dialog[open]') || document.body).appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  function refresh() {
    if (!dialog) return;
    const text = currentText();
    preview.value = text;
    const ctxEl = document.getElementById('share-dialog-context');
    ctxEl.textContent = context
      ? W.i18n.t('share.eventText', { event: W.i18n.t('ev.' + context + '.title') })
      : W.i18n.t('share.text');
    dialog.querySelector('[data-share="whatsapp"]').href = 'https://wa.me/?text=' + encodeURIComponent(text);
    dialog.querySelector('[data-share="facebook"]').href =
      'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(W.siteUrl());
  }

  function open(ctx) {
    context = ctx || null;
    refresh();
    W.ui.openDialog(dialog);
  }

  async function handle(e) {
    const btn = e.target.closest('[data-share]');
    if (!btn) return;
    const kind = btn.dataset.share;
    if (kind === 'native') {
      try {
        await navigator.share({ title: W.i18n.t('share.shareTitle'), text: currentText(), url: W.siteUrl() });
      } catch (err) { /* user cancelled — nothing to report */ }
    } else if (kind === 'copy-link') {
      const ok = await copy(W.siteUrl());
      W.ui.toast(W.i18n.t(ok ? 'share.copiedLink' : 'share.copyFail'));
    } else if (kind === 'copy-text') {
      const ok = await copy(currentText());
      if (!ok) preview.select();
      W.ui.toast(W.i18n.t(ok ? 'share.copiedText' : 'share.copyFail'));
    }
    // whatsapp / facebook are real links and open on their own
  }

  function init() {
    dialog = document.getElementById('share-dialog');
    preview = document.getElementById('share-preview');
    if (!dialog) return;
    if (navigator.share) document.getElementById('share-native').hidden = false;
    dialog.addEventListener('click', handle);
    document.addEventListener('langchange', refresh);
  }

  W.sharing = { init, open, copy, invitationText, eventText };
})();
