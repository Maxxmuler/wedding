/* =========================================================================
   PDF INVITATION — builds an A4 print layout and opens the browser's
   print dialog, where the visitor chooses "Save as PDF".
   No photographs are included (vector ornaments + typography only).
   ========================================================================= */
(function () {
  'use strict';

  const W = (window.Wedding = window.Wedding || {});

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function page(lang) {
    const L = (k) => W.i18n.tl(lang, k);
    const ev = (key) => {
      const p = 'ev.' + key + '.';
      return '<div class="pp-event">' +
        '<h3>' + esc(L(p + 'title')) + '</h3>' +
        '<p><b>' + esc(L('events.date')) + ':</b> ' + esc(L(p + 'date')) + '</p>' +
        '<p><b>' + esc(L('events.time')) + ':</b> ' + esc(L(p + 'time')) + '</p>' +
        '<p><b>' + esc(L('events.venue')) + ':</b> ' + esc(L(p + 'venue')) + ', ' + esc(L(p + 'address')) + '</p>' +
        '</div>';
    };
    const corner = (pos) => '<svg class="pp-corner pp-corner--' + pos + '" aria-hidden="true"><use href="#i-floral"/></svg>';

    return '<section class="print-page" lang="' + lang + '">' +
      corner('tl') + corner('tr') + corner('bl') + corner('br') +
      '<div class="pp-head">' +
        '<p class="pp-orn">❖ ✦ ❖</p>' +
        '<h1 class="pp-title">' + esc(L('inv.title')) + '</h1>' +
        '<p class="pp-sub">' + esc(L('inv.subtitle')) + '</p>' +
        '<svg class="pp-cross" aria-hidden="true"><use href="#i-cross-s"/></svg>' +
        '<p class="pp-verse">' + esc(L('inv.verse')) + '</p>' +
        '<p class="pp-ref">' + esc(L('inv.verseRef')) + '</p>' +
        '<p class="pp-names">' + esc(L('names.groom')) + ' &amp; ' + esc(L('names.bride')) + '</p>' +
      '</div>' +
      '<div class="pp-body">' +
        '<p><b>' + esc(L('inv.salute')) + '</b> ' + esc(L('inv.greeting')) + '</p>' +
        '<p>' + L('inv.p1') + '</p>' +          /* trusted static dictionary HTML */
        '<p>' + esc(L('inv.p2')) + '</p>' +
        '<p>' + esc(L('inv.p3')) + '</p>' +
      '</div>' +
      '<div class="pp-events">' + ev('wedding') + ev('reception') + '</div>' +
      '<div class="pp-family">' +
        '<div><h4>' + esc(L('pdf.familyGroom')) + '</h4>' +
          '<p>' + esc(L('pdf.son')) + '</p>' +
          '<p>' + esc(L('couple.father')) + ': ' + esc(L('couple.groomFather')) + '</p>' +
          '<p>' + esc(L('couple.mother')) + ': ' + esc(L('couple.groomMother')) + '</p>' +
          '<p>' + esc(L('couple.address')) + ': ' + esc(L('couple.groomAddress')) + '</p></div>' +
        '<div><h4>' + esc(L('pdf.familyBride')) + '</h4>' +
          '<p>' + esc(L('pdf.daughter')) + '</p>' +
          '<p>' + esc(L('couple.father')) + ': ' + esc(L('couple.brideFather')) + '</p>' +
          '<p>' + esc(L('couple.mother')) + ': ' + esc(L('couple.brideMother')) + '</p>' +
          '<p>' + esc(L('couple.address')) + ': ' + esc(L('couple.brideAddress')) + '</p></div>' +
      '</div>' +
      '<div class="pp-foot">' +
        '<p class="pp-sign">' + esc(L('inv.signPre')) + ' <b>' + esc(L('inv.signName')) + '</b></p>' +
        '<p class="pp-contact">' + esc(L('inv.contactLabel')) + ': ' + esc(L('inv.contactName')) + ' — ' + esc(L('inv.contactPhone')) + '</p>' +
      '</div>' +
    '</section>';
  }

  function build(choice) {
    const langs = choice === 'both' ? ['bn', 'en'] : [choice];
    document.getElementById('print-root').innerHTML = langs.map(page).join('');
  }

  function generate(choice) {
    build(choice);
    const prevTitle = document.title;
    document.title = 'Maxmuler-Oishi-Wedding-Invitation' + (choice === 'both' ? '' : '-' + choice.toUpperCase());
    const done = () => { document.title = prevTitle; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    // wait for web fonts so the PDF uses the elegant typefaces
    const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    ready.then(() => setTimeout(() => window.print(), 60));
  }

  function init() {
    const dlg = document.getElementById('pdf-dialog');
    if (!dlg) return;
    document.getElementById('pdf-generate').addEventListener('click', () => {
      const choice = (dlg.querySelector('input[name="pdf-lang"]:checked') || {}).value || 'bn';
      dlg.close();
      generate(choice);
    });
  }

  function open() {
    const dlg = document.getElementById('pdf-dialog');
    const radio = dlg.querySelector('input[name="pdf-lang"][value="' + W.i18n.lang() + '"]');
    if (radio) radio.checked = true;
    W.ui.openDialog(dlg);
  }

  W.pdf = { init, open, build, generate };
})();
