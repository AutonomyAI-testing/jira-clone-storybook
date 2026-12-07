import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { unstable_createRemixStub as createRemixStub } from "@remix-run/testing";
import { ProjectView } from "./project.view";

const project = {
  name: "Jira clone",
  description: "Demo project",
  image: "/images/projects/12.svg",
};

/** Renders the project shell the way the layout route does, at a given URL. */
const renderAt = (pathname: string): string => {
  const RemixStub = createRemixStub([
    {
      path: "/projects/:projectId/*",
      element: <ProjectView {...project} />,
    },
  ]);

  return renderToStaticMarkup(<RemixStub initialEntries={[pathname]} />);
};

const headingOf = (markup: string): string | undefined =>
  /<h1[^>]*>(.*?)<\/h1>/.exec(markup)?.[1];

describe("ProjectView section heading", () => {
  it.each([
    ["board", "Board"],
    ["analytics", "Analytics"],
    ["backlog", "Backlog"],
    ["server-error", "Server error"],
    ["not-found", "Not found"],
  ])("heads the /%s page %s", (section, title) => {
    expect(headingOf(renderAt(`/projects/jira-clone/${section}`))).toBe(title);
  });

  // The issue panel URLs end in the issue id, and an unknown section falls
  // through to the board heading.
  it("keeps the Board heading when the last URL segment is not a section", () => {
    expect(headingOf(renderAt("/projects/jira-clone/board/issue/1"))).toBe(
      "Board"
    );
    expect(headingOf(renderAt("/projects/jira-clone/not-a-section"))).toBe(
      "Board"
    );
  });
});
