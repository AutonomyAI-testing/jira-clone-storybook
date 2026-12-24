import type { Meta, StoryObj } from "@storybook/react";
import {
  fireEvent,
  userEvent,
  waitFor,
  within,
} from "@storybook/testing-library";
import { projectMock1 } from "@domain/project";
import { withMainContext, withRemixStub } from "@app/stories/utils";
import { ProjectContextProvider } from "@app/ui/main/project/project.store";
import { Search } from "./search";
import { UserAvatarList } from "./avatar-list";
import { SelectSort } from "./select-sort";

// Mirrors the toolbar row BoardView renders (see board.view.tsx).
const BoardToolbar = (): JSX.Element => (
  <section className="flex items-center">
    <Search />
    <div className="mx-4 my-0 inline">
      <UserAvatarList users={projectMock1.users} />
    </div>
    <div className="inline">
      <SelectSort />
    </div>
  </section>
);

const meta: Meta<typeof BoardToolbar> = {
  title: "Pages/Project/Board/BoardToolbar",
  component: BoardToolbar,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div className="w-full">
        {withRemixStub(
          withMainContext(() => (
            <ProjectContextProvider project={projectMock1}>
              <Story />
            </ProjectContextProvider>
          ))
        )}
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BoardToolbar>;

export const Default: Story = {};

export const Filtering: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText("Filter issues");
    await userEvent.type(input, "login");
  },
};

export const SortMenuOpen: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByLabelText("Open sort issues select");
    fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false });
    await waitFor(() => {
      if (!document.querySelector('[role="listbox"]')) {
        throw new Error("Sort menu did not open");
      }
    });
  },
};

export const MembersMenuOpen: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "6+" });
    fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false });
    await waitFor(() => {
      if (!document.querySelector('[role="menu"]')) {
        throw new Error("Members menu did not open");
      }
    });
  },
};
