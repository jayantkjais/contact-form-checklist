// Chrome injects this function by value. Keep all page logic inside it.
function checkPage() {
  const issues = [];
  const counts = { phone: 0, email: 0, whatsapp: 0, fields: 0 };
  function report(key, message) {
    issues.push((key === 'fields' ? 'field' : key) + ' ' + counts[key] + ' — ' + message);
  }
  // A wrapping label must contribute its own text, rather than the option
  // captions or default value of its control. Image alternatives count as text.
  function hasLabelText(node) {
    if (!node) return false;
    if (node.nodeType === Node.TEXT_NODE) return Boolean(node.textContent.trim());
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches('input, select, textarea, script, style, template'))
      return false;
    if (node.localName === 'img') return Boolean(node.getAttribute('alt')?.trim());
    return Array.from(node.childNodes).some(hasLabelText);
  }
  // Mailto header fields are URI components, not form-encoded values.
  // A literal + in a mailbox represents itself.
  function mailtoRecipients(url) {
    const recipients = [];
    if (url.pathname) recipients.push(decodeURIComponent(url.pathname));
    for (const pair of url.search.slice(1).split('&')) {
      const separator = pair.indexOf('=');
      const name = separator < 0 ? pair : pair.slice(0, separator);
      if (['to', 'cc', 'bcc'].includes(decodeURIComponent(name).toLowerCase())) {
        recipients.push(decodeURIComponent(separator < 0 ? '' : pair.slice(separator + 1)));
      }
    }
    return recipients.flatMap(value => value.split(','));
  }
  for (const a of document.querySelectorAll('a[href]')) {
    let url;
    try { url = new URL(a.getAttribute("href"), document.baseURI); } catch { continue; }
    if (url.protocol === 'tel:') {
      counts.phone++;
      let number = '';
      let extensionCount = 0;
      let validExtension = true;
      try {
        const [subscriber, ...parameters] = url.pathname.split(';');
        number = decodeURIComponent(subscriber).replace(/[-. ()]/g, '');
        for (const parameter of parameters) {
          const [name, ...value] = parameter.split('=');
          if (name.toLowerCase() !== 'ext') continue;
          extensionCount++;
          const digits = decodeURIComponent(value.join('=')).replace(/[-. ()]/g, '');
          if (!/^\d+$/.test(digits)) validExtension = false;
        }
      } catch { number = ''; }
      if (!/^\+?\d{5,15}$/.test(number)) {
        report('phone', 'Check the number, including the country code.');
      } else if (extensionCount > 1 || !validExtension) {
        report('phone', 'Check the telephone extension. Use one extension with digits.');
      }
    } else if (url.protocol === 'mailto:') {
      counts.email++;
      let to = [];
      try { to = mailtoRecipients(url); } catch {}
      if (!to.length || !to.every(x => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.trim())))
        report('email', 'Check the address after mailto.');
    } else if (['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(url.hostname)) {
      const direct = url.hostname === 'wa.me';
      if (direct && /^\/(message|c|p|qr)\//.test(url.pathname)) continue;
      if (!direct && !/^\/send\/?$/.test(url.pathname)) continue;
      const rawNumber = direct ? url.pathname.replace(/^\/|\/$/g, '') : url.searchParams.get('phone');
      let number;
      try { number = direct ? decodeURIComponent(rawNumber) : rawNumber; } catch { number = ''; }
      const shareLink = !rawNumber && !url.searchParams.has('phone') && url.searchParams.get('text')?.trim();
      if (shareLink) continue;
      counts.whatsapp++;
      if (!/^[1-9]\d{6,14}$/.test(number || ''))
        report('whatsapp', 'For a direct chat use country code and number, digits only.');
    }
  }
  for (const field of document.querySelectorAll('input, textarea, select')) {
    if (/^(hidden|button|submit|reset|image)$/.test(field.type) || !field.getClientRects().length ||
        getComputedStyle(field).visibility !== 'visible') continue;
    const inertAncestor = field.closest('[inert]');
    // A modal dialog can escape inertness inherited from an outer region.
    const modal = field.closest('dialog:modal');
    if (inertAncestor && (!modal || modal.contains(inertAncestor))) continue;
    counts.fields++;
    const labelled = Array.from(field.labels || []).some(hasLabelText) ||
      field.getAttribute('aria-label')?.trim() ||
      (field.getAttribute('aria-labelledby') || '').split(/\s+/).some(id =>
        hasLabelText(document.getElementById(id)));
    if (!labelled) report('fields', 'Add a text label. A placeholder disappears while typing.');
  }
  return { counts, issues };
}
