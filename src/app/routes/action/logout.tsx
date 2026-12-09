import type { ActionFunction } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { getUserSession } from "@app/session-storage";

// A GET here is a dead end: a 404 answer leaves the reader on the route's
// placeholder sentence with no way back, so send them home instead.
export const loader = () => redirect("/");

export const action: ActionFunction = async ({ request }) => {
  const userSession = await getUserSession(request);

  return redirect("/login", {
    headers: { "Set-Cookie": await userSession.destroyUser() },
  });
};

export default function SetThemeAction() {
  return <div>Oops... You should not see this.</div>;
}
