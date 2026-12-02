import { createFileRoute } from "@tanstack/react-router";

import { MyPage } from "../../../screens/my/my-page";

export const Route = createFileRoute("/(authenticated)/_authenticated/my/")({
  component: MyPage,
});