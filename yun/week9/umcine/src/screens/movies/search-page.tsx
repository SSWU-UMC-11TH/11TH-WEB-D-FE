"use client";

import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import type { SubmitEvent } from "react";
import { searchMovies } from "../../api/movies/search-movies";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";
import { useBookmarkStore } from "../../stores/bookmark-store";

export function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query") ?? "";
  const router = useRouter();

  const bookmarkedMovieIds = useBookmarkStore(
    (state) => state.bookmarkedMovieIds,
  );

  const toggleBookmark = useBookmarkStore((state) => state.toggleBookmark);

  const normalizedQuery = query?.trim() ?? "";

  const searchQuery = useQuery({
    queryKey: ["movies", "search", { query: normalizedQuery }],
    queryFn: () => searchMovies({ query: normalizedQuery }),
    enabled: normalizedQuery.length > 0,
  });

  const movies = searchQuery.data?.results ?? [];

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const nextQuery = String(formData.get("query") ?? "").trim();

    router.push(
      nextQuery ? `/search?query=${encodeURIComponent(nextQuery)}` : "/search",
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-91px)] flex-col">
      <main
        className={
          normalizedQuery
            ? "mx-auto w-full max-w-[1440px] px-[80px] py-[24px]"
            : "mx-auto flex w-full max-w-[1440px] flex-col items-center px-[72px] pt-[209px]"
        }
      >
        <h1
          className={
            normalizedQuery
              ? "mb-[17px] text-[38px] font-bold leading-[44px] tracking-[-1.71px]"
              : "mb-[36px] text-center text-[46px] font-bold leading-[52.44px] tracking-[-2.3px]"
          }
        >
          {normalizedQuery ? "영화 검색" : "어떤 영화를 찾고 있나요?"}
        </h1>

        {/* 검색창 */}
        <form
          onSubmit={handleSubmit}
          className={
            normalizedQuery
              ? "flex h-[54px] w-full items-center gap-[18px] rounded-[9px] border border-[#E3E6EB] bg-white pl-[15px] pr-[10px]"
              : "flex h-[74px] w-full max-w-[790px] items-center gap-[14px] rounded-[12px] border-2 border-[#17191E] bg-white pl-[21px] pr-[17px] shadow-[0_12px_17px_#11131814]"
          }
        >
          <img
            src="/icons/movie-icons/search.svg"
            className="h-[24px] w-[24px] shrink-0"
            alt=""
          />

          <input
            key={query ?? ""}
            name="query"
            aria-label="검색어"
            defaultValue={query ?? ""}
            placeholder="예: 스파이더맨"
            className={
              normalizedQuery
                ? "min-w-0 flex-1 bg-transparent text-[14px] font-bold outline-none placeholder:text-[#969DA8]"
                : "min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-[#969DA8]"
            }
          />

          <button
            type="submit"
            className="h-[42px] shrink-0 cursor-pointer rounded-[8px] bg-[#17191E] px-[16px] text-[14px] font-extrabold text-white"
          >
            {normalizedQuery ? "다시 검색" : "검색"}
          </button>
        </form>

        {/* 검색 결과 */}
        {!normalizedQuery ? (
          <p className="sr-only">검색어를 입력해 주세요.</p>
        ) : (
          <>
            {/* 검색 결과 제목 */}
            <div className="flex h-[54px] w-full items-center justify-between border-y border-[#E3E6EB]">
              <h2 className="text-[18px] font-bold">‘{query}’ 검색 결과</h2>

              {!searchQuery.isLoading && !searchQuery.isError && (
                <p className="text-[12px] text-[#969DA8]">
                  영화 {movies.length}편
                </p>
              )}
            </div>

            {searchQuery.isLoading ? (
              <p className="py-[24px] text-[14px] text-[#606774]">
                검색 결과를 불러오는 중이에요.
              </p>
            ) : searchQuery.isError ? (
              <p className="py-[24px] text-[14px] text-[#606774]">
                검색 결과를 불러오지 못했어요.
              </p>
            ) : movies.length === 0 ? (
              <p className="py-[24px] text-[14px] text-[#606774]">
                검색 결과가 없어요.
              </p>
            ) : (
              <ul className="grid w-full grid-cols-2 gap-x-[40px]">
                {movies.map((movie) => {
                  const isBookmarked = bookmarkedMovieIds.includes(movie.id);
                  const posterUrl = getTmdbPosterUrl(movie.poster_path);

                  return (
                    <li
                      key={movie.id}
                      className="flex min-h-[240px] items-start gap-[18px] border-b border-[#E3E6EB] py-[20px]"
                    >
                      {/* 포스터 */}
                      <div className="h-[190px] w-[126px] shrink-0 overflow-hidden rounded-[10px]">
                        {posterUrl ? (
                          <img
                            className="h-full w-full object-cover"
                            src={posterUrl}
                            alt={`${movie.title} 포스터`}
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gray-500">
                            이미지 없음
                          </div>
                        )}
                      </div>

                      {/* 영화 정보 */}
                      <div className="flex min-w-0 flex-1 flex-col gap-[8px]">
                        <h3 className="text-[18px] font-bold leading-[24.3px]">
                          {movie.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-[8px] text-[12px] text-[#969DA8]">
                          <p>{movie.original_title}</p>
                          <p>{movie.release_date}</p>
                        </div>

                        <p className="line-clamp-3 text-[12.5px] leading-[20.25px] text-[#606774]">
                          {movie.overview}
                        </p>

                        <div className="flex items-center gap-[12px]">
                          <Link
                            href={`/movies/${movie.id}`}
                            className="flex items-center gap-[4px] text-[12px] font-extrabold text-[#2563EB]"
                          >
                            상세 보기
                            <img
                              src="/icons/movie-icons/arrow-right.svg"
                              className="h-[16px] w-[16px]"
                              alt=""
                            />
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleBookmark(movie.id)}
                            className="cursor-pointer text-[12px] font-bold text-[#606774]"
                          >
                            {isBookmarked ? "북마크 해제" : "북마크 추가"}
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </main>
      {normalizedQuery && <Footer />}
    </div>
  );
}
