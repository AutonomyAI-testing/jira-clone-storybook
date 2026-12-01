import type { Meta, StoryObj } from "@storybook/react";
import { userEvent, within } from "@storybook/testing-library";
import { Tooltip } from "./tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  argTypes: {},
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

const Trigger = ({ label = "Hover over me!" }: { label?: string }) => (
  <div className="rounded bg-background-neutral p-1 text-font">{label}</div>
);

// The bubble only mounts while the pointer is over the trigger, so a still
// capture of this story used to show the bare trigger and none of the tooltip.
// The play function leaves the pointer on the trigger, so the component is on
// screen as soon as the story loads — and in every screenshot taken of it.
export const Default: Story = {
  render: () => (
    <Tooltip title="Tooltip message">
      <Trigger />
    </Tooltip>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByText("Hover over me!"));
  },
};

// `show={false}`: the tooltip renders its child alone. That is how the avatars
// use it — UserAvatar only wraps itself in a tooltip when it is asked for one.
export const Hidden: Story = {
  render: () => (
    <Tooltip title="Tooltip message" show={false}>
      <Trigger label="No tooltip" />
    </Tooltip>
  ),
};
