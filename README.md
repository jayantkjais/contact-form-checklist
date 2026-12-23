# Contact Form Checklist

Run a contact-page check before you hand a website over. The Chrome extension flags suspicious phone, email and WhatsApp links and form fields with no obvious text label. The browser checklist walks you through a test submission all the way to the team inbox.

[Open the browser checklist](https://jayantkjais.github.io/contact-form-checklist/) · [Download the Chrome extension](https://github.com/jayantkjais/contact-form-checklist/releases/latest) · [Report an issue](https://github.com/jayantkjais/contact-form-checklist/issues/new)

## Check a page in Chrome

1. Download `contact-form-checklist-chrome.zip` from the latest release and extract it. If you cloned the repo, use its `extension` folder.
2. In Chrome, open `chrome://extensions`. Turn on **Developer mode**, click **Load unpacked**, and select the folder containing `manifest.json`.
3. Open the page you want to review over HTTP or HTTPS. From Chrome’s extensions menu, open **Contact Form Checklist** and click **Check this page**.
4. Click **Copy report** to paste the page address, counts and findings into a bug ticket. The copied address drops the query string and fragment. Uncheck **Include page address** if the page path contains details you would prefer to leave out. Review the report before sharing it.

A report might say “phone 1 — Check the number, including the country code.” The number after “phone” is the link’s position among the phone links on that page. Links in unopened menus count too. Refresh the page and run the check again after a fix.

| The extension looks for | Check this yourself |
| --- | --- |
| Unusual number or extension formats in `tel:` links | Open the dialler and check the number against the one your team uses. |
| Recipient addresses in the `mailto:` path or a To, Cc or Bcc header that look incomplete | Check the recipient and confirm that somebody monitors the mailbox. |
| Missing or malformed numbers in direct WhatsApp links | Confirm that the link opens a chat with the right business. |
| Visible input, select and textarea fields outside inactive regions without an obvious text label | Try the form with a keyboard and screen reader, and check the labels and error messages. |

The scan reads the main document. It skips iframes and shadow roots. The findings are prompts for review. For example, an intentional short phone number can still be flagged.

![Chrome popup with four example findings and a Copy report button](screenshots/chrome-report.png)

## Test inbox delivery

Use the [browser checklist](https://jayantkjais.github.io/contact-form-checklist/) on a phone. It covers finding the form, using it with the on-screen keyboard, recovering from a mistake and saving any remaining checks to a text file.

For the delivery test, agree with the team first. Submit the form with a staff email address and a unique phrase such as `TEST 14:30 CONTACT`. Have a teammate locate that exact message in the intended inbox or CRM, then reply and confirm the reply reaches the test address. Clear the test record when you’re done.

Reviewing a school website? The [school admissions walkthrough](school-admissions.md) gives a more specific task to try with a first-time visitor.

## Privacy

The scan runs locally when you click **Check this page**. Chrome grants temporary access to the active tab through `activeTab` and runs the scan using `scripting`. The extension reads link destinations and label markup. It doesn’t read entered form values, send requests, submit forms or store reports. A report goes to your clipboard when you choose **Copy report**. You can omit the page address altogether. The browser checklist keeps its ticks in the current tab until you reload.

## Run the test fixture

Open [fixture.html](fixture.html) from a local copy of the repository in Chrome. The page should show `PASS`. It checks four deliberately flawed examples, fixes the markup, then runs the checker again. To test through the extension, serve the repository over HTTP and open the fixture. The links and labels have been fixed by the time the popup scans the page.

Open [tests/check-page.html](tests/check-page.html) from the same local copy to run the additional browser regression cases. Each case displays PASS or FAIL, and the fixture uses only example contact information. No extension installation is required. Open [tests/popup-report.html](tests/popup-report.html) to verify report creation and the option to omit a page address using fictional data and a simulated clipboard.

If you report a missed check or a false alarm, include a small HTML example and the result you expected. Example addresses and numbers are enough.

Maintained by [GOPIKD](https://gopikd.com/).
