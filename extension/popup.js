const run = document.querySelector('#run');
const report = document.querySelector('#report');
run.addEventListener('click', async () => {
  run.disabled = true;
  report.replaceChildren();
  const summary = document.createElement('p');
  try {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    if (!/^https?:/.test(tab.url)) throw new Error('Unsupported page');
    const [{result}] = await chrome.scripting.executeScript({target: {tabId: tab.id}, func: checkPage});
    const {counts, issues} = result;
    summary.textContent = [
      'Phone ' + counts.phone, 'Email ' + counts.email,
      'WhatsApp ' + counts.whatsapp, 'Fields ' + counts.fields
    ].join(' · ');
    report.append(summary);
    const list = document.createElement('ul');
    if (!Object.values(counts).some(Boolean)) issues.push('No supported contact links or fields found. Look for another contact route.');
    if (!issues.length) issues.push('No obvious format or label issues. Verify each destination manually.');
    for (const issue of issues) {
      const item = document.createElement('li');
      item.textContent = issue;
      list.append(item);
    }
    report.append(list);
  } catch {
    summary.textContent = 'Open a regular website tab and try again. Chrome blocks checks on protected pages.';
    report.append(summary);
  } finally {
    run.disabled = false;
  }
});
