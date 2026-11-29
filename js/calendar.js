/* =========================================================================
   CALENDAR — Google Calendar links + standards-compliant .ics (RFC 5545)
   ========================================================================= */
(function () {
  'use strict';

  const W = (window.Wedding = window.Wedding || {});
  const pad = (n) => String(n).padStart(2, '0');

  /* --- Event data in a given language --- */
  function eventInfo(key, lang) {
    const i18n = W.i18n;
    const cfg = W.config;
    const ev = cfg.events[key];
    const times = W.countdown.eventTimes(key);
    const L = (k, v) => i18n.tl(lang, k, v);
    const prefix = 'ev.' + key + '.';
    return {
      key,
      start: new Date(times.start),
      end: new Date(times.end),
      startLocal: ev.start,
      durationMinutes: ev.durationMinutes,
      name: L(prefix + 'title'),
      calTitle: L(key === 'wedding' ? 'cal.titleWedding' : 'cal.titleReception'),
      date: L(prefix + 'date'),
      time: L(prefix + 'time'),
      venue: L(prefix + 'venue'),
      address: L(prefix + 'address'),
      locationEn: ev.locationEn,
      mapUrl: ev.mapUrl,
      directionsUrl: ev.directionsUrl || ev.mapUrl,
      description: L('cal.description', {
        event: L(prefix + 'title'),
        groom: L('names.groom'),
        bride: L('names.bride'),
        venue: L(prefix + 'venue'),
        address: L(prefix + 'address'),
        map: ev.mapUrl,
        url: W.siteUrl()
      })
    };
  }

  /* --- Formatting helpers --- */
  function utcStamp(d) {
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' +
      pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z';
  }
  // "2026-12-28T10:00:00" + minutes -> "20261228T130000" (local wall-clock, Asia/Dhaka has no DST)
  function localStamp(isoLocal, addMinutes) {
    const [datePart, timePart] = isoLocal.split('T');
    const [y, m, d] = datePart.split('-').map(Number);
    const [hh, mm, ss] = timePart.split(':').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, hh, mm + (addMinutes || 0), ss || 0));
    return dt.getUTCFullYear() + pad(dt.getUTCMonth() + 1) + pad(dt.getUTCDate()) + 'T' +
      pad(dt.getUTCHours()) + pad(dt.getUTCMinutes()) + pad(dt.getUTCSeconds());
  }

  /* --- Google Calendar --- */
  function googleUrl(key, lang) {
    const e = eventInfo(key, lang || W.i18n.lang());
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: e.calTitle,
      dates: utcStamp(e.start) + '/' + utcStamp(e.end),
      details: e.description,
      location: e.locationEn,
      ctz: W.config.timezone
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
  }

  /* --- ICS --- */
  function escapeText(s) {
    return String(s)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  // Fold lines to max 75 octets (UTF-8 aware, never splits a character)
  const encoder = new TextEncoder();
  function fold(line) {
    if (encoder.encode(line).length <= 75) return line;
    const out = [];
    let cur = '';
    let bytes = 0;
    for (const ch of line) {
      const b = encoder.encode(ch).length;
      if (bytes + b > 75) {
        out.push(cur);
        cur = ' ' + ch;
        bytes = 1 + b;
      } else {
        cur += ch;
        bytes += b;
      }
    }
    out.push(cur);
    return out.join('\r\n');
  }

  function buildICS(keys, lang) {
    lang = lang || W.i18n.lang();
    const cfg = W.config;
    const tz = cfg.timezone;
    const now = utcStamp(new Date());
    const L = (k, v) => W.i18n.tl(lang, k, v);

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Maxmuler & Oishi//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:' + escapeText(L('cal.calName')),
      'X-WR-TIMEZONE:' + tz,
      'BEGIN:VTIMEZONE',
      'TZID:' + tz,
      'X-LIC-LOCATION:' + tz,
      'BEGIN:STANDARD',
      'DTSTART:19700101T000000',
      'TZOFFSETFROM:+0600',
      'TZOFFSETTO:+0600',
      'TZNAME:+06',
      'END:STANDARD',
      'END:VTIMEZONE'
    ];

    keys.forEach((key) => {
      const e = eventInfo(key, lang);
      lines.push(
        'BEGIN:VEVENT',
        'UID:' + key + '-' + e.startLocal.slice(0, 10).replace(/-/g, '') + '@maxmuler-oishi-wedding',
        'DTSTAMP:' + now,
        'DTSTART;TZID=' + tz + ':' + localStamp(e.startLocal),
        'DTEND;TZID=' + tz + ':' + localStamp(e.startLocal, e.durationMinutes),
        'SUMMARY:' + escapeText(e.calTitle),
        'DESCRIPTION:' + escapeText(e.description),
        'LOCATION:' + escapeText(e.locationEn),
        'URL:' + e.mapUrl,
        'STATUS:CONFIRMED',
        'TRANSP:OPAQUE',
        'SEQUENCE:0'
      );
      (cfg.calendarReminders || []).forEach((min) => {
        lines.push(
          'BEGIN:VALARM',
          'ACTION:DISPLAY',
          'DESCRIPTION:' + escapeText(L('cal.reminder', { event: e.name })),
          'TRIGGER:-PT' + Math.round(min) + 'M',
          'END:VALARM'
        );
      });
      lines.push('END:VEVENT');
    });

    lines.push('END:VCALENDAR');
    return lines.map(fold).join('\r\n') + '\r\n';
  }

  function downloadICS(scope, lang) {
    const keys = scope === 'both' ? ['wedding', 'reception'] : [scope];
    const filename = {
      both: 'maxmuler-oishi-wedding-events.ics',
      wedding: 'maxmuler-oishi-holy-matrimony.ics',
      reception: 'maxmuler-oishi-bou-bhat-reception.ics'
    }[scope];
    try {
      const ics = buildICS(keys, lang);
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      return true;
    } catch (err) {
      if (window.console) console.error('[calendar] ics failed', err);
      return false;
    }
  }

  /* Keep every Google Calendar / Maps link current with the selected language */
  function refreshLinks() {
    document.querySelectorAll('[data-cal-google]').forEach((a) => {
      a.href = googleUrl(a.dataset.calGoogle);
    });
    document.querySelectorAll('[data-map-open]').forEach((a) => {
      a.href = W.config.events[a.dataset.mapOpen].mapUrl;
    });
    document.querySelectorAll('[data-map-dir]').forEach((a) => {
      const ev = W.config.events[a.dataset.mapDir];
      a.href = ev.directionsUrl || ev.mapUrl;
    });
  }

  function init() {
    refreshLinks();
    document.addEventListener('langchange', refreshLinks);
  }

  W.calendar = { init, eventInfo, googleUrl, buildICS, downloadICS, refreshLinks };
})();
