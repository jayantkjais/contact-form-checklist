# GOPIKD Enquiry Check

Can a customer reach you from a phone? This small Chrome extension checks a page for common mistakes in contact links and field labels. The companion checklist covers what a browser cannot see, including which inbox actually receives a message.

Built by [GOPIKD](https://gopikd.com/), a digital marketing agency that designs brands and builds websites and apps.

## Start on a phone

[Open the seven checks](https://jayant1435.github.io/gopikd-enquiry-check/) and save the unfinished items as a text file. No installation is needed for the checklist. For school websites, try the [admissions walkthrough](school-admissions.md) with someone who has never seen the site.

## Run the desktop extension

1. Download the repository as a ZIP and extract it, or clone this repository.
2. In Chrome, open `chrome://extensions`, enable Developer mode, choose **Load unpacked** and select the `extension` directory.
3. Visit the page you want to check. Open **GOPIKD Enquiry Check** from the extensions menu and select **Check this page**.
4. Review any issues in document order. For example, “phone 2” refers to the second phone link. Fix the underlying link, refresh the page and repeat.

This is an unpacked extension. There is no build step. No browser history permission, analytics, remote code or background process is needed.

| What it checks | What still needs a human |
| --- | --- |
| Common phone link formats | Confirm the number reaches the right team. Short codes may be intentional. |
| Email addresses in mailto links | Check the mailbox is active and the recipient is correct. |
| Phone number format for direct WhatsApp links | Confirm the right business opens. Share links without a recipient can be intentional. |
| Visible fields with no obvious text label | Check keyboard navigation, error messages and screen reader output. |

The check covers the current main document, including links in hidden menus. It skips nested frames and shadow roots. It uses simple heuristics, so treat flags as review prompts. It cannot certify accessibility or delivery.

## Manual test

With permission, send a test message with a unique phrase from a staff account. Ask a teammate to find it in the intended mailbox or CRM and reply. Confirm the reply goes to the test address, then remove the record. A success screen alone is insufficient. If delivery fails, add a working phone or email link while investigating.

## Privacy

Only the page you activate is scanned. The extension uses `activeTab` and `scripting` to inspect link destinations and label markup locally. It returns counts and generic issue descriptions. It does not collect typed field values, store results, follow the links or submit a form. Opening a documentation link visits GitHub. The checklist runs in memory, and exporting creates a local text file.

## Test the checker

Open [the synthetic fixture](fixture.html) locally. A passing test displays four example warnings and confirms that correcting the markup clears all four. No real contact details or network requests are needed.
