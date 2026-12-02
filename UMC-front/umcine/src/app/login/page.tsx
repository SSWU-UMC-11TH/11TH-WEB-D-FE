// src/app/login/page.tsx

import { LoginPage } from "../../screens/auth/login-page";
import LoginGuard from "./login-guard";

export default function Page() {
  return (
    <LoginGuard>
      <LoginPage />
    </LoginGuard>
  );
}