# Srikanth Bellary

Personal profile site for [srikanthbellary.com](https://srikanthbellary.com) and [srikanthbellary.github.io](https://srikanthbellary.github.io).

Three pages, strictly separate:

- **Home** (`/`): the name and two buttons, PROFESSIONAL and PERSONAL. Nothing else is on it, and it does not scroll.
- **Professional** (`/professional/`): the IT and AI engineering work. A first-person resume with dates, client names and project detail: work, stack, experience, contact. It is not a capabilities brochure.
- **Personal** (`/personal/`): Films & Music, made with AI. The albums, the featured video, the Shorts strip, Coming 2027 and the short films.

Rules that hold across the site:

- Only a click on a Home button leads to a page. Home shows no previews, photos, lists or hints.
- Neither page links to the other or mentions the other's content, in the page or in its metadata. The only way across is the Home link, then the other button. One exception in wording: the Personal introduction says in one sentence what his work is. That introduction and the tagline above it are Srikanth's own text, approved word for word, and are not to be reworded.
- The portrait is used on the Professional page only.
- On the Personal page he is a technologist who makes films and music with AI in his personal time. His credit on the music is "Music Producer, Programmer and Lyricist" and on the three short films of 2024 "Created by Srikanth Bellary". Revenge of The Sentient carries the credit he wrote for it: "Written, directed and edited by Srikanth Bellary. Produced with AI tools." Outside that one credit he is never called an artist, singer, musician, filmmaker or director, on the page or in its metadata. The full rules are at the top of `lib/music.ts`.
- The Personal page names no AI tool, model or vendor, in its words or in its pictures. One exception, approved by Srikanth on Dec 13, 2026: the film card of Revenge of The Sentient embeds the film's post from X, and the text of that post names tools. It shows inside X's frame only. Nothing in the page's own copy, or in this repo, repeats it.

## Screening Room

Dark and cinematic, in the storm palette of the album art:

| Token | Hex | Use |
| --- | --- | --- |
| Storm | `#07090D` | Page |
| Panel | `#10151C` | Cards, plates |
| Slate | `#9AA1AB` | Secondary type |
| Bone | `#E8E5DC` | Type |
| Ember | `#EC7440` | The one accent: rules, numbers, links |
| Blush, Rose | `#F1D6CC`, `#D8577C` | Her Mood Swings only |

Display face: Sofia Sans Extra Condensed. Body: Instrument Sans. Labels: JetBrains Mono. All three are self-hosted `woff2` files under `public/fonts/` (SIL OFL). No runtime font CDN.

## Content

- `lib/content.ts`: the professional record. The chat fact sheet in `chat-api/prompt/context.md` mirrors it.
- `lib/music.ts`: films and music, from the brief of Nov 24, 2026, his correction of Nov 25, the music brief of Dec 11, the brief of Dec 12 (version 2, music and film), which replaces the one of Dec 11, his notes of Dec 13 on the card of Revenge of The Sentient, and the music brief of Dec 19, the day after Abhi Kahani Baaki Hai came out. The rules are listed at the top of the file.
- `lib/seo.ts`: titles, descriptions and share images, one set per page.

Open points are single values in `pending` at the top of `lib/music.ts`: the id of the Hindi music video (set since Dec 19, 2026: it plays in the side slot of the video section), a pre-save link for an album still to come, whether Revenge of The Sentient plays on the page, and whether the Shorts strip plays the Shorts or the silent loops.

Films: `leadFilm` in `lib/music.ts` is the film at the top of the Film section, shown large with its card. `films` holds the three of 2024, shown under it as a row of tiles that play in the theater. For now the lead film opens on YouTube instead of playing on the page: its video is age-restricted there, and YouTube plays such a video only on its own site. When the restriction is lifted, set `pending.filmPlaysHere` to `true` and the poster becomes the player.

The lead film's card has two more things, both asked for by Srikanth on Dec 13, 2026. The first is the film's post on X (`leadFilm.x`), in X's standard embed: a `blockquote` with the class `twitter-tweet` in the dark theme, which X's `widgets.js` turns into the post (`components/XPost.tsx`). It stands beside the poster on a wide screen, and under the card and its numbers on a narrow one, at 550px wide at most. The script is added, async, only when the post comes near the screen, so a visit that never reaches the Film section asks X for nothing; from then on the post and its video load from X without a press, unlike the YouTube videos. Until it has loaded, and wherever X is blocked, a "Watch on X" link stands in its place. The page keeps only the address of the post, never its words. The second is a Highlights row with four numbers of that post (views, likes, bookmarks, reposts) exactly as he gave them (`leadFilm.highlights`). They are a reading taken on Dec 12, 2026 and do not follow the post: to change them, edit the values there. The embed shows X's own live counts, which will differ. This row is the one exception to the rule that the page shows no counts. No other film, song or album shows one.

Releases: each album in `lib/music.ts` has a `status`. While it is `"coming"`, the page shows its date and names the stores, with no links. On release day set `status: "out"` and `out: "Out now"`, and fill `links` with one entry per store that has a confirmed link: a store without one gets no button. The store buttons appear on the album, and the line at the top of the page moves on to the next album still to come. Both albums are out since Dec 18, 2026, so that line is not shown until another album is dated. The album cards run in release order, so what is out comes first. His page on each service is in `profiles`: the Music header and the foot of the Personal page show all six, and the Professional page shows none.

Track lists: the titles are the brief's, word for word. The order of a released album is the one on its public Spotify page.

Singles: `singles` in `lib/music.ts` holds the six that come out ahead of Her Mood Swings, each as a date and a title. They are listed under the Coming 2027 teaser and nowhere else. The list does not follow the calendar: a single stays on it after its date until someone edits the list.

## Media

`public/media/` is built from the web-sized asset delivery by a script, and committed:

```bash
node scripts/prepare-media.mjs <path-to-assets-web>
node scripts/prepare-media.mjs <path-to-assets-web> films/
```

It writes images at the widths the pages ask for (WebP with a JPEG fallback) and copies the silent loops. With a second argument it rebuilds only the images whose name starts with it. It is not part of the site build. Music videos and films are never hosted here: they play from YouTube, and nothing is requested from YouTube until play is pressed.

Two film posters are delivered with the names of tools on them, and the script takes those off before it resizes them: the strip of marks at the foot of the Arcane Legacy poster is cut away, and the line of small print under the title of the Revenge of The Sentient poster is painted over with the black it stands on. The delivered files are not changed. The second poster arrived on Dec 12, 2026 as thumbnail A; it belongs in the delivery's `film/` folder under the name the script gives.

The share images (`public/og.jpg`, `og-professional.jpg`, `og-personal.jpg`, 1200 × 630) are stills of each page's first screen. They leave out what does not belong in a still: the day countdown, the pending YouTube label and the floating Ask button.

## Stack

Next.js App Router, static export: three documents (`/`, `/professional/`, `/personal/`) plus `/privacy/`, which belongs to the Professional page. Links between them are ordinary links. Where the browser supports it, a page is prepared while the pointer rests on a link to it and the change of page is a cross-fade (speculation rules and view transitions); nothing navigates until the link is pressed. GitHub Actions builds `out/` and deploys to GitHub Pages on push to `main`. Custom domain is `srikanthbellary.com` (`CNAME` in the repo root and `public/CNAME`).

```bash
npm install
npm run dev
npm run build
```

Repo settings: Pages → Source → GitHub Actions.

The static export talks to chat only through `NEXT_PUBLIC_CHAT_API_URL` (the public URL of the Vercel function). If that variable is unset, the widget still renders and says the chat is not connected yet.

To wire it after the function is deployed, set the GitHub Actions variable `NEXT_PUBLIC_CHAT_API_URL` to that URL (for example `https://example.vercel.app/api/chat`).

## Chat function

`chat-api/` is a separate Node project. Deploy that directory as its own Vercel project (Root Directory: `chat-api`). Do not add App Router API routes to this Next site.

On the Vercel project, set the environment variable named `NOVITA_API_KEY`. Do not put a key, token, or secret in this repository.

```bash
npm run check:chat
```

## Voice check

`npm run check:voice` fails the build if forbidden names or invented company-site metrics appear in the source. Binary files (images, fonts, video) are skipped.
