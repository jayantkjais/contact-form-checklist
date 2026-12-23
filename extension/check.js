// Chrome injects this function by value. Keep all page logic inside it.
function checkPage() {
  const issues = [];
  const counts = { phone: 0, email: 0, whatsapp: 0, fields: 0 };
  function report(key, message) {
    issues.push((key === 'fields' ? 'field' : key) + ' ' + counts[key] + ' — ' + message);
  }
  for (const a of document.querySelectorAll('a[href]')) {
    let url;
    try { url = new URL(a.getAttribute("href"), document.baseURI); } catch { continue; }
    if (url.protocol === 'tel:') {
      counts.phone++;
      const number = url.pathname.replace(/%20/gi, "").replace(/%2B/gi, "+").split(';')[0].replace(/[-. ()]/g, '');
      if (!/^\+?\d{5,15}$/.test(number)) report('phone', 'Check the number, including the country code.');
    } else if (url.protocol === 'mailto:') {
      counts.email++;
      let to = url.pathname;
      try { to = decodeURIComponent(to); } catch { to = ''; }
      if (!to.split(',').every(x => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.trim())))
        report('email', 'Check the address after mailto.');
    } else if (['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(url.hostname)) {
      const direct = url.hostname === 'wa.me';
      if (direct && /^\/(message|c|p|qr)\//.test(url.pathname)) continue;
      if (!direct && !/^\/send\/?$/.test(url.pathname)) continue;
      const number = direct ? url.pathname.replace(/^\/|\/$/g, '') : url.searchParams.get('phone');
      const shareLink = !number && !url.searchParams.has('phone') && url.searchParams.get('text')?.trim();
      if (shareLink) continue;
      counts.whatsapp++;
      if (!/^[1-9]\d{6,14}$/.test(number || ''))
        report('whatsapp', 'For a direct chat use country code and number, digits only.');
    }
  }
  for (const field of document.querySelectorAll('input, textarea, select')) {
    if (/^(hidden|button|submit|reset|image)$/.test(field.type) || !field.getClientRects().length) continue;
    counts.fields++;
    const labelled = Array.from(field.labels || []).some(l => l.textContent.trim()) ||
      field.getAttribute('aria-label')?.trim() ||
      (field.getAttribute('aria-labelledby') || '').split(/\s+/).some(id =>
        document.getElementById(id)?.textContent.trim());
    if (!labelled) report('fields', 'Add a text label. A placeholder disappears while typing.');
  }
  return { counts, issues };
}
