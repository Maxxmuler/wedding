/* =========================================================================
   SITE CONFIGURATION
   Everything an administrator may need to change lives in this one file.
   ========================================================================= */
(function () {
  'use strict';

  window.Wedding = window.Wedding || {};

  window.Wedding.config = {
    /* Public URL of the deployed site, e.g. "https://maxmuler-oishi.netlify.app/".
       Leave empty to use the current page address automatically. */
    siteUrl: 'https://maxxmuler.github.io/wedding/',

    /* Default language on a visitor's first visit: 'bn' or 'en'. */
    defaultLanguage: 'bn',

    /* ---------------- Contact ---------------- */
    contact: {
      phoneDisplay: '01923-578849',
      phoneTel: '+8801923578849'
    },

    /* ---------------- Events ----------------
       Times are local Bangladesh time (Asia/Dhaka, UTC+06:00, no daylight saving).
       durationMinutes controls the end time used in calendar entries. */
    timezone: 'Asia/Dhaka',
    utcOffset: '+06:00',
    events: {
      wedding: {
        start: '2026-12-28T10:00:00',
        durationMinutes: 180,            // 10:00 AM – 1:00 PM
        mapUrl: 'https://maps.app.goo.gl/Fhq5FyfazQtVF6rH6',
        /* Directions: by default Google Maps routes to the same pinned place link.
           You may replace it with a "https://www.google.com/maps/dir/?api=1&destination=..." URL. */
        directionsUrl: 'https://maps.app.goo.gl/Fhq5FyfazQtVF6rH6',
        locationEn: "St. Mary's Catholic Church, Mujgunni, Khalishpur, Khulna, Bangladesh"
      },
      reception: {
        start: '2026-12-29T14:00:00',
        durationMinutes: 240,            // 2:00 PM – 6:00 PM
        mapUrl: 'https://maps.app.goo.gl/99ZkuCRoPN6azctX6',
        directionsUrl: 'https://maps.app.goo.gl/99ZkuCRoPN6azctX6',
        locationEn: "Groom's Residence, Dhangmari, Dacope, Khulna, Bangladesh"
      }
    },

    /* Calendar reminders (minutes before each event) written into the .ics file. */
    calendarReminders: [1440, 120],
  };

  /* Public address of the invitation (used in share messages and calendar entries). */
  window.Wedding.siteUrl = function () {
    const c = window.Wedding.config.siteUrl;
    if (c) return c;
    return location.href.split('#')[0].split('?')[0];
  };
})();
