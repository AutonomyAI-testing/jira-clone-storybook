import { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { toast } from "react-toastify";
import { Theme } from "@app/store/theme.store";
import { Button } from "../button";
import { Toast } from "./toast";
import "react-toastify/dist/ReactToastify.css";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  parameters: {
    layout: "centered",
  },
  argTypes: {},
  decorators: [
    // The app renders the light toast only for the light theme and the dark one
    // for every other theme, so the story follows the theme picked in the
    // toolbar instead of pinning light.
    (Story, context) => (
      <div>
        <Toast theme={(context.globals.theme as Theme) || Theme.LIGHT} />
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Toast>;

const text = "This is the alert text";

/**
 * A toast closes itself after a few seconds, so the story raises the four kinds
 * on load and holds them open — a static capture would otherwise show only the
 * buttons that trigger them, never the toast itself.
 */
const useToastsOnLoad = (): void => {
  useEffect(() => {
    toast.success(text, { autoClose: false, toastId: "story-success" });
    toast.warning(text, { autoClose: false, toastId: "story-warning" });
    toast.error(text, { autoClose: false, toastId: "story-danger" });
    toast.info(text, { autoClose: false, toastId: "story-info" });
  }, []);
};

export const Default: Story = {
  render: () => <AllAlerts />,
};

const AllAlerts = () => {
  useToastsOnLoad();

  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      {[SuccessAlert, WarningAlert, DangerAlert, InfoAlert].map(
        (ComponentAlert, index) => (
          <ComponentAlert key={index} />
        )
      )}
    </div>
  );
};

const SuccessAlert = () => (
  <Button
    color="success"
    variant="subtlest"
    onClick={() => toast.success(text)}
  >
    Success
  </Button>
);
export const Success: Story = {
  render: () => <SuccessAlert />,
};

const WarningAlert = () => (
  <Button
    color="warning"
    variant="subtlest"
    onClick={() => toast.warning(text)}
  >
    Warning
  </Button>
);
export const Warning: Story = {
  render: () => <WarningAlert />,
};

const DangerAlert = () => (
  <Button color="danger" variant="subtlest" onClick={() => toast.error(text)}>
    Danger
  </Button>
);
export const Danger: Story = {
  render: () => <DangerAlert />,
};

const InfoAlert = () => (
  <Button color="info" variant="subtlest" onClick={() => toast.info(text)}>
    Info
  </Button>
);
export const Info: Story = {
  render: () => <InfoAlert />,
};
