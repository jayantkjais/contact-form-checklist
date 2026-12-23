const run = document.querySelector('#run');
const report = document.querySelector('#report');
const copy = document.querySelector('#copy');
const copyStatus = document.querySelector('#copy-status');
const addressOption = document.querySelector('#address-option');
const includeAddress = document.querySelector('#include-address');
let reportDetails = null;

run.addEventListener('click', async () => {
  run.disabled = true;
  report.replaceChildren();
  reportDetails = null;
  copy.hidden = true;
  addressOption.hidden = true;
  copyStatus.textContent = '';

  const summary = document.createElement('p');
  try {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    if (!/^https?:/.test(tab?.url)) throw new Error('Unsupported page');
    const [{result}] = await chrome.scripting.executeScript({target: {tabId: tab.id}, func: checkPage});
    const {counts, issues} = result;
    summary.textContent = [
      'Phone ' + counts.phone, 'Email ' + counts.email,
      'WhatsApp ' + counts.whatsapp, 'Fields ' + counts.fields
    ].join(' · ');
    report.append(summary);

    const list = document.createElement('ul');
    if (!Object.values(counts).some(Boolean)) issues.push('No supported contact links or fields found. Look for another contact route.');
    if (!issues.length) issues.push('No obvious format or label issues. Check each destination yourself.');
    for (const issue of issues) {
      const item = document.createElement('li');
      item.textContent = issue;
      list.append(item);
    }
    report.append(list);

    const page = new URL(tab.url);
    page.search = '';
    page.hash = '';
    page.username = '';
    page.password = '';
    reportDetails = { address: page.href, summary: summary.textContent, issues: [...issues] };
    addressOption.hidden = false;
    copy.hidden = false;
  } catch {
    summary.textContent = 'Open a regular website tab and try again. Chrome blocks checks on protected pages.';
    report.append(summary);
  } finally {
    run.disabled = false;
  }
});

includeAddress.addEventListener('change', () => { copyStatus.textContent = ''; });
copy.addEventListener('click', async () => {
  const details = reportDetails;
  if (!details) return;
  const address = includeAddress.checked ? [details.address] : [];
  const reportText = ['Contact Form Checklist', ...address, details.summary, '', ...details.issues.map(issue => '- ' + issue)].join('\n');
  try {
    await navigator.clipboard.writeText(reportText);
    if (details === reportDetails) copyStatus.textContent = 'Report copied.';
  } catch {
    if (details === reportDetails) copyStatus.textContent = 'Could not copy automatically. Select the results above to copy them.';
  }
});
