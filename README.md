# More from the makers

One shared list of our projects, and the one footer style that shows it. **Every project uses this style.**

It shows "Powered by ZeroTouchAI.com" with the version, then "More from the makers" with a short line about each of our other projects.

| File | What it is |
|---|---|
| [`projects.json`](projects.json) | **The list.** The only place projects are added, changed or removed |
| [`MoreFromMakers.js`](MoreFromMakers.js) | The style for React / Next.js projects |
| [`more-from-makers.html`](more-from-makers.html) | The same style for WordPress and plain HTML |

## The rule for every work session

Whoever works on one of our projects, person or AI, does this each time:

1. Open `projects.json` here and check for new or changed projects.
2. If the project doesn't have this footer yet, add it.
3. If it has the footer, copy the newest `projects.json` over its own copy (its backup), and the newest style file if that changed. Keep the project's own `SOURCE` and version lines.
4. If the work created a new public project, add it here once the owner says it can be listed.

Don't start a deploy just for this. Projects read the list live, so a new entry appears on its own within a few minutes. The backup copy goes out with the next planned release.

## Add a project

Add one line to `projects.json`:

```json
{ "id": "myproject", "name": "My Project", "url": "https://example.com/", "about": "One short sentence on what it does for the customer." }
```

- `id`: lowercase, no spaces, never changed later. A project is left out of its own list by this id, and it is the `utm_source` on its links.
- `url`: the public `https://` address, with no `?` in it.
- `about`: one sentence, about 15 words or fewer, in plain language.
- This repo is public. List only projects the owner has said can be shown.

## Add the footer to a React / Next.js project

1. Copy `MoreFromMakers.js` and `projects.json` into the same components folder.
2. Set `SOURCE` to the project's id and `APP_VERSION` to its real version.
3. Use the right one for the page:
   - Pages that scroll: `<MakersFooterBlock isMobile={isMobile} />` shows the full list.
   - Fixed bars, such as a dashboard: `<PoweredBy />` and `<MakersPopupLink isMobile={isMobile} />`, which opens the list above the bar.

## Add the footer to WordPress or plain HTML

Paste `more-from-makers.html` at the bottom of the page and set `SOURCE`, `VERSION` and `MODE`.

If a site has a Content-Security-Policy, allow `https://raw.githubusercontent.com` in `connect-src`.
