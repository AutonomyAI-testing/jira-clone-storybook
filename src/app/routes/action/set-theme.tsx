import type { ActionFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { Theme, Preference } from "@app/store/theme.store";
import { getThemeSession } from "@app/session-storage/theme-storage.server";

// A GET here is a dead end: a 404 answer leaves the reader on the route's
// placeholder sentence with no way back, so send them home instead.
export const loader = () => redirect("/");

export const action: ActionFunction = async ({ request }) => {
  const form = await request.formData();
  const theme = form.get("theme") as Theme;
  const preference = form.get("preference") as Preference;
  const themeSession = await getThemeSession(request);
  themeSession.setTheme({ theme, preference });

  return json(
    { success: true },
    {
      headers: { "Set-Cookie": await themeSession.commit() },
    }
  );
};

export default function SetThemeAction() {
  return <div>Oops... You should not see this.</div>;
}
