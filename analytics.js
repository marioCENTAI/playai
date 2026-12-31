// Google Analytics, loaded only for visitors who press Accept.
// Pages that should be counted include this file; it asks once and remembers the answer.
window.PlayAICookies = (() => {
  const ID = 'G-68HHSNGHF1', KEY = 'playai_cookies';
  const inGame = /^\/(games\/|life-path)/.test(location.pathname);
  let box, loaded = false;

  function answer() { try { return localStorage.getItem(KEY); } catch { return null; } }
  function save(value) { try { localStorage.setItem(KEY, value); } catch { /* asked again next time */ } }

  // Life Simulator challenge links carry a first name (?by=). Google never gets it.
  function clean(address) {
    try { const u = new URL(address); u.searchParams.delete('by'); return u.href; } catch { return ''; }
  }

  function load() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID, {
      page_location: clean(location.href),
      page_referrer: clean(document.referrer),
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(tag);
  }

  // Stops counting and removes the cookies, including ones set before we asked.
  function stop() {
    window['ga-disable-' + ID] = true;
    const parts = location.hostname.split('.');
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) continue;
      const gone = name + '=; path=/; max-age=0';
      document.cookie = gone;
      for (let i = 0; i < parts.length - 1; i++) document.cookie = gone + '; domain=.' + parts.slice(i).join('.');
    }
  }

  function hide() {
    if (box) box.remove();
    box = null;
    document.removeEventListener('pointerdown', outside, true);
    document.removeEventListener('keydown', outside, true);
  }

  // Starting to play puts the question away until the next page. That is not a yes.
  function outside(e) {
    if (e.type === 'keydown' && ['Tab', 'Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
    if (box && !box.contains(e.target)) hide();
  }

  function choose(yes) {
    save(yes ? 'accepted' : 'declined');
    if (yes) load(); else stop();
    hide();
    window.dispatchEvent(new Event('playai-cookies'));
  }

  function ask() {
    const css = document.createElement('style');
    css.textContent = `
#pa-ck{all:initial;position:fixed;z-index:2000;right:16px;bottom:16px;width:min(350px,calc(100vw - 24px));box-sizing:border-box;padding:16px;border-radius:14px;background:#1a1430;color:#fff;border:1px solid rgba(255,255,255,.22);box-shadow:0 10px 36px rgba(0,0,0,.45);font:400 15px/1.45 'DM Sans',system-ui,sans-serif}
#pa-ck p{all:unset;display:block}
#pa-ck a{all:unset;color:#c4b5fd;text-decoration:underline;cursor:pointer}
#pa-ck div{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
#pa-ck button{all:unset;box-sizing:border-box;min-height:44px;text-align:center;border-radius:10px;border:1.5px solid #a78bfa;background:#2b2150;color:#fff;font:600 15px/1.2 'DM Sans',system-ui,sans-serif;cursor:pointer}
#pa-ck button:hover{background:#43337a}
#pa-ck :focus-visible{outline:3px solid #fff;outline-offset:2px}
@media(max-width:600px){#pa-ck{right:12px;bottom:calc(12px + env(safe-area-inset-bottom));padding:12px 14px;font-size:14px}#pa-ck.game{bottom:auto;top:calc(56px + env(safe-area-inset-top))}}`;
    box = document.createElement('section');
    box.id = 'pa-ck';
    if (inGame) box.className = 'game';
    box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML = '<p>Can we use Google Analytics cookies to count visits? PlayAI works the same either way. <a href="/privacy.html">Privacy</a></p><div><button type="button">Decline</button><button type="button">Accept</button></div>';
    const [no, yes] = box.querySelectorAll('button');
    no.onclick = () => choose(false);
    yes.onclick = () => choose(true);
    // Games listen to keys and touches on the whole page.
    for (const type of ['keydown', 'keyup', 'pointerdown', 'touchstart', 'touchend', 'click']) box.addEventListener(type, e => e.stopPropagation());
    document.head.append(css);
    document.body.append(box);
    if (inGame) {
      document.addEventListener('pointerdown', outside, true);
      document.addEventListener('keydown', outside, true);
    }
  }

  const saved = answer();
  if (saved === 'accepted') load();
  else {
    stop();
    if (saved !== 'declined' && !document.documentElement.hasAttribute('data-no-cookie-question')) {
      if (document.body) ask(); else addEventListener('DOMContentLoaded', ask);
    }
  }
  return { answer, choose };
})();
