# Tamarack demo

**[▶ Open the demo](https://gethorizontal63.github.io/tamarack_demo/)** · nothing to install, no sign-up

[Tamarack](https://github.com/GetHorizontal63/tamarack) plays the films, series, music and live channels on your own
server. This is the real web app with a sample library, running entirely in your browser: add libraries, build channels,
open tickets, break things. Close the tab and it's all forgotten.

<a href="https://gethorizontal63.github.io/tamarack_demo/app/"><img src="shots/classic.jpg" alt="Tamarack's home page: a film's still across the top, and Continue watching below"></a>

| Video site layout | Streaming site layout | On a phone |
|---|---|---|
| <img src="shots/tube.jpg" width="400" alt="Tamarack laid out like a video site"> | <img src="shots/stream.jpg" width="400" alt="Tamarack laid out like a live-streaming site"> | <img src="shots/phone.jpg" width="130" alt="Tamarack on a phone"> |

Things to try:

- [Play a film](https://gethorizontal63.github.io/tamarack_demo/app/#/play/102), or [tune in to Live TV](https://gethorizontal63.github.io/tamarack_demo/app/#/live)
- [Listen to some music](https://gethorizontal63.github.io/tamarack_demo/app/#/library/4)
- [Look behind the scenes](https://gethorizontal63.github.io/tamarack_demo/app/#/admin), as the administrator
- Press **Demo** in the corner to become a family member or a child instead

The films and music are in the public domain or under Creative Commons licences:
[the credits](https://gethorizontal63.github.io/tamarack_demo/credits.html) list them all.

---

## How it's made

The `tamarack_demo` repository holds only the finished site, which GitHub Pages serves. It's built from the `demo/`
folder of Seneca, Tamarack's source, and every release replaces it: change things there, not here. The rest of this page
is about that folder.

It's a landing page, and behind it the real Tamarack web app with a sample library. There's no server: a script in the page
answers in its place, so the whole thing is a folder of ordinary files that any static host can serve.

    npm install --prefix web          once, if you haven't already
    node demo/build.mjs               makes demo/dist
    node demo/serve.mjs               shows it on http://localhost:8440

On a network share (`\\truenas\…`) the build works in a copy on your computer and installs what it needs there, so
the first line can be skipped.

`python push.py` builds it and publishes it to `tamarack_demo` with every release; `python push.py --demo-only` does just
that. It can go on any other web server or static host too: copy `demo/dist` there (a subfolder is fine). Nothing in it is
private, and it never talks to your own server. The app's pages ask search engines not to list them; the landing page
doesn't.

## What's where

| | |
|---|---|
| `site/` | The landing page and the credits page. `site/shots/` holds its pictures of the app, taken by `make-shots.py`. |
| `catalogue.mjs` | Every film, episode and album: where it plays from, its licence, and the pretend folders on the pretend disk. |
| `pictures/` | Stills, posters and covers, made from the catalogue by `make-pictures.py`. |
| `server/` | The pretend server. `main.ts` steps in front of the browser's requests, `routes.ts` and `admin.ts` answer them, `state.ts` is what the visitor can change. |
| `build.mjs`, `serve.mjs` | Build it, look at it. |

The app itself isn't copied here: `build.mjs` builds `web/` as it stands, so the demo shows whatever the app is now.
Build again after changing the app. If the app starts asking the server for something new, add the answer in `server/`;
until then that one thing says "That isn't part of the demo". Custom libraries and ticket categories use the real
server's own code (`server/src/layout.ts`, `server/src/ticketCategories.ts`).

## Good to know

- **What visitors change** is kept in their tab (sessionStorage) and forgotten when they close it. "Start again" in the
  Demo button's menu does the same at once. The same menu switches between the administrator, the family and a child.
- **Films and music play from the Internet Archive**, so visitors need the internet, and starting can take several
  seconds when the Archive is busy. If a file ever disappears from there, replace its `path` in `catalogue.mjs`.
- **Licences** are on the credits page, made from the catalogue. The older films are public domain by United States law,
  which can differ elsewhere, and music on a silent film's transfer comes with the uploader's copy. Check both before
  using the demo for anything commercial.
- **Switched off**: downloads, YouTube, artwork look-ups, Letterboxd, notifications and converting files. Choosing a
  lower picture quality plays the same file.

## Adding a film or an album

1. Add it to `CLIPS` (and `DISK`) or `ALBUMS` in `catalogue.mjs`, with its licence.
2. `python demo/make-pictures.py` (needs ffmpeg, Chrome, and `pip install playwright pillow`).
3. `node demo/build.mjs`.
