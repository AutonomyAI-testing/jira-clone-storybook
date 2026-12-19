import { ToastContainer } from "react-toastify";
import { Theme, isDarkTheme } from "@app/store/theme.store";

export const Toast = ({ theme }: Props) => {
  const toastTheme = isDarkTheme(theme) ? "dark" : "light";

  return (
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme={toastTheme}
    />
  );
};

interface Props {
  theme: Theme;
}
