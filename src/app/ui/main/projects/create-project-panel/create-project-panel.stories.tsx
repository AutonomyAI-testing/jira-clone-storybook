import type { Meta, StoryObj } from "@storybook/react";
import { usersMock } from "@domain/user";
import { withRemixStub, withMainContext } from "@app/stories/utils";
import { CreateProjectPanelView } from "./create-project-panel.view";

const meta: Meta<typeof CreateProjectPanelView> = {
  title: "Pages/Projects/CreateProjectPanelView",
  component: CreateProjectPanelView,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    users: {
      control: {
        type: "object",
      },
    },
  },
  decorators: [(Story) => withRemixStub(withMainContext(Story))],
};

export default meta;
type Story = StoryObj<typeof CreateProjectPanelView>;

// The /projects/new route passes no `project`, so the panel opens empty in
// create mode. The optional `project` prop stays on the component for a future
// edit mode, but nothing in the app passes it today.
export const Default: Story = {
  args: {
    users: usersMock,
  },
};
