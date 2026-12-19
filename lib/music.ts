// Films & Music: the Personal page.
//
// The Personal page and the Professional page are strictly separate. Nothing in this file links to the
// other page or describes its content, and nothing here is imported by it. The one sentence about his
// work is in the introduction, in his own approved words (see `maker.intro`).
//
// The content comes from Srikanth's brief of Nov 24, 2026 ("Website Brief: Music & Film") and the
// asset delivery of the same day. How he is described comes from his correction of Nov 25, 2026,
// which replaces the brief on that point:
//   - he is a technologist who makes films and music with AI in his personal time. He is never called
//     an artist, recording artist, singer, musician, filmmaker or director, on the page or in its metadata
//   - his credit on the music is "Music Producer, Programmer and Lyricist", as he lists it on Spotify
//   - his credit on the three short films of 2024 is "Created by Srikanth Bellary", never "directed" or
//     "generated". The film of Dec 2026 carries the credit he wrote for it: see the brief of Dec 12 below
//   - the videos and films are marked "Made with AI"; for how the songs are marked, see the music brief below
// Rules from the brief that still hold:
//   - titles exactly as spelled here: romanized Telugu and Hindi, English letters only
//   - Nikhil Yadav is credited as lyricist on "Teri Baatein" only
//   - no other artists or songs are named anywhere, including alt text
//   - no lyrics
//   - Her Mood Swings, the album, is shown as "Coming 2027" only: no tracklist or audio
//   - music videos and films play from YouTube; only the silent loops and the images are hosted here
//
// The music brief of Dec 11, 2026, the day Inkaa Kadha Migilundhi came out. Its rules:
//   - his name is always "Srikanth Bellary"
//   - song titles exactly as the brief writes them
//   - the track order follows the public Spotify album page where the two differ. They do: the page keeps
//     the released order, with the brief's titles
//   - only the links the brief gives: three album links, six profile links. Apple Music and JioSaavn have no
//     album link yet, so those two buttons open his page there
//   - every song is AI-assisted, and the words for that are "produced with AI tools". Never live musicians
//     or a band
//   - six singles from Her Mood Swings are listed with it, by title and date only (see `singles`)
//   - the album that is out comes first
//   - no em dashes or en dashes in any new copy
//   - not for this page: other songs, albums or projects; costs, budgets, revenue, stream counts or ad spend;
//     the name of an AI tool, model or vendor; ISRC codes, folder names or file paths; contact details the
//     site does not already show; any release date other than the ones in the brief
//
// The brief of Dec 12, 2026 (version 2, music and film). It replaces the brief of Dec 11 and repeats all of
// it. What it adds:
//   - the short film Revenge of The Sentient, at the top of the Film section, with its card: the title, what
//     it is, when it came out, the logline and the credit, all word for word (see `leadFilm`)
//   - its credit is "Written, directed and edited by Srikanth Bellary. Produced with AI tools." Those are his
//     words for this film, and the one place the page says "directed". Nowhere else is he called a director
//     or a filmmaker, and the films of 2024 keep "Created by Srikanth Bellary"
//   - the page names no AI tool, model or vendor, for the music or for the films. That covers pictures: two
//     posters arrived with such names on them, and scripts/prepare-media.mjs takes the names off
//   - never actors or a film crew, as never live musicians or a band
//   - not for this page, added to the list above: other films
//   - the three films of 2024 follow the new one as a row of tiles: the picture, the title, and its video
// The film is on his YouTube channel, and Srikanth asked for it to be shown from there.
//
// From Srikanth on Dec 13, 2026, for the card of Revenge of The Sentient:
//   - the film's post on X is shown on the card, in X's own embed. The text of that post names AI tools, and
//     he approved that for this embed only. It appears inside X's frame and nowhere else: the page's own
//     words, this file and the rest of the repo still name no tool, and the post is never quoted or copied
//   - a small Highlights row with four numbers of that post, exactly as given: views, likes, bookmarks and
//     reposts, and no others. This sets aside "no stream counts" for this one row of this one film. No other
//     count, cost or number of that kind goes on the page
//   - "Watch on YouTube" stays. There is no separate button to X: the embed leads there. Where the embed
//     cannot load, a plain link to the post stands in its place
//   - the credit stays as it is: he confirmed it
//
// The music brief of Dec 19, 2026, the day after Abhi Kahani Baaki Hai came out. What it changes:
//   - the album is out, with four album links: Spotify, Apple Music, YouTube Music and Amazon Music
//   - its links for JioSaavn and Gaana are not confirmed, so the album has no button for either, and no
//     button to his page there in their place. His JioSaavn page stays among the profiles
//   - its music video is on YouTube and plays in the side slot of the video section (see `pending.hindiVideoId`)
//
// Media lives in public/media/ and is built by scripts/prepare-media.mjs.

/* —— Open points: each is one value to change when Srikanth decides —— */

export const pending = {
  /**
   * The Hindi music video, by its YouTube id: published, and given in the brief of Dec 19, 2026. It plays in
   * the side slot of the video section. With null here, that slot reads "to come".
   */
  hindiVideoId: "ch9tjKM9oo8" as string | null,

  /** A pre-save link for an album that is not out yet, if he sets one up. Shown beside its date when present. */
  preSave: {} as Record<string, string | null>,

  /**
   * Revenge of The Sentient does not play from YouTube on this page yet. On YouTube the video carries the
   * notice "Age-restricted video (requested by uploader)", and YouTube plays such a video only on its own
   * site: inside any other page its player shows "This video is age-restricted and only available on
   * YouTube" (seen on Dec 13, 2026). So the poster and the button open the film on YouTube instead.
   * Once the restriction is lifted, set this to true: the poster becomes the player, as for the music video.
   */
  filmPlaysHere: false,

  /**
   * The delivered Shorts carry lyric lines as burned-in captions, and the brief allows no lyrics.
   * While this is true, the Shorts strip plays the silent loops of the same six songs.
   * To use the Shorts: put the files in public/media/shorts/, list them in `shortFiles` below, set this to false.
   */
  shortsUseLoops: true,

  /**
   * "Mounamga Unna" is spelled that way in the brief and on the released album (checked on the public store
   * pages, Dec 11, 2026). Its small cover art reads "MOUNANGA UNNAA"; that art is shown only as a 42 px
   * thumbnail.
   */
};

/* —— Images —— */

export type Art = { base: string; widths: readonly number[]; width: number; height: number };

const art = (base: string, widths: readonly number[], width: number, height: number): Art => ({
  base: `/media/${base}`,
  widths,
  width,
  height,
});

export const banner = art("storm/banner", [800, 1280, 2000], 2000, 857);

/* —— Who makes this, and how he is credited —— */

// Exact words, both of them. The music credit is the one he lists on Spotify.
const musicCredit = "Music Producer, Programmer and Lyricist";
const filmCredit = "Created by Srikanth Bellary";

export const maker = {
  name: "Srikanth Bellary",
  // Shown under the heading and on every video and film.
  mark: "Made with AI",
  // Shown on every album and track list. The words are the brief's: every song is produced with AI tools.
  songMark: "Produced with AI tools",
  // The tagline under that line, on the first screen only. His words, exactly: sentence case, with the period.
  tagline: "Artistic vision meets engineering precision.",
  // The introduction. Srikanth approved this text on Dec 1, 2026: it is used word for word and is not to be
  // reworded. One sentence says what his work is; nothing here says he uses skills from that work.
  intro:
    "I am a technologist who loves music and film. My work is building enterprise AI. Outside of it, AI lets me chase dreams I have carried for years: making my own songs and films. This is a personal passion, not a side business. All of it is made with AI, with respect for the artists who bring a human touch to both.",
  musicCredit,
  filmCredit,
  credits: `Every song here is produced with AI tools. On the albums I am credited as ${musicCredit}.`,
  story:
    "The albums are one connected story. A love that ended without an ending, told in Telugu, answered by her side of the story in Hindi, then a whole album in her voice.",
  madeWith:
    "The songs are produced with AI tools. The music videos are made with AI, with me as the on-screen subject.",
} as const;

/* Where the music is: his page on each service, in one fixed order. The addresses are the brief's.
   The Music header and the foot of this page show all six. The other page shows none of them. */

export type Service = "Spotify" | "Apple Music" | "YouTube Music" | "JioSaavn" | "Amazon Music" | "YouTube";
export type ServiceLink = { service: Service; url: string };

export const profiles: readonly ServiceLink[] = [
  { service: "Spotify", url: "https://open.spotify.com/artist/12F3zpzFJ7BmmNTMiIDfwQ" },
  { service: "Apple Music", url: "https://music.apple.com/us/artist/srikanth-bellary/6836423172" },
  { service: "YouTube Music", url: "https://music.youtube.com/channel/UCPWI8vGhjRlKpqds2LVxnXA" },
  { service: "JioSaavn", url: "https://www.jiosaavn.com/artist/srikanth-bellary/3hv1kzEbVQ4_" },
  { service: "Amazon Music", url: "https://music.amazon.com/artists/B0HS8HMQFQ" },
  { service: "YouTube", url: "https://www.youtube.com/channel/UCA-dxp8moVqxdzijICpjV6g" },
];

export const profile = (service: Service): string => {
  const found = profiles.find((item) => item.service === service);
  if (!found) throw new Error(`No profile for ${service}`);
  return found.url;
};

// The stores an album is released to. YouTube is where the videos are, so it is not one of them.
const stores: readonly Service[] = ["Spotify", "Apple Music", "YouTube Music", "JioSaavn", "Amazon Music"];

/* —— Albums —— */

export type Track = {
  n: string;
  title: string;
  /** Square art, 128 px. */
  art: string;
  /** Silent vertical loop and its first frame. */
  loop: string;
  still: string;
  credit?: string;
};

/** A link from an album to a store. `to` says where it lands: on the album, or on his page there. */
export type StoreLink = ServiceLink & { to: "album" | "profile" };

export type Album = {
  id: "ikm" | "akbh";
  chapter: string;
  title: string;
  language: string;
  countWord: string;
  date: string;
  iso: string;
  /** "out": released, with a button for each store. "coming": dated, with no links yet. */
  status: "out" | "coming";
  /** The status as the page words it. */
  out: string;
  /** The stores, by name, for the line under an album that is still to come. */
  stores: readonly Service[];
  /** One link per store that has one, once the album is out. */
  links: readonly StoreLink[];
  /** What the title means, and the line under it. The first screen shows these two. */
  meaning: string;
  short: string;
  /**
   * The album's tagline, word for word from the brief, as its two sentences.
   * Where there is one, the album's card shows it in place of the two lines above.
   */
  tagline?: readonly [string, string];
  detail?: string;
  arc: string;
  cover: Art;
  tracks: Track[];
};

const tracks = (album: Album["id"], titles: readonly (string | { title: string; credit: string })[]): Track[] =>
  titles.map((entry, index) => {
    const n = String(index + 1).padStart(2, "0");
    const item = typeof entry === "string" ? { title: entry } : entry;
    return {
      n,
      ...item,
      art: `/media/tracks/${album}-${n}`,
      loop: `/media/loops/${album}-${n}.mp4`,
      still: `/media/loops/${album}-${n}.jpg`,
    };
  });

export const albums: Album[] = [
  {
    id: "ikm",
    chapter: "01",
    title: "Inkaa Kadha Migilundhi",
    language: "Telugu",
    countWord: "Ten songs",
    date: "Fri Dec 11, 2026",
    iso: "2026-12-11",
    status: "out",
    out: "Out now",
    stores,
    // Spotify, YouTube Music and Amazon Music open the album. Apple Music and JioSaavn open his page there,
    // as the brief says: neither has an album link yet.
    links: [
      { service: "Spotify", to: "album", url: "https://open.spotify.com/album/3hlxXcpGLR9zmBDj1QBeZc" },
      { service: "Apple Music", to: "profile", url: profile("Apple Music") },
      {
        service: "YouTube Music",
        to: "album",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_mGnOBAC_EiZLfR_2wYsR4DKNT-24kTAUQ",
      },
      { service: "JioSaavn", to: "profile", url: profile("JioSaavn") },
      { service: "Amazon Music", to: "album", url: "https://music.amazon.com/albums/B0HS8JLFC3" },
    ],
    meaning: "The story isn’t over yet",
    short: "A love that ended without an ending. Ten songs, one story.",
    tagline: [
      "“Inkaa Kadha Migilundhi” means “the story isn’t over yet”.",
      "One story told across 10 songs, ending with her reply in Hindi.",
    ],
    detail: "A cinematic rock album.",
    arc: "Told in Telugu",
    cover: art("albums/ikm-cover", [320, 640, 1200], 1200, 1200),
    // The titles are the brief's, word for word. The order is the released one, read from the public Spotify
    // album page on Dec 11, 2026: the brief lists the same ten songs in another order and says to follow
    // Spotify where the two differ. The number after each title is its place in the brief's list.
    // The brief's Language column, "Telugu" beside the first song and "Hindi" beside her response, is a note
    // about the song and not part of its title.
    tracks: tracks("ikm", [
      "Inkaa Kadha Migilundhi", // 1
      "Nuvvu Cheppina Maatale", // 6
      "Mounamga Unna", // 8
      "Inkaa Kadha Migilundhi (Electric)", // 3
      "Ennaallaina Marchipolenu (Alt Version)", // 5
      "Inkaa Kadha Migilundhi (Beats)", // 2
      "Nuvvu Cheppina Maatale (Mashup)", // 7
      "Inkaa Kadha Migilundhi (Extended)", // 4
      "Tum Samjhe Main Bhool Gayi (Her Response)", // 10
      "Inkaa Kadha Migilundhi (Her Version)", // 9
    ]),
  },
  {
    id: "akbh",
    chapter: "02",
    title: "Abhi Kahani Baaki Hai",
    language: "Hindi",
    countWord: "Eight songs",
    date: "Fri Dec 18, 2026",
    iso: "2026-12-18",
    status: "out",
    out: "Out now",
    stores,
    // All four open the album. There is no JioSaavn button here: the brief of Dec 19, 2026 says to leave that
    // link out until it is confirmed.
    links: [
      { service: "Spotify", to: "album", url: "https://open.spotify.com/album/2PXbPlPlYhN2SXoxzMvacm" },
      {
        service: "Apple Music",
        to: "album",
        url: "https://music.apple.com/us/album/abhi-kahani-baaki-hai/6839754301",
      },
      {
        service: "YouTube Music",
        to: "album",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_mbul6rGvLCuRR6_D6c7o9cPJJrurh_Fac",
      },
      { service: "Amazon Music", to: "album", url: "https://music.amazon.com/albums/B0HSVFMTRY" },
    ],
    meaning: "The story still remains",
    short: "The story continues, in Hindi, with her side finally heard.",
    arc: "Answered in Hindi",
    cover: art("albums/akbh-cover", [320, 640, 1200], 1200, 1200),
    tracks: tracks("akbh", [
      "Abhi Kahani Baaki Hai",
      "Sach Saamne Aa Jaayega",
      "Bhool Nahi Paaya",
      // Credited as lyricist only, never as an artist.
      { title: "Teri Baatein", credit: "Lyrics: Nikhil Yadav" },
      "Tum Samjhe Main Bhool Gayi (Her Response)",
      "Abhi Kahani Baaki Hai (Her Version)",
      "Abhi Kahani Baaki Hai (Acoustic)",
      "Tum Samjhe Main Bhool Gayi (Acoustic)",
    ]),
  },
];

export const [telugu, hindi] = albums;

// The next album to come out, for the line at the top of the page. None once every album is out.
export const nextRelease = albums.find((album) => album.status === "coming") ?? null;

// The album cards run in release order, so what is out comes before what is still to come.
export const albumsByRelease = [...albums].sort((a, b) => a.iso.localeCompare(b.iso));

// The album is shown as "Coming 2027" only: no tracklist or audio. Six of its songs come out first; see `singles`.
export const teaser = {
  chapter: "03",
  title: "Her Mood Swings",
  status: "Coming 2027",
  short: "Twelve moods, one woman’s world.",
  arc: "In her voice",
  cover: art("albums/hms-cover", [320, 640], 640, 640),
  wide: art("albums/hms-wide", [800, 1280, 2000], 2000, 1125),
} as const;

/* Upcoming singles.
   The six singles from Her Mood Swings, exactly as the brief lists them: the date and the title, nothing else.
   No covers, audio or links yet. They are shown with the "Coming 2027" teaser. */

export type Single = { title: string; date: string; iso: string };

export const singles: readonly Single[] = [
  { date: "Dec 26, 2026", iso: "2026-12-26", title: "Sayanthram Velalo" },
  { date: "Dec 30, 2026", iso: "2026-12-30", title: "Naalo Evaro" },
  { date: "Jan 3, 2027", iso: "2027-01-03", title: "Nuvvu Edhuraithe Chaalu" },
  { date: "Jan 3, 2027", iso: "2027-01-03", title: "Ayyayyo Emaindho" },
  { date: "Jan 11, 2027", iso: "2027-01-11", title: "Nee Chupe" },
  { date: "Jan 19, 2027", iso: "2027-01-19", title: "Vadhilipoku" },
];

/* —— Video —— */

// Embedded from YouTube, never hosted here. The 16:9 album poster is its still.
export const featuredVideo = {
  id: "TzhspZLw6_k",
  title: "Inkaa Kadha Migilundhi",
  kind: "Title-track music video",
  poster: art("video/ikm-poster", [640, 960, 1600], 1600, 897),
} as const;

// The Hindi music video, in the side slot. Its id is pending.hindiVideoId; the album cover is its still.
export const nextVideo = {
  title: hindi.title,
  kind: "Music video",
} as const;

export const youtube = {
  watch: (id: string) => `https://youtu.be/${id}`,
  embed: (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`,
};

/* —— Shorts strip —— */

export type Short = { n: string; album: string; title: string; src: string; still: string; kind: string };

// For when the Shorts themselves are used (see pending.shortsUseLoops): file base names in public/media/shorts/.
const shortFiles: { album: string; title: string; file: string }[] = [];

const loopStandIns: [Album, number][] = [
  [telugu, 0],
  [telugu, 3],
  [telugu, 8],
  [hindi, 0],
  [hindi, 1],
  [hindi, 2],
];

// Each is labelled with its album by number, not by language: the Telugu album holds one song in Hindi.
export const shorts: Short[] = pending.shortsUseLoops
  ? loopStandIns.map(([album, index], i) => ({
      n: String(i + 1).padStart(2, "0"),
      album: `Album ${album.chapter}`,
      title: album.tracks[index].title,
      src: album.tracks[index].loop,
      still: album.tracks[index].still,
      kind: "silent loop",
    }))
  : shortFiles.map((item, i) => ({
      n: String(i + 1).padStart(2, "0"),
      album: item.album,
      title: item.title,
      src: `/media/shorts/${item.file}.mp4`,
      still: `/media/shorts/${item.file}.jpg`,
      kind: "vertical Short",
    }));

/* Film.
   The latest film leads the section, large. The three films of 2024 follow it as a row of tiles. */

// The card of the latest film, word for word from the brief of Dec 12, 2026. The credit is his own for this
// film and is shown as one piece. The id is its video on his YouTube channel (4:13, published Dec 8, 2026).
// The poster is thumbnail A of the delivery; see scripts/prepare-media.mjs for the one line taken off it.
export const leadFilm = {
  id: "1s7J8FIgcLU",
  title: "Revenge of The Sentient",
  kind: ["AI short film", "Satirical sci-fi dark comedy", "About 4 minutes"],
  released: "Dec 8, 2026",
  iso: "2026-12-08",
  logline: "Machines invade the city. One of them stops mid-aim over an office worker, because it remembers him.",
  credit: "Written, directed and edited by Srikanth Bellary. Produced with AI tools.",
  poster: art("films/revenge-of-the-sentient", [640, 1200], 1200, 675),
  // The film's post on X, of Dec 8, 2026. The card shows it in X's own embed (components/XPost.tsx), which
  // needs this address and nothing more. The words of the post are not kept here, and are not to be.
  x: "https://x.com/srikanthbellary/status/2130266941784739991",
  // Four numbers of that post, as Srikanth read them on X on Dec 12, 2026 at 10:40 PM ET and asked for them
  // to be shown: exact, these four only. They are a reading of that moment and do not follow the post.
  // The caption says where and when: the post was then in its fifth day.
  highlights: {
    caption: "On X, first week",
    items: [
      { value: "106,676", label: "views" },
      { value: "2,752", label: "likes" },
      { value: "420", label: "bookmarks" },
      { value: "121", label: "reposts" },
    ],
  },
} as const;

// The three films of 2024, as tiles: the picture, the title, and its video. They share one credit,
// maker.filmCredit, shown once above the row. Titles and video ids are as they have been since November.
export const films = [
  {
    id: "0DP5xM08-BY",
    poster: art("films/apocalyptic-roulette", [640, 1280], 1280, 720),
    title: "Apocalyptic Roulette",
    year: "2024",
    length: "4:07",
  },
  {
    id: "nPKHiBuatT0",
    poster: art("films/no-planet-for-humans", [640, 1280], 1280, 720),
    title: "No Planet for Humans",
    year: "2024",
    length: "2:02",
  },
  {
    id: "44SAZqUQStQ",
    poster: art("films/arcane-legacy", [640, 1120], 1120, 630),
    title: "Arcane Legacy",
    year: "2024",
    length: "1:30",
  },
] as const;
