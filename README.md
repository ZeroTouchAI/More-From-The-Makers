# More from the makers

One shared list of our projects, and the one footer style that shows it. **Every project uses this style.**

## The design: click the arrow, the list pops up

![The footer with its pop-up open](footer-open.jpg)

1. The bottom of the page has **one line**: "Powered by ZeroTouchAI.com", the version, and **"More from the makers ▴"**.
2. The list is **hidden** until someone clicks the arrow.
3. Clicking it **pops the list up over the page**. The arrow turns to ▾.
4. The ✕, the arrow or the Esc key closes it.
5. The line sits in the **middle of the page**, on every site.

### Keeping it in the middle

- If the footer has other things in it (a logo, Privacy and Terms links), the line still goes in the middle and the others go to the sides. Don't use `justify-content: space-between`: it pushes the line to one side.
- Use three columns, so the line is in the true middle whatever is beside it:

```css
.footer { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px 16px; }
.footer > :last-child { justify-self: end; }  /* only if something sits on the right */
@media (max-width: 760px) { .footer { grid-template-columns: 1fr; justify-items: center; } .footer > :last-child { justify-self: center; } }
```

- On phones everything stacks, and each part is centred.
- Only when the middle is taken (for example a dashboard with a side menu) centre it in the main column instead.

**This is the only design, on every page of every project.** Never print the list open at the bottom of the page. If a project shows the list open, it has the old, wrong version (`MakersFooterBlock`, or `MODE = 'list'`): replace it with the current file from here.

| File | What it is |
|---|---|
| [`projects.json`](projects.json) | **The list.** The only place projects are added, changed or removed |
| [`MoreFromMakers.js`](MoreFromMakers.js) | The style for React / Next.js projects |
| [`more-from-makers.html`](more-from-makers.html) | The same style for WordPress and plain HTML |

## It updates itself: add a project here once, every site shows it

Every site **must read the list live from this repo**. Add a project to `projects.json` here and it appears on every site that has this footer, usually within about 5 minutes. Nobody edits, redeploys or pulls anything on those sites.

- The files here already do this. They read `https://raw.githubusercontent.com/ZeroTouchAI/More-from-the-makers/main/projects.json` each time someone visits.
- **Never type the projects into a site by hand**, and never remove the live read. A site with its own typed-in list won't update, so replace it with the file from here.
- The `projects.json` copied into a React project is only a backup for when GitHub can't be reached.
- **To check a site:** open it, look at the browser's network requests, and confirm it loads the address above.
- Only the *list* updates itself. A change to the *design* (`MoreFromMakers.js` or `more-from-makers.html`) has to be copied into each project.

## The rule for every work session

Whoever works on one of our projects, person or AI, does this each time:

1. Open `projects.json` here and check for new or changed projects.
2. If the project doesn't have this footer yet, or shows the list open instead of behind the arrow, put in the current version.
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
- `about`: one or two short sentences, 30 words or fewer, in plain language.
- This repo is public. List only projects the owner has said can be shown.

## Add the footer to a React / Next.js project

1. Copy `MoreFromMakers.js` and `projects.json` into the same components folder.
2. Set `SOURCE` to the project's id and `APP_VERSION` to its real version.
3. Put `<MakersFooter />` at the bottom of every page. It is the whole line, arrow and pop-up included. `color`, `link` and `size` can be set to suit the page.
4. Put it in the middle of the page (see "Keeping it in the middle").
5. Click the arrow on a computer and on a phone width, and check that the list pops up.

## Add the footer to WordPress or plain HTML

Paste `more-from-makers.html` at the bottom of the page and set `SOURCE` and `VERSION`. Check that it sits in the middle of the page, then click the arrow and check that the list pops up.

## Sites with a Content-Security-Policy

- Add `https://raw.githubusercontent.com/ZeroTouchAI/More-from-the-makers/` to `connect-src`, or the list can't load.
- If the policy blocks inline code, put the contents of `<style>` in `makers.css` and `<script>` in `makers.js`, and load those two files instead.
