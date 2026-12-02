import { createFileRoute } from "@tanstack/react-router";

import { MyEditPage } from "../../../screens/my/my-edit-page";

export const Route = createFileRoute("/(authenticated)/_authenticated/my/edit")({
  component: MyEditPage,
});