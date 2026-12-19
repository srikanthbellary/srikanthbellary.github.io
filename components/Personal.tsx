import { person } from "@/lib/content";
import {
  albums,
  albumsByRelease,
  featuredVideo,
  films,
  hindi,
  leadFilm,
  maker,
  nextRelease,
  nextVideo,
  pending,
  profiles,
  shorts,
  singles,
  teaser,
  telugu,
  youtube,
  type Album,
  type Service,
} from "@/lib/music";
import { StormBackdrop } from "./Backdrops";
import { ArrowDown, ArrowUpRight, Play } from "./icons";
import { AlbumTracks, ShortsStrip } from "./Loops";
import { Picture } from "./Picture";
import { LiteYouTube, TheaterButton } from "./Video";
import { XPost } from "./XPost";

// The Personal page: Films & Music, made with AI, and nothing else.
// It links home and never to the other page, and it does not mention that page's content.
// From lib/content.ts it takes only the name and the location.
// How he is described and credited is fixed in lib/music.ts (see the rules at the top of that file).

function Labels({ items }: { items: readonly string[] }) {
  return (
    <p className="label label-row">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </p>
  );
}

type SectionHeadProps = {
  n: string;
  id: string;
  title: React.ReactNode;
  children: React.ReactNode;
  /** A row under the title and the note, the full width of the section. */
  below?: React.ReactNode;
};

function SectionHead({ n, id, title, children, below }: SectionHeadProps) {
  return (
    <header className="sec-head">
      <p className="sec-n">
        <span>{n}</span>
        <span>{id}</span>
      </p>
      <h2>{title}</h2>
      <div className="sec-aside">{children}</div>
      {below}
    </header>
  );
}

// The three services shown beside the introduction. All six are in the Music header and at the foot of the page.
const heroServices: readonly Service[] = ["Spotify", "Apple Music", "YouTube"];

/* —— Hero: Films & Music, then what is showing now —— */

export function PersonalHero() {
  return (
    <section className="hero hero-per" id="intro" aria-label="Introduction" data-area="music">
      <p className="id-meta">
        <span>{person.name}</span>
        <span>{person.location}</span>
        {nextRelease ? (
          <span>
            Next release <b>{nextRelease.date}</b>
          </span>
        ) : null}
      </p>

      <div className="id id-plain">
        <div className="id-name">
          <h1>
            Films <em>&amp;</em> Music
          </h1>
          <p className="id-roles">
            <span>{maker.mark}</span>
          </p>
          <p className="id-tagline">{maker.tagline}</p>
        </div>
      </div>

      <div className="id-about">
        <p>{maker.intro}</p>
        <ul className="platforms">
          {profiles
            .filter((item) => heroServices.includes(item.service))
            .map((item) => (
              <li key={item.service}>
                <a className="btn btn-ghost" href={item.url} rel="noreferrer">
                  {item.service} <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
        </ul>
      </div>

      <div className="screen">
        <div className="screen-bg" aria-hidden="true">
          <StormBackdrop sizes="100vw" eager />
        </div>

        <div className="screen-hud">
          <p>
            <span className="rec" aria-hidden="true" />
            Now showing <b>Album {telugu.chapter}</b>
          </p>
          <p>
            {telugu.date} <b>{telugu.out}</b>
          </p>
        </div>

        <div className="screen-main">
          <div className="title-card">
            <Labels items={[`Album ${telugu.chapter}`, telugu.language, telugu.out]} />
            <h2>{telugu.title}</h2>
            <p className="title-meaning">“{telugu.meaning}.”</p>
            <p className="title-line">{telugu.short}</p>
            <div className="title-cta">
              <TheaterButton className="btn btn-solid" id={featuredVideo.id} title={featuredVideo.title}>
                <Play size={16} /> Watch the title-track video
              </TheaterButton>
              <a className="btn btn-ghost" href="#music">
                Albums, Shorts &amp; films <ArrowDown size={14} />
              </a>
            </div>
          </div>

          <a className="record" href={`#album-${telugu.id}`}>
            <Picture art={telugu.cover} sizes="(max-width: 900px) 132px, 290px" alt={`${telugu.title}: album cover`} eager />
            <span className="record-tag">{telugu.out}</span>
          </a>
        </div>
      </div>

      <nav className="rail" aria-label="Releases and films">
        {albums.map((album) => (
          <a className="rail-item" href={`#album-${album.id}`} key={album.id}>
            <span className="rail-n">{album.chapter}</span>
            <b>{album.title}</b>
            <i>
              {album.language} · {album.out}
            </i>
          </a>
        ))}
        <a className="rail-item rail-rose" href="#coming-2027">
          <span className="rail-n">{teaser.chapter}</span>
          <b>{teaser.title}</b>
          <i>{teaser.status}</i>
        </a>
        <a className="rail-item rail-film" href="#film">
          <span className="rail-n">Film</span>
          <b>Short films</b>
          <i>{leadFilm.title}</i>
          <span className="rail-poster">
            <Picture art={leadFilm.poster} sizes="72px" alt="" />
          </span>
        </a>
      </nav>
    </section>
  );
}

/* —— The albums —— */

function AlbumCard({ album }: { album: Album }) {
  const stores = album.stores;
  const preSave = pending.preSave[album.id];

  return (
    <article className="album" id={`album-${album.id}`} data-reveal>
      <div className="album-cover">
        <Picture art={album.cover} sizes="(max-width: 900px) 92vw, 34vw" alt={`${album.title}: album cover`} />
        <p className="album-out">{album.out}</p>
      </div>

      <AlbumTracks album={album} note={maker.songMark}>
        <Labels items={[`Album ${album.chapter}`, album.language, album.date]} />
        <h3>{album.title}</h3>
        <p className="album-meaning">{album.tagline ? album.tagline[0] : `“${album.meaning}.”`}</p>
        <p className="album-line">
          {album.tagline ? album.tagline[1] : album.short}
          {album.detail ? <span> {album.detail}</span> : null}
        </p>
        <p className="credit">
          <b>{maker.songMark}</b>
          <span>{maker.name}</span>
          <i>{maker.musicCredit}</i>
        </p>

        {album.status === "out" ? (
          <div className="listen listen-out">
            <p>
              <b>{album.out}</b> Listen on
            </p>
            <ul className="stores">
              {album.links.map((link) => (
                <li key={link.service}>
                  <a
                    className="btn btn-ghost btn-small"
                    href={link.url}
                    rel="noreferrer"
                    aria-label={`${link.to === "album" ? album.title : maker.name} on ${link.service}`}
                  >
                    {link.service} <ArrowUpRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="listen">
            <p>
              <b>{album.out}</b> on {stores.slice(0, -1).join(", ")} and {stores[stores.length - 1]}.
            </p>
            {preSave ? (
              <a className="text-link" href={preSave} rel="noreferrer">
                Pre-save <ArrowUpRight size={14} />
              </a>
            ) : null}
          </div>
        )}
      </AlbumTracks>
    </article>
  );
}

export function Music() {
  return (
    <section className="sec music" id="music" data-spy data-area="music">
      <SectionHead
        n="01"
        id="Music"
        title={
          <>
            The <em>albums</em>
          </>
        }
        below={
          <nav className="profiles" aria-label="Music profiles">
            <p className="label">Listen on</p>
            <ul>
              {profiles.map((item) => (
                <li key={item.service}>
                  <a
                    className="btn btn-ghost"
                    href={item.url}
                    rel="noreferrer"
                    aria-label={`${maker.name} on ${item.service}`}
                  >
                    {item.service} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      >
        <p className="lead">{maker.story}</p>
        <p>{maker.credits}</p>
      </SectionHead>

      <ol className="arc" data-reveal>
        {albums.map((album) => (
          <li key={album.id}>
            <a href={`#album-${album.id}`}>
              <Picture art={album.cover} sizes="92px" alt="" />
              <span className="label">
                {album.chapter} · {album.arc}
              </span>
              <b>{album.title}</b>
              <i>{album.out}</i>
            </a>
          </li>
        ))}
        <li className="arc-rose">
          <a href="#coming-2027">
            <Picture art={teaser.cover} sizes="92px" alt="" />
            <span className="label">
              {teaser.chapter} · {teaser.arc}
            </span>
            <b>{teaser.title}</b>
            <i>{teaser.status}</i>
          </a>
        </li>
      </ol>

      <div className="albums">
        {albumsByRelease.map((album) => (
          <AlbumCard album={album} key={album.id} />
        ))}
      </div>
    </section>
  );
}

/* —— Featured video —— */

export function FeaturedVideo() {
  return (
    <section className="sec-cont" id="video" data-spy data-area="music">
      <div className="feature" data-reveal>
        <div className="feature-main">
          <LiteYouTube
            id={featuredVideo.id}
            title={`${featuredVideo.title}: ${featuredVideo.kind.toLowerCase()}`}
            play={<Play size={34} />}
          >
            <Picture
              art={featuredVideo.poster}
              sizes="(max-width: 900px) 92vw, 66vw"
              alt={`${featuredVideo.title}: ${featuredVideo.kind.toLowerCase()}, video still`}
            />
          </LiteYouTube>
          <div className="feature-cap">
            <Labels items={["Featured video", featuredVideo.kind, maker.mark]} />
            <h3>{featuredVideo.title}</h3>
            <a className="text-link" href={youtube.watch(featuredVideo.id)} rel="noreferrer">
              Watch on YouTube <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <aside className="feature-side">
          <p className="label">How it is made</p>
          <p className="made">{maker.madeWith}</p>
          {pending.hindiVideoId ? (
            <LiteYouTube id={pending.hindiVideoId} title={`${nextVideo.title}: ${nextVideo.kind.toLowerCase()}`} play={<Play size={24} />}>
              <Picture
                className="yt-cover"
                art={hindi.cover}
                sizes="(max-width: 900px) 92vw, 26vw"
                alt={`${nextVideo.title}: album cover`}
              />
            </LiteYouTube>
          ) : (
            <div className="pending-video">
              <span className="slot">
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <b>To come</b>
              </span>
            </div>
          )}
          <Labels items={pending.hindiVideoId ? [nextVideo.kind, nextVideo.title, maker.mark] : ["Next video", nextVideo.title]} />
          {pending.hindiVideoId ? (
            <a
              className="text-link"
              href={youtube.watch(pending.hindiVideoId)}
              rel="noreferrer"
              aria-label={`Watch ${nextVideo.title} on YouTube`}
            >
              Watch on YouTube <ArrowUpRight size={14} />
            </a>
          ) : null}
        </aside>
      </div>
    </section>
  );
}

/* —— Shorts —— */

export function Shorts() {
  return (
    <section className="sec-cont" id="shorts" data-spy data-area="music">
      <div className="shorts" data-reveal>
        <div className="sub-head">
          <h3>Shorts</h3>
          <p>Vertical cuts from both albums. Silent; they play when you point at them or tap them.</p>
        </div>
        <ShortsStrip shorts={shorts} />
      </div>
    </section>
  );
}

/* Coming 2027: the name, the line and the art. Under them, the singles that come out first:
   the date and the title of each, nothing else. */

export function Coming() {
  return (
    <section className="sec-cont" id="coming-2027" data-spy data-area="music">
      <article className="coming" data-reveal>
        <div className="coming-copy">
          <p className="coming-tag">{teaser.status}</p>
          <h3>{teaser.title}</h3>
          <p className="coming-line">{teaser.short}</p>
          <p className="coming-note">
            <span>Album {teaser.chapter}</span>
            <span>{teaser.arc}</span>
          </p>
        </div>
        <div className="coming-art">
          <Picture art={teaser.wide} sizes="(max-width: 900px) 92vw, 54vw" alt={`${teaser.title}: cover art`} />
        </div>
        <div className="singles">
          <h4>Upcoming singles</h4>
          <ol>
            {singles.map((single) => (
              <li key={single.title}>
                <time dateTime={single.iso}>{single.date}</time>
                <b>{single.title}</b>
              </li>
            ))}
          </ol>
        </div>
      </article>
    </section>
  );
}

/* Short films: the latest one large, with its card. Under it, the three of 2024 as a row of tiles. */

export function Films() {
  const watch = youtube.watch(leadFilm.id);
  const poster = (
    <Picture art={leadFilm.poster} sizes="(max-width: 1180px) 92vw, 66vw" alt={`${leadFilm.title}: film poster`} />
  );

  return (
    <section className="sec films" id="film" data-spy data-area="music">
      <SectionHead
        n="02"
        id="Film"
        title={
          <>
            Short <em>films</em>
          </>
        }
      >
        <p className="lead">The latest film first, then three from {films[0].year}.</p>
        {pending.filmPlaysHere ? (
          <p>Press play to watch here, or open a film on YouTube. Nothing loads from YouTube until you press play.</p>
        ) : (
          <p>
            {leadFilm.title} opens on YouTube. The three from {films[0].year} play here, and nothing loads from
            YouTube until you press play.
          </p>
        )}
      </SectionHead>

      <article className="film-lead" data-reveal>
        {pending.filmPlaysHere ? (
          <LiteYouTube id={leadFilm.id} title={leadFilm.title} play={<Play size={34} />}>
            {poster}
          </LiteYouTube>
        ) : (
          <a className="film-poster" href={watch} rel="noreferrer" aria-label={`Watch ${leadFilm.title} on YouTube`}>
            {poster}
            <span className="film-mark" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
          </a>
        )}

        <div className="film-card">
          <div className="film-card-head">
            <p className="label label-row">
              {leadFilm.kind.map((item) => (
                <span key={item}>{item}</span>
              ))}
              <span>
                Released <time dateTime={leadFilm.iso}>{leadFilm.released}</time>
              </span>
            </p>
            <h3>{leadFilm.title}</h3>
          </div>
          <div className="film-card-body">
            <p className="film-card-logline">{leadFilm.logline}</p>
            <p className="film-card-credit">{leadFilm.credit}</p>
            <a className="btn btn-solid" href={watch} rel="noreferrer" aria-label={`Watch ${leadFilm.title} on YouTube`}>
              Watch on YouTube <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="film-stats">
          <div className="film-stats-head">
            <h4>Highlights</h4>
            <p>{leadFilm.highlights.caption}</p>
          </div>
          <ul>
            {leadFilm.highlights.items.map((item) => (
              <li key={item.label}>
                <b>{item.value}</b> <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <XPost url={leadFilm.x} link="Watch on X" label={`Watch ${leadFilm.title} on X`} />
      </article>

      <div className="film-earlier" data-reveal>
        <div className="film-earlier-head">
          <h3>Earlier films</h3>
          <Labels items={[films[0].year, maker.filmCredit, maker.mark]} />
        </div>
        <ul className="film-tiles">
          {films.map((film) => (
            <li className="film-tile" key={film.id}>
              <TheaterButton className="film-thumb" id={film.id} title={film.title} label={`Play ${film.title}`}>
                <Picture art={film.poster} sizes="(max-width: 600px) 42vw, 30vw" alt={`${film.title}: video still`} />
                <span className="film-mark" aria-hidden="true">
                  <Play size={16} />
                </span>
              </TheaterButton>
              <div className="film-tile-text">
                <Labels items={[film.year, film.length]} />
                <h4>{film.title}</h4>
                <a
                  className="text-link"
                  href={youtube.watch(film.id)}
                  rel="noreferrer"
                  aria-label={`Watch ${film.title} on YouTube`}
                >
                  Watch on YouTube <ArrowUpRight size={14} />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
