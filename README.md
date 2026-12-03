# Samuel Sheedy Photography: site code

Custom code for [samuelsheedyphoto.com](https://www.samuelsheedyphoto.com), a Squarespace site.

There are two kinds of code here:

1. **Nav and footer**, which load automatically from GitHub Pages. Edit, push, done.
2. **Page snippets**, which are pasted by hand into Squarespace code blocks.

---

## Nav and footer (automatic)

| File | What it holds |
|---|---|
| [site.js](site.js) | The nav and footer **HTML**: links, text, menu items. It also highlights the current page in the nav and updates the footer year. |
| [site.css](site.css) | All **styling** for the nav, footer and Astrophotography dropdown. |
| [preview.html](preview.html) | A local test page. Open it in a browser to check changes before pushing. |

These files are published by GitHub Pages at `https://samuelsheedy.github.io/code-snippets/`, and Squarespace loads them on every page.

### Making a change

1. Edit `site.js` (links, text) or `site.css` (look).
2. Open `preview.html` in your browser to check it. Links point to file paths in the preview, which is normal.
3. Commit and push to `main`.
4. The change is live in about 1–2 minutes. Press **Ctrl+F5** on the site to see it straight away; visitors may see the old version for up to 10 minutes because of browser caching.

### Adding a nav link

In `site.js`, add the link in **both** menus:

- Desktop, inside `<ul id="ss-nav-links">`:
  ```html
  <li><a href="/new-page">New Page</a></li>
  ```
- Mobile, inside `<div id="ss-nav-drawer-inner">`:
  ```html
  <a href="/new-page">New Page</a>
  ```

To add a page under a dropdown, copy the Astrophotography → Glendalough pattern: the `ss-has-drop` / `ss-drop` list on desktop, and the `ss-drawer-sub` class on mobile.

### What's in Squarespace Code Injection

**Settings → Advanced → Code Injection**

Header:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://samuelsheedy.github.io/code-snippets/site.css">
```

Footer:
```html
<script src="https://samuelsheedy.github.io/code-snippets/site.js"></script>
```

These shouldn't need changing.

### If something breaks

- **Bad push:** revert the commit and push again. The site recovers within a few minutes.
- **GitHub Pages is down, or you need the old setup back:** paste the contents of [code-injection-footer.html](code-injection-footer.html) into the Code Injection **Footer** box. It's the full nav and footer as pasted code, kept as a fallback. Note that it won't include any changes made to `site.js` since the switchover.

---

## Page snippets (pasted by hand)

These go into **code blocks** on individual Squarespace pages. To update one, edit the file, copy all of it, and paste it over the old code in that page's code block.

| File | Used for |
|---|---|
| [banner.html](banner.html) | Homepage hero (St Kevin's Church image, "Irish skies, ancient stones") |
| [discipline.html](discipline.html) | Genre cards: Astrophotography, Wildlife, Macro, Fungi |
| [selected-work.html](selected-work.html) | Selected work grid |
| [photographer.html](photographer.html) | About / bio section |
| [follow-along.html](follow-along.html) | Instagram strip |
| [divider.html](divider.html) | Section divider |
| [home-content.html](home-content.html) | Older combined version of the homepage sections. Possibly unused. |
| [customCSS.css](customCSS.css) | Squarespace **Custom CSS** (Design → Custom CSS) |

They stay pasted, rather than loaded from GitHub, so the content loads instantly and Google can read it directly.

---

## Site pages

| Page | URL |
|---|---|
| Astrophotography | `/astrophotography` |
| Glendalough | `/glendalough-astrophotography` |
| Wildlife | `/wildlife` |
| Saltee Islands Puffins | `/saltee-islands-puffins` |
| Macro | `/macrophotography` |
| Fungi | `/fungi` |
| Shop | `/shop` |
| About | `/about` |
