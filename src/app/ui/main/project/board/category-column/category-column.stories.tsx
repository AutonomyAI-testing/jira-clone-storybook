import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Category, categoriesMock1, categoriesMock2 } from "@domain/category";
import { IssueId, todoIssuesMock1, todoIssuesMock2 } from "@domain/issue";
import { projectMock1 } from "@domain/project";
import { ProjectContextProvider } from "@app/ui/main/project";
import { withMainContext, withRemixStub } from "@app/stories/utils";
import { CategoryColumn } from "./category-column";

/**
 * The board column the app renders, with the toast host and the size a real
 * column gets from the board's own `flex h-full` row.
 */
const meta: Meta = {
  title: "Pages/Project/Board/CategoryColumn",
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) =>
      withRemixStub(
        withMainContext(() => (
          <ProjectContextProvider project={projectMock1}>
            <DndProvider backend={HTML5Backend}>
              <div className="flex h-[560px] items-start gap-3 p-4">
                <Story />
              </div>
            </DndProvider>
          </ProjectContextProvider>
        ))
      ),
  ],
};

export default meta;
type Story = StoryObj;

const todoColumn: Category = {
  ...categoriesMock1[0],
  issues: [...todoIssuesMock1, ...todoIssuesMock2],
};

const doneColumnWithNoIssues: Category = categoriesMock2[2];

/** A drop cannot be started from a still, so the flag alone drives the overlay. */
const handleDragging = (): void => undefined;

const Column = ({ category, isDragging = false }: ColumnProps): JSX.Element => {
  const [submittingIssues, setSubmittingIssues] = useState<IssueId[]>([]);

  return (
    <CategoryColumn
      category={category}
      isDragging={isDragging}
      submittingIssues={submittingIssues}
      setSubmittingIssues={setSubmittingIssues}
      handleDragging={handleDragging}
    />
  );
};

interface ColumnProps {
  category: Category;
  isDragging?: boolean;
}

export const WithIssues: Story = {
  render: () => <Column category={todoColumn} />,
};

export const NoIssues: Story = {
  render: () => <Column category={doneColumnWithNoIssues} />,
};

export const DropTarget: Story = {
  render: () => <Column category={todoColumn} isDragging />,
};
