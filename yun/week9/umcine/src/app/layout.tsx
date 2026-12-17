import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/header";
import Providers from "./providers";
import "../index.css";

export const metadata: Metadata = {
  title: "UMCine",
  description: "UMC 영화 서비스",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-dvh bg-[#F6F7F9] text-[#17191E] [font-family:Pretendard,sans-serif]">
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
