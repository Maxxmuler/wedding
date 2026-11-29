/* =========================================================================
   COUNTDOWNS — Bangladesh Standard Time (UTC+06:00)
   ========================================================================= */
(function () {
  'use strict';

  const W = (window.Wedding = window.Wedding || {});
  const UNITS = ['days', 'hours', 'minutes', 'seconds'];

  function eventTimes(key) {
    const cfg = W.config;
    const ev = cfg.events[key];
    const start = new Date(ev.start + cfg.utcOffset).getTime();
    return { start, end: start + ev.durationMinutes * 60000 };
  }

  function Countdown(el, statusEl, key, msgs) {
    this.el = el;
    this.statusEl = statusEl;
    this.msgs = msgs;
    this.times = eventTimes(key);
    this.nums = {};
    this.labels = {};
    this.prev = {};
    this.build();
  }

  Countdown.prototype.build = function () {
    this.el.innerHTML = '';
    UNITS.forEach((u) => {
      const box = document.createElement('div');
      box.className = 'countdown__unit';
      const n = document.createElement('span');
      n.className = 'countdown__num';
      const l = document.createElement('span');
      l.className = 'countdown__label';
      box.append(n, l);
      this.el.appendChild(box);
      this.nums[u] = n;
      this.labels[u] = l;
    });
  };

  Countdown.prototype.render = function (force) {
    const i18n = W.i18n;
    const now = Date.now();
    const { start, end } = this.times;

    if (now >= start) {
      this.el.classList.add('is-done');
      this.statusEl.textContent = i18n.t(now < end ? this.msgs.live : this.msgs.done);
      return;
    }
    this.el.classList.remove('is-done');
    if (force) this.statusEl.textContent = '';

    let diff = Math.floor((start - now) / 1000);
    const vals = {
      days: Math.floor(diff / 86400),
      hours: Math.floor((diff % 86400) / 3600),
      minutes: Math.floor((diff % 3600) / 60),
      seconds: diff % 60
    };
    UNITS.forEach((u) => {
      const v = vals[u];
      if (force || v !== this.prev[u]) {
        const txt = i18n.digits(u === 'days' ? String(v) : String(v).padStart(2, '0'));
        this.nums[u].textContent = txt;
        if (!force && this.prev[u] !== undefined) {
          this.nums[u].classList.remove('tick');
          void this.nums[u].offsetWidth; // restart animation
          this.nums[u].classList.add('tick');
        }
        this.prev[u] = v;
      }
      if (force) this.labels[u].textContent = i18n.t('countdown.' + u);
    });
    // Accessible summary (timer role is aria-live=off, so this is read on focus only)
    this.el.setAttribute('aria-label', UNITS.map((u) => i18n.digits(vals[u]) + ' ' + i18n.t('countdown.' + u)).join(', '));
  };

  function init() {
    const list = [];
    const w = document.getElementById('countdown-wedding');
    const wc = document.getElementById('countdown-wedding-card');
    if (wc) list.push(new Countdown(wc, document.getElementById('countdown-wedding-card-status'), 'wedding',
      { live: 'countdown.weddingLive', done: 'countdown.weddingDone' }));
    const r = document.getElementById('countdown-reception');
    if (w) list.push(new Countdown(w, document.getElementById('countdown-wedding-status'), 'wedding',
      { live: 'countdown.weddingLive', done: 'countdown.weddingDone' }));
    if (r) list.push(new Countdown(r, document.getElementById('countdown-reception-status'), 'reception',
      { live: 'countdown.receptionLive', done: 'countdown.receptionDone' }));

    const renderAll = (force) => list.forEach((c) => c.render(force));
    renderAll(true);

    // align ticks to the start of each second
    setTimeout(function loop() {
      renderAll(false);
      setTimeout(loop, 1000 - (Date.now() % 1000) + 5);
    }, 1000 - (Date.now() % 1000) + 5);

    document.addEventListener('langchange', () => renderAll(true));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) renderAll(true); });
  }

  W.countdown = { init, eventTimes };
})();
