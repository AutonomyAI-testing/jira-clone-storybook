import type { Meta, StoryObj } from "@storybook/react";
import { projectMock1, Project } from "@domain/project";
import { withMainContext, withRemixStub } from "@app/stories/utils";
import { BoardView } from "./board.view";

const emptyProject: Project = {
  ...projectMock1,
  categories: projectMock1.categories.map((category) => ({
    ...category,
    issues: [],
  })),
};

const meta: Meta<typeof BoardView> = {
  title: "Pages/Project/Board/BoardView",
  component: BoardView,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    project: {
      control: {
        type: "object",
      },
    },
  },
  decorators: [
    // The board is a full-height layout: its columns measure their own height
    // on mount, so the story frame needs a definite height for them to fill.
    // Inline style so the frame does not depend on a Tailwind class that the
    // pre-compiled stylesheet would have to be rebuilt to contain.
    (Story) =>
      withRemixStub(
        withMainContext(() => (
          <div className="w-full" style={{ height: 640 }}>
            <Story />
          </div>
        ))
      ),
  ],
};

export default meta;
type Story = StoryObj<typeof BoardView>;

export const Default: Story = {
  args: {
    project: projectMock1,
  },
};

export const EmptyBoard: Story = {
  args: {
    project: emptyProject,
  },
};
