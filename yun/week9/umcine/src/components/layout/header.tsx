"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "@/api/members/me";
import { useAuthStore } from "@/stores/auth-store";

export function Header() {
  const pathname = usePathname();

  const isMovie = pathname === "/" || pathname.startsWith("/movies/");
  const isSearch = pathname === "/search";
  const isMyInfo = pathname === "/my-info" || pathname.startsWith("/my-info/");
  const accessToken = useAuthStore((state) => state.accessToken);

  const meQuery = useQuery({
    queryKey: ["members", "me"],
    queryFn: getMe,
    enabled: Boolean(accessToken),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
  return (
    <div className="mx-auto flex h-[91px] w-full items-center justify-between border-b border-[#E3E6EB] bg-white">
      <div className="ml-[80px] flex items-center">
        <div className="flex h-[32px] w-[32px] items-center justify-center rounded-[8px] border-2 border-[#17191E]">
          <img src="/icons/movie-icons/movie.svg" alt="" />
        </div>

        <p className="ml-[10px] text-[20px] font-black tracking-[-0.7px] text-[#17191E]">
          UMCine
        </p>

        <Link
          href="/"
          className={`ml-[42px] text-[14px] font-bold ${
            isMovie
              ? "text-[#17191E] underline underline-offset-4"
              : "text-[#606774]"
          }`}
        >
          영화
        </Link>

        <Link
          href="/search"
          className={`ml-[30px] text-[14px] font-bold ${
            isSearch
              ? "text-[#17191E] underline underline-offset-4"
              : "text-[#606774]"
          }`}
        >
          검색
        </Link>

        <Link
          href="/my-info"
          className={`ml-[30px] text-[14px] font-bold ${
            isMyInfo
              ? "text-[#17191E] underline underline-offset-4"
              : "text-[#606774]"
          }`}
        >
          내 정보
        </Link>
      </div>

      <div className="mr-[80px] flex items-center">
        <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[8px] border border-[#E3E6EB]">
          <img src="/icons/movie-icons/search.svg" alt="" />
        </div>

        {!accessToken ? (
          <Link
            href="/login"
            className="ml-[10px] flex h-[42px] w-[71px] items-center justify-center rounded-[8px] bg-[#2563EB] text-[14px] font-extrabold text-white"
          >
            로그인
          </Link>
        ) : meQuery.isLoading ? (
          <div className="ml-[10px] h-[42px] w-[95px] animate-pulse rounded-[8px] bg-gray-200" />
        ) : (
          <Link
            href="/my-info"
            className="ml-[10px] flex h-[42px] w-[95px] items-center justify-center rounded-[8px] bg-[#2563EB] text-[14px] font-extrabold text-white"
          >
            마이페이지
          </Link>
        )}
      </div>
    </div>
  );
}
