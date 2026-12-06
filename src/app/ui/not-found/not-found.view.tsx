import { Error404 } from "@app/components/error-404";

export const NotFoundView = (): JSX.Element => (
  <div className="flex h-full items-center justify-center">
    <Error404
      message="This page does not exist. Go to the projects page"
      href="/projects"
    />
  </div>
);
