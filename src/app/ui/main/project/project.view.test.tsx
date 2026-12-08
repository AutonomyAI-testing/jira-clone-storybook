import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { unstable_createRemixStub as createRemixStub } from "@remix-run/testing";
import { ProjectView } from "@app/ui/main/project";

/**
 * The project shell picks its section heading from the last pathname segment.
 * Renders the real view inside a Remix router so `useLocation` reports the
 * address under test, and reads back the rendered `<h1>`.
 */
const renderHeadingAt = (pathname: string): string => {
  const shell = (
    <ProjectView
      name="Jira clone"
      description="A project"
      image="/images/default-project.png"
    />
  );

  const RemixStub = createRemixStub([
    { path: "/projects/:projectId", element: shell },
    { path: "/projects/:projectId/:section", element: shell },
    { path: "/projects/:projectId/:section/issue/:issueId", element: shell },
  ]);

  const markup = renderToStaticMarkup(
    <RemixStub initialEntries={[pathname]} />
  );
  const heading = markup.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);

  return heading ? heading[1] : "";
};

describe("ProjectView section heading", () => {
  it("names the section of an address that ends in a slash", () => {
    expect(renderHeadingAt("/projects/jira-clone/analytics/")).toBe(
      "Analytics"
    );
    expect(renderHeadingAt("/projects/jira-clone/board/")).toBe("Board");
  });

  it("still names the section of an address without a trailing slash", () => {
    expect(renderHeadingAt("/projects/jira-clone/analytics")).toBe("Analytics");
    expect(renderHeadingAt("/projects/jira-clone/board")).toBe("Board");
  });

  it("falls back to the board for an address with no section and for an unknown one", () => {
    expect(renderHeadingAt("/projects/jira-clone/")).toBe("Board");
    expect(renderHeadingAt("/projects/jira-clone")).toBe("Board");
    expect(renderHeadingAt("/projects/jira-clone/board/issue/issue-1")).toBe(
      "Board"
    );
  });
});
