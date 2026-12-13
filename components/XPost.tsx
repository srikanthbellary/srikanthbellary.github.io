"use client";

import { useEffect, useRef } from "react";

// A post on X, shown by X's standard embed: a blockquote marked "twitter-tweet", which X's script widgets.js
// replaces with the post in a frame of its own. The embed is asked for in X's dark theme, as the page is dark,
// and with X's "do not track" setting.
// The script is added, async, only when the blockquote comes near the screen, so a visit that never gets that
// far asks X for nothing. Until the post is there, and wherever X's script cannot run, the blockquote holds a
// plain link to the post.
// The words of the post are never written here: they appear inside X's frame and nowhere else.
const WIDGETS = "https://platform.twitter.com/widgets.js";

// How far ahead of the screen the post starts to load.
const AHEAD = "1200px 0px";

// How long the post's room is held open for it before it is given back.
const PATIENCE = 15000;

type Twttr = {
  ready: (run: (twttr: Twttr) => void) => void;
  widgets: { load: (within?: HTMLElement) => void };
  events: { bind: (name: "rendered", run: (event: { target: Element }) => void) => void };
};

let widgets: Promise<Twttr> | undefined;

function loadWidgets() {
  widgets ??= new Promise<Twttr>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = WIDGETS;
    script.async = true;
    script.onload = () => {
      const twttr = (window as unknown as { twttr?: Twttr }).twttr;
      if (twttr) twttr.ready(resolve);
      else reject(new Error("X's script did not start"));
    };
    script.onerror = () => {
      script.remove();
      widgets = undefined;
      reject(new Error("X's script did not load"));
    };
    document.head.append(script);
  });
  return widgets;
}

// For the words and the attribute values of the markup below.
const text = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

// The same arrow as the other links that leave the site (ArrowUpRight in ./icons).
const ARROW =
  '<svg class="ico" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">' +
  '<path d="M7 17 17 7M8.5 7H17v8.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

type XPostProps = {
  /** The address of the post on X. */
  url: string;
  /** What the link says while it stands in for the post. */
  link: string;
  /** What the link is called in full, for a reader that hears it out of context. */
  label: string;
};

export function XPost({ url, link, label }: XPostProps) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let patience: number | undefined;
    // While the post loads, the stylesheet may hold its room open. Once it is there, or X has not answered,
    // the room is the post's own again. If X's script does not load at all, the link stays where it is.
    const settled = () => {
      window.clearTimeout(patience);
      delete node.dataset.state;
    };
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        node.dataset.state = "loading";
        patience = window.setTimeout(settled, PATIENCE);
        loadWidgets().then((twttr) => {
          twttr.events.bind("rendered", (event) => {
            if (node.contains(event.target)) settled();
          });
          twttr.widgets.load(node);
        }, settled);
      },
      { rootMargin: AHEAD },
    );
    near.observe(node);
    return () => {
      near.disconnect();
      settled();
    };
  }, []);

  // X's script takes the blockquote out of the page and puts its frame in its place, so the blockquote is
  // handed over as markup: React never looks inside.
  const markup =
    `<blockquote class="twitter-tweet" data-theme="dark" data-dnt="true">` +
    `<a class="btn btn-ghost" href="${text(url)}" rel="noreferrer" aria-label="${text(label)}">${text(link)} ${ARROW}</a>` +
    `</blockquote>`;

  return <div className="x-post" ref={host} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: markup }} />;
}
