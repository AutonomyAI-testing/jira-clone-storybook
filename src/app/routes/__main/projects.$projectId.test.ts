import { beforeEach, describe, expect, it, vi } from "vitest";
import type { DataFunctionArgs } from "@remix-run/node";
import type { ProjectSummary } from "@domain/project";
import { getProjectSummary } from "@infrastructure/db/project";
import { loader as projectLoader } from "./projects.$projectId";

// Hoisted above the imports by vitest, so the route loads the mocked module.
vi.mock("@infrastructure/db/project", () => ({
  getProjectSummary: vi.fn(),
}));

const PROJECT_ID = "jira-clone";

const projectSummary: ProjectSummary = {
  id: PROJECT_ID,
  name: "JIRA Clone",
  description: "Software project",
  image: "/images/default-project.png",
  createdAt: new Date("2023-01-01 10:00").valueOf(),
};

const mockGetProjectSummary = vi.mocked(getProjectSummary);

const load = async (path: string): Promise<Response> => {
  const args: DataFunctionArgs = {
    request: new Request(`http://localhost${path}`),
    params: { projectId: PROJECT_ID },
    context: {},
  };

  // The loader answers either a redirect or a json payload, both Responses.
  return (await projectLoader(args)) as Response;
};

describe("project layout route loader", () => {
  beforeEach(() => {
    mockGetProjectSummary.mockReset();
    mockGetProjectSummary.mockResolvedValue(projectSummary);
  });

  it("redirects the project address ending in a slash to the board, carrying its query", async () => {
    const response = await load(`/projects/${PROJECT_ID}/?sortBy=priority`);

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe(`/projects/${PROJECT_ID}/board?sortBy=priority`);
  });

  it("redirects the bare project address to the board without inventing a query", async () => {
    const response = await load(`/projects/${PROJECT_ID}`);

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe(`/projects/${PROJECT_ID}/board`);
  });

  it("serves a section address ending in a slash instead of sending it to the board", async () => {
    const board = await load(`/projects/${PROJECT_ID}/board/`);
    const analytics = await load(`/projects/${PROJECT_ID}/analytics/`);

    expect(board.status).toBe(200);
    expect(analytics.status).toBe(200);
    await expect(board.json()).resolves.toEqual({ projectSummary });
    await expect(analytics.json()).resolves.toEqual({ projectSummary });
  });

  it("still refuses a project that does not exist", async () => {
    mockGetProjectSummary.mockResolvedValue(null);

    const thrown = await load(`/projects/${PROJECT_ID}/`).catch((error: unknown) => error);

    expect(thrown).toBeInstanceOf(Response);
    expect((thrown as Response).status).toBe(404);
  });
});
