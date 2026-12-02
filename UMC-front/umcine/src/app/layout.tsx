// src/app/layout.tsx

import type { Metadata } from "next";
import type { ReactNode } from "react";

import Providers from "./providers";
import "../index.css";

export const metadata: Metadata = {
  title: "UMCine",
  description: "UMC 영화 정보 서비스",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <div id="root">
            <div className="flex min-h-screen flex-col">
              <div className="flex-1">{children}</div>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}