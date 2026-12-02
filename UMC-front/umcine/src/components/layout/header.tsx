// src/components/layout/header.tsx

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "../../stores/auth-store";

function Header() {
  const pathname = usePathname();
  const accessToken = useAuthStore((state) => state.accessToken);

  const navClass =
    "font-[Pretendard,sans-serif] text-[14px] leading-none text-[#17191e]";

  const getNavClass = (href: string) => {
    const isActive =
      href === "/"
        ? pathname === "/"
        : pathname === href || pathname.startsWith(`${href}/`);

    return `${navClass}${isActive ? " font-bold underline" : ""}`;
  };

  return (
    <header className="flex flex-col gap-3 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:py-5 sm:pl-16">
      <div className="flex items-center gap-5 sm:gap-10">
        {/* UMCine 로고 클릭 시 메인 페이지 이동 */}
        <Link
          href="/"
          className="flex items-center gap-2.5 no-underline"
          aria-label="UMCine 홈으로 이동"
        >
          <span className="box-border flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#17191e]">
            <img src="/icons/movie.svg" alt="" />
          </span>

          <strong className="font-[Pretendard,sans-serif] text-[20px] font-black leading-none tracking-[-0.7px] text-[#17191e]">
            UMCine
          </strong>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-8">
          <Link href="/" className={getNavClass("/")}>
            영화
          </Link>

          <Link href="/search" className={getNavClass("/search")}>
            검색
          </Link>

          <Link href="/my" className={getNavClass("/my")}>
            내 정보
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-[10px]">
        <Link
          href="/search"
          className="flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-[#e5e7eb] bg-white p-0"
          aria-label="검색"
        >
          <img
            className="h-[17.49px] w-[17.49px]"
            src="/icons/search.svg"
            alt=""
          />
        </Link>

        {accessToken ? (
          <Link
            href="/my"
            className="flex h-[42px] w-[95px] items-center justify-center rounded-[8px] border border-white bg-[#2563eb] font-[Pretendard,sans-serif] text-[14px] font-extrabold leading-none text-white no-underline"
          >
            마이페이지
          </Link>
        ) : (
          <Link
            href="/login"
            className="rounded-[6px] border-0 bg-[#2563eb] px-4 py-2.5 font-semibold text-white"
          >
            로그인
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;