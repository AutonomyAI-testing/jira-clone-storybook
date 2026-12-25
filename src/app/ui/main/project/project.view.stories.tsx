import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { unstable_createRemixStub as createRemixStub } from "@remix-run/testing";
import { fireEvent, within } from "@storybook/testing-library";
import { projectMock1 } from "@domain/project";
import { ProjectView } from "./project.view";

const sectionRoutes = [
  "board",
  "analytics",
  "backlog",
  "server-error",
  "not-found",
];

// ProjectView renders the project shell around an <Outlet/> whose content belongs
// to the section's own route, so the stub nests the section routes under the
// project layout and opens one of them — that is what marks its sidebar item as
// current. The section's page itself is the board / analytics view, shown by its
// own story.
const withSectionAt =
  (section: string): Decorator =>
  function ProjectRouteStub(Story) {
    const RemixStub = createRemixStub([
      {
        path: "/projects/:projectId",
        element: <Story />,
        children: sectionRoutes.map((path) => ({ path, element: <></> })),
      },
    ]);

    return (
      <div className="h-screen w-full">
        <RemixStub initialEntries={[`/projects/jira-clone/${section}`]} />
      </div>
    );
  };

const meta: Meta<typeof ProjectView> = {
  title: "Pages/Project/ProjectView",
  component: ProjectView,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    name: projectMock1.name,
    description: projectMock1.description,
    image: "/images/projects/1.svg",
  },
};

export default meta;
type Story = StoryObj<typeof ProjectView>;

export const Default: Story = {
  decorators: [withSectionAt("board")],
};

export const AnalyticsSection: Story = {
  decorators: [withSectionAt("analytics")],
};

export const SidebarCollapsed: Story = {
  decorators: [withSectionAt("board")],
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole("button", {
      name: "Toggle sidebar",
    });
    fireEvent.click(toggle);
    // Let the sidebar's 300 ms width/opacity transition settle.
    await new Promise((resolve) => setTimeout(resolve, 400));
  },
};
