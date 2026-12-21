import type { Meta, StoryObj } from "@storybook/react";
import { doneIssuesMock1, inProgressIssuesMock1 } from "@domain/issue";
import { projectMock1 } from "@domain/project";
import { withMainContext, withRemixStub } from "@app/stories/utils";
import { ProjectContextProvider } from "@app/ui/main/project";
import { IssuePanel } from "./issue-panel.view";

const meta: Meta<typeof IssuePanel> = {
  title: "Pages/Project/Board/IssuePanel",
  component: IssuePanel,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) =>
      withRemixStub(
        <ProjectContextProvider project={projectMock1}>
          {withMainContext(Story)}
        </ProjectContextProvider>
      ),
  ],
};

export default meta;
type Story = StoryObj<typeof IssuePanel>;

/**
 * The issue panel as its reporter sees it: title and description editable,
 * status, priority and assignee selectable, and an issue with no comments yet.
 */
export const EditIssue: Story = {
  args: {
    issue: doneIssuesMock1[0],
  },
};

/**
 * The same panel on an issue somebody else reported: the title and description
 * are read-only, the delete control next to the close button is off, and the
 * comments written by other people offer no Edit or Delete.
 */
export const ReadOnlyFields: Story = {
  args: {
    issue: inProgressIssuesMock1[1],
  },
};
