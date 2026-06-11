/**
 * Nexus — Broadsheet Theme  v1.0.0
 * theme.js
 *
 * Injects today's date into the masthead alongside the site name,
 * styled as a newspaper dateline.
 */
(function broadsheetThemeJS() {
  'use strict';

  var DATE_ID    = 'broadsheet-dateline';
  var CLEANUP_KEY = '__nexusThemeCleanup';

  if (typeof window[CLEANUP_KEY] === 'function') {
    window[CLEANUP_KEY]();
  }

  function formatDate() {
    return new Date().toLocaleDateString('en-GB', {
      weekday: 'long',
      year:    'numeric',
      month:   'long',
      day:     'numeric',
    }).toUpperCase();
  }

  function injectDateline() {
    var logo = document.querySelector('.sb-logo');
    if (!logo) return false;
    if (document.getElementById(DATE_ID)) return true;

    var dateline = document.createElement('div');
    dateline.id        = DATE_ID;
    dateline.className = 'broadsheet-dateline';
    dateline.textContent = formatDate();
    logo.appendChild(dateline);
    return true;
  }

  function init() {
    if (injectDateline()) return;

    var observer = new MutationObserver(function() {
      if (injectDateline()) {
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    window[CLEANUP_KEY]._observer = observer;
  }

  window[CLEANUP_KEY] = function cleanup() {
    if (cleanup._observer) {
      cleanup._observer.disconnect();
      cleanup._observer = null;
    }
    var el = document.getElementById(DATE_ID);
    if (el) el.remove();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
