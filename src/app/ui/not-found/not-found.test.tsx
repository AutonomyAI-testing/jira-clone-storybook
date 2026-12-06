import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import NotFound404Route from "@app/routes/404";

// The `/404` address serves this screen. The whole route is rendered, not only the
// view it returns, so a broken wiring between the two fails these tests as well.
const markup = renderToStaticMarkup(<NotFound404Route />);

const openingTag = (html: string): string =>
  html.slice(0, html.indexOf(">") + 1);

const classList = (html: string): string[] => {
  const className = openingTag(html).match(/class="([^"]*)"/)?.[1];
  return className ? className.split(" ") : [];
};

const illustrationSrc = (html: string): string | undefined =>
  html.match(/<img[^>]*\ssrc="([^"]*)"/)?.[1];

const link = (html: string): { href: string; label: string } | undefined => {
  const anchor = html.match(/<a\s[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/);
  return anchor ? { href: anchor[1], label: anchor[2] } : undefined;
};

describe("the not-found screen at /404", () => {
  it("shows the shared 404 illustration", () => {
    expect(illustrationSrc(markup)).toBe("/images/error-404.svg");
  });

  it("links back to the projects list", () => {
    expect(link(markup)).toEqual({
      href: "/projects",
      label: "This page does not exist. Go to the projects page",
    });
  });

  it("centres the screen on the page", () => {
    expect(classList(markup)).toEqual(
      expect.arrayContaining([
        "flex",
        "h-full",
        "items-center",
        "justify-center",
      ])
    );
  });
});
