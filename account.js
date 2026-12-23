// Shared by every page that knows about Pro. Pages load nothing from the account
// service unless this browser has signed in.
window.PlayAI = (() => {
  const URL_ = 'https://utcruwpakpwkwcpnyvwt.supabase.co';
  const KEY = 'sb_publishable_O9Xn_Qsc22wJ0XJfkw7hPg_7W5Ct7Pd';
  const SESSION = 'sb-utcruwpakpwkwcpnyvwt-auth-token';
  const PREVIEW = 'playai_preview_pro';
  let client;

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(new Error('Accounts are not available right now.'));
      document.head.append(script);
    });
  }

  async function sb() {
    if (client) return client;
    if (!window.supabase) await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
    client = client || window.supabase.createClient(URL_, KEY);
    return client;
  }

  async function headers() {
    const out = {};
    if (read(SESSION)) {
      const { data } = await (await sb()).auth.getSession();
      if (data.session) out.Authorization = `Bearer ${data.session.access_token}`;
    }
    if (read(PREVIEW)) out['X-Preview-Pro'] = '1';
    return out;
  }

  async function call(path, body) {
    const response = await fetch(path, {
      method: body ? 'POST' : 'GET',
      headers: { ...(await headers()), ...(body && { 'Content-Type': 'application/json' }) },
      body: body && JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Something went wrong.');
    return data;
  }

  return {
    sb,
    headers,
    account: () => call('/api/account'),
    post: body => call('/api/account', body),
    // Pro content, or null for anyone without Pro.
    async item(name) {
      if (!read(SESSION)) return null;
      try { return await call(`/api/pro?item=${name}`); } catch { return null; }
    },
    setPreviewPro(on) {
      if (on) localStorage.setItem(PREVIEW, '1'); else localStorage.removeItem(PREVIEW);
    }
  };
})();
