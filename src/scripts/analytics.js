/* Google Analytics 4, basic consent mode: gtag.js is only loaded after the visitor accepts.
   Without consent nothing is sent to Google. Only on the live domain, so local tests stay out of the statistics. */
(() => {
  const id = 'G-0L6D60YGXX', key = 'da-consent';
  const onLiveDomain = /(^|\.)donkersadvies\.nl$/.test(location.hostname);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', id);
    if (!onLiveDomain) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  };
  const clearCookies = () => document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_ga/.test(n)).forEach(name => {
    for (const domain of ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')]) {
      document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (domain ? '; domain=' + domain : '');
    }
  });
  let stored = null;
  try { stored = localStorage.getItem(key); } catch {}
  window.daConsent = {
    get: () => stored,
    set(value) {
      const wasLoaded = loaded;
      stored = value;
      try { localStorage.setItem(key, value); } catch {}
      if (value === 'granted') load();
      else { clearCookies(); if (wasLoaded) location.reload(); }
    }
  };
  window.daTrack = (name, params = {}) => { if (loaded) gtag('event', name, params); };
  if (stored === 'granted') load();
})();
