# Who’s Your GL Destiny? • Tung Shing 2027

Release 4.2 • @hcfoo on X

Share appears below the matches and alongside the link to the guide. The compact footer retains the analytics notice when enabled. It scrolls with the page.

## Publish

1. Extract the ZIP. Open the existing GitHub repository connected to Vercel.
2. Upload the contents at the repository root. Keep the fonts folder intact. The files index.html, build.cjs and vercel.json belong side by side. Do not upload a generated public folder.
3. Commit the changes. Use the repository root as the Vercel project root. The included vercel.json runs node build.cjs and serves public. No package install, database or secrets are required.
4. Check the production homepage, guide.html and preview.jpg. Check the link preview on your preferred social network. Social networks may cache older images.

## Keeping the 2027 edition consistent

From the project root with Node 20 or newer, run `node test.cjs` before publishing further edits. The test takes a few minutes. A PASS confirms the stored reference for all valid 1902 to 2027 birthdays still matches the English annual readings, calendar profile, ranked names and scores. It also checks four languages across the year cycle and daily variation counts. This is a manual regression test. The build does not run it automatically.

If the reference changes, review the edits before releasing. Keep the 2027 edition available if publishing a new edition. Avoid changing the underlying cast list, scoring rules, calendar tables or reading text during the year. The website calculates results locally without a birthday database. The browser can remember the language. Use Clear my details on a shared device.

## Release checks

The release was checked locally against the Hong Kong Observatory's [calendar tables](https://www.hko.gov.hk/en/gts/time/conversion.htm) for lunar dates from 1 January 1902 through 30 November 2028 and solar term dates for 1902 through 2028. The Observatory supplies calendar information only. The fan scores, tie ordering and Thai GL prompts are creative interpretations. The directory includes 55 screen pairings and 108 actresses. Marissa and IzeMarissa remain unranked owing to conflicting birth information.

Chromium checks covered English, Thai, Simplified Chinese and Brazilian Portuguese, the birthday form, a 22-way tie, actress search, the reader’s guide, language changes, date navigation and PNG generation in both aspect ratios. Actual device share sheets, third-party preview caches and a production deployment require separate checks.

## Release 4.0 • New features

Enter a full birthday for a combined summary under Share. The single sign preview omits personal elements. The new role follows the animal of the birth day, or the year animal in preview mode. The 12 roles are playful labels on top of the existing annual messages.

Expand the explanation for any top actress to see the year score. When scores tie, the additional comparison shows the month and day contributions. The separate solar month suggestions use the Gregorian month containing the start of each partner branch. They do not predict ticket or lucky draw results.

## Optional visitor counts

The website works without analytics. To enable aggregate counts, create a site at https://www.goatcounter.com/ for your production domain. In the Vercel project settings, add GOATCOUNTER_CODE for Production. For example, if your dashboard address is myexample.goatcounter.com, use only myexample. This is a public site code. Never put an API token here. Redeploy. Remove the variable and redeploy to disable counts.

In the GoatCounter dashboard, paths such as /en/home or /th/guide show language and page. Events include language changes, share panel opens, PNG save clicks, caption copies and completed native share calls. They cannot confirm publication on a social network. Ad blockers and privacy preferences can reduce counts. The site skips counting when Do Not Track or Global Privacy Control is enabled.

The optional image requests omit the referrer, page query, birthdays, search terms, results and captions. The analytics service receives ordinary network information such as the IP address and browser headers. Review https://www.goatcounter.com/help/pixel and the provider's privacy notice before enabling. The only preference saved by this app is the language.
