"use client";

import Link from "next/link";
import type { TmdbMovieListItem } from "../../api/movies/models";
import { cn } from "../../utils/cn";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";

interface MovieCardProps {
  movie: TmdbMovieListItem & { isBookmarked: boolean };
  onToggleBookmark: (movieId: number) => void;
}

const MovieCard = ({ movie, onToggleBookmark }: MovieCardProps) => {
  const posterUrl = getTmdbPosterUrl(movie.poster_path);

  return (
    <article className="w-full min-w-0">
      <div className="relative w-full aspect-[241/274] overflow-hidden rounded-[10px]">
        <Link href={`/movies/${movie.id}`} className="block h-full w-full">
          {posterUrl ? (
            <img
              className="block h-full w-full object-cover"
              src={posterUrl}
              alt={`${movie.title} 포스터`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#333] text-[#969DA8]">
              이미지 없음
            </div>
          )}
        </Link>

        <button
          className={cn(
            "absolute top-[10px] right-[10px] flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[8px] p-0",
            movie.isBookmarked
              ? "border-0 bg-[#2563EB]"
              : "border border-white bg-[#17191E]",
          )}
          type="button"
          onClick={() => onToggleBookmark(movie.id)}
          aria-label={movie.isBookmarked ? "북마크 해제" : "북마크 추가"}
          aria-pressed={movie.isBookmarked}
        >
          <img
            className="block h-[24px] w-[24px] brightness-0 invert"
            src={
              movie.isBookmarked
                ? "/icons/movie-icons/bookmark.svg"
                : "/icons/movie-icons/bookmark-outline.svg"
            }
            alt=""
          />
        </button>
      </div>

      <h2 className="mt-[9px] mb-[4px] truncate text-[14px] font-extrabold leading-[17px] text-[#17191E]">
        {movie.title}
      </h2>

      <p className="m-0 text-[12px] font-normal leading-[14px] text-[#969DA8]">
        {movie.release_date}
      </p>
    </article>
  );
};

export default MovieCard;
