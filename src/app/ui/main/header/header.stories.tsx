import type { Meta, StoryObj } from "@storybook/react";
import { waitFor } from "@storybook/testing-library";
import { withMainContext, withRemixStub } from "@app/stories/utils";
import { Header } from "./header";

const meta: Meta<typeof Header> = {
  title: "Pages/Main/Header",
  component: Header,
  parameters: {
    layout: "top",
  },
  decorators: [
    (Story) => (
      <div className="w-full">{withRemixStub(withMainContext(Story))}</div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {};

export const UserMenuOpen: Story = {
  play: async () => {
    const triggers = document.querySelectorAll<HTMLButtonElement>(
      "header > section:last-of-type > button"
    );
    const trigger = triggers[triggers.length - 1];
    if (!trigger) throw new Error("Account menu trigger not found");

    trigger.dispatchEvent(
      new PointerEvent("pointerdown", {
        bubbles: true,
        button: 0,
        ctrlKey: false,
      })
    );

    await waitFor(() => {
      if (!document.querySelector('[role="menu"]')) {
        throw new Error("Account menu did not open");
      }
    });
  },
};
