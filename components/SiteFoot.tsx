import { person } from "@/lib/content";
import { ArrowUpRight } from "./icons";

type SiteFootProps = {
  privacy?: boolean;
  /**
   * Places to listen, shown as a row of buttons above the foot line. Only the Films & Music page passes
   * this. A page that does not pass it shows nothing about music, here or anywhere else.
   */
  listen?: readonly { service: string; url: string }[];
};

/** The foot of a page. It links home and nowhere else on the site, except to the privacy note where one applies. */
export function SiteFoot({ privacy = false, listen }: SiteFootProps) {
  return (
    <footer className="foot">
      {listen?.length ? (
        <nav className="foot-listen" aria-label="Music profiles, footer">
          <span>Listen on</span>
          <ul>
            {listen.map((item) => (
              <li key={item.service}>
                <a
                  className="btn btn-ghost btn-small"
                  href={item.url}
                  rel="noreferrer"
                  aria-label={`${person.name} on ${item.service}`}
                >
                  {item.service} <ArrowUpRight size={13} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      <span>
        © {new Date().getFullYear()} {person.name}
      </span>
      <a href="/">Home</a>
      {privacy ? <a href="/privacy/">Privacy</a> : null}
      <span>srikanthbellary.com</span>
      <a href="#top" className="foot-top">
        Back to top <ArrowUpRight size={14} />
      </a>
    </footer>
  );
}
