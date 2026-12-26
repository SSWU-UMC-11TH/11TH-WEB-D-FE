"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getMovieDetail } from "../../api/movies/get-movie-detail";
import { useState, type FormEvent } from "react";
import { useCreateRatingMutation } from "@/hooks/use-create-rating-mutation";
import { useAuthStore } from "@/stores/auth-store";
import { updateRating } from "@/api/ratings/update-rating";
import { deleteRating } from "@/api/ratings/delete-rating";
import type { RatingResponse } from "@/api/ratings/types";
import {
  getTmdbPosterUrl,
  getTmdbBackdropUrl,
} from "../../utils/movies/tmdb-image";
import { getMovieDetailErrorMessage } from "../../utils/movies/get-movie-detail-error-message";
import { useBookmarkStore } from "../../stores/bookmark-store";

export function MovieDetailPage() {
  const { movieId } = useParams<{ movieId: string }>();

  const parsedMovieId = Number(movieId);
  const isValidMovieId = Number.isInteger(parsedMovieId) && parsedMovieId > 0;

  const [score, setScore] = useState(0);
  const [comment, setComment] = useState("");

  const accessToken = useAuthStore((state) => state.accessToken);
  const createRatingMutation = useCreateRatingMutation();

  const [savedRating, setSavedRating] = useState<RatingResponse | null>(null);

  const currentRating =
    savedRating?.movieId === parsedMovieId ? savedRating : null;

  const updateRatingMutation = useMutation({
    mutationFn: updateRating,
  });

  const deleteRatingMutation = useMutation({
    mutationFn: deleteRating,
  });

  const movieDetailQuery = useQuery({
    queryKey: ["movies", "detail", parsedMovieId],
    queryFn: () => getMovieDetail(parsedMovieId),
    enabled: isValidMovieId,
    staleTime: 30 * 1000,
  });

  const bookmarkedMovieIds = useBookmarkStore(
    (state) => state.bookmarkedMovieIds,
  );

  const toggleBookmark = useBookmarkStore((state) => state.toggleBookmark);

  const handleCreateRating = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isValidMovieId || !accessToken || createRatingMutation.isPending) {
      return;
    }

    createRatingMutation.mutate(
      {
        movieId: parsedMovieId,
        score,
        comment: comment.trim() || null,
      },
      {
        onSuccess: (response) => {
          setSavedRating(response.result);
          setScore(response.result.score);
          setComment(response.result.comment ?? "");
          alert(response.message);
        },
        onError: () => {
          alert("평점 등록에 실패했어요. 다시 시도해 주세요.");
        },
      },
    );
  };

  const handleUpdateRating = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!currentRating || updateRatingMutation.isPending) return;

    updateRatingMutation.mutate(
      {
        ratingId: currentRating.ratingId,
        body: {
          score,
          comment: comment.trim() || null,
        },
      },
      {
        onSuccess: (response) => {
          setSavedRating(response.result);
          alert(response.message);
        },
        onError: () => {
          alert("평점 수정에 실패했어요.");
        },
      },
    );
  };

  const handleDeleteRating = () => {
    if (!currentRating || deleteRatingMutation.isPending) return;

    if (!window.confirm("평점을 삭제하시겠습니까?")) return;

    deleteRatingMutation.mutate(currentRating.ratingId, {
      onSuccess: (response) => {
        setSavedRating(null);
        setScore(5);
        setComment("");
        alert(response.message);
      },
      onError: () => {
        alert("평점 삭제에 실패했어요.");
      },
    });
  };

  if (!isValidMovieId) {
    return <main>올바르지 않은 영화 번호예요.</main>;
  }

  if (movieDetailQuery.isPending) {
    return <main>영화 정보를 불러오는 중이에요.</main>;
  }

  if (movieDetailQuery.isError) {
    return <main>{getMovieDetailErrorMessage(movieDetailQuery.error)}</main>;
  }

  const movie = movieDetailQuery.data;

  const isBookmarked = bookmarkedMovieIds.includes(movie.id);

  const posterUrl = getTmdbPosterUrl(movie.poster_path);
  const backdropUrl = getTmdbBackdropUrl(movie.backdrop_path);

  const genres = movie.genres.map((genre) => genre.name).join(", ");

  const runtime =
    movie.runtime !== null
      ? `${Math.floor(movie.runtime / 60)}시간 ${movie.runtime % 60}분`
      : "상영 시간 정보가 없어요.";

  return (
    <main>
      {/* 상단 배경 이미지 및 영화 정보 */}
      <div className="relative h-[360px] w-full overflow-hidden">
        <div className="absolute inset-0">
          {backdropUrl ? (
            <img
              className="h-full w-full object-cover"
              src={backdropUrl}
              alt=""
              aria-hidden="true"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-500">
              이미지 없음
            </div>
          )}
        </div>

        {/* 텍스트 가독성을 위한 배경 */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />

        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-between px-[80px] py-[24px] text-white">
          <Link
            href="/"
            className="flex w-fit items-center gap-[4px] text-[13px] font-bold"
          >
            <img
              src="/icons/movie-icons/chevron-left.svg"
              className="h-[24px] w-[24px] brightness-0 invert"
              alt=""
            />
            영화 목록
          </Link>

          <div className="flex flex-col gap-[8px]">
            <h1 className="text-[46px] font-bold leading-[49.68px] tracking-[-2.3px]">
              {movie.title}
            </h1>

            <p className="text-[14px]">{movie.original_title}</p>

            <div className="flex items-center gap-[8px] text-[13px] font-bold">
              <p>{movie.release_date}</p>
              <p>{genres}</p>
              <p>{runtime}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 콘텐츠 영역 */}
      <div className="mx-auto flex max-w-[1440px] items-start gap-[32px] px-[80px] py-[24px]">
        {/* 포스터 */}
        <div className="h-[286px] w-[200px] shrink-0 overflow-hidden rounded-[10px] shadow-[0_12px_30px_#0C0F141F]">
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

        {/* 줄거리 및 즐겨찾기 */}
        <div className="flex min-w-0 flex-1 flex-col gap-[12px]">
          <h2 className="text-[21px] font-bold tracking-[-0.63px] text-[#17191E]">
            {movie.tagline}
          </h2>

          <p className="text-[14px] leading-[24px] text-[#606774]">
            {movie.overview}
          </p>

          <button
            type="button"
            onClick={() => toggleBookmark(movie.id)}
            className="flex h-[42px] w-fit cursor-pointer items-center justify-center gap-[8px] rounded-[8px] bg-[#2563EB] px-[16px] text-[14px] font-extrabold text-white"
          >
            <img
              src="/icons/movie-icons/bookmark-outline.svg"
              className="h-[16px] w-[16px] brightness-0 invert"
              alt=""
            />
            {isBookmarked ? "북마크 해제" : "북마크 추가"}
          </button>
        </div>

        {/* 평점 영역 */}
        <div className="w-[360px] shrink-0 border-l border-[#E3E6EB] pl-[30px] pb-[41px]">
          {accessToken ? (
            <form
              onSubmit={currentRating ? handleUpdateRating : handleCreateRating}
              className="flex w-full flex-col gap-[8px]"
            >
              <h2 className="text-[21px] font-bold tracking-[-0.63px]">
                내 평점
              </h2>

              <p className="text-[12px] text-[#969DA8]">
                별점은 필수, 후기는 선택이에요.
              </p>

              {/* 별점 선택 */}
              <div className="flex items-center gap-[4px]">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setScore(value)}
                    aria-label={`${value}점`}
                    aria-pressed={score === value}
                    className={`flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-[8px] border transition-colors ${
                      value <= score
                        ? "border-[#17191E] bg-[#17191E]"
                        : "border-[#E3E6EB] bg-white hover:border-[#17191E]"
                    }`}
                  >
                    <img
                      src="/icons/movie-icons/star.svg"
                      alt=""
                      className={`h-[24px] w-[24px] ${
                        value <= score ? "invert" : "opacity-60"
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* 후기 입력 */}
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                maxLength={500}
                placeholder="영화를 보고 느낀 점을 남겨보세요."
                className="h-[102px] w-full resize-none rounded-[8px] border border-[#E3E6EB] bg-white px-[12px] py-[16px] text-[13px] leading-[19.5px] outline-none placeholder:text-[#969DA8] focus:border-[#2563EB]"
              />

              {/* 평점 저장 */}
              <button
                type="submit"
                disabled={
                  score === 0 ||
                  createRatingMutation.isPending ||
                  updateRatingMutation.isPending ||
                  deleteRatingMutation.isPending
                }
                className="h-[42px] w-full cursor-pointer rounded-[8px] bg-[#17191E] text-[14px] font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {createRatingMutation.isPending ||
                updateRatingMutation.isPending
                  ? "저장 중"
                  : currentRating
                    ? "평점 수정"
                    : "평점 저장"}
              </button>

              {/* 평점 삭제 */}
              {currentRating && (
                <button
                  type="button"
                  onClick={handleDeleteRating}
                  disabled={deleteRatingMutation.isPending}
                  className="h-[42px] w-full rounded-[8px] border border-[#D92D20] bg-white text-[14px] font-bold text-[#D92D20]"
                >
                  {deleteRatingMutation.isPending ? "삭제 중" : "평점 삭제"}
                </button>
              )}
            </form>
          ) : (
            <div className="flex flex-col gap-[8px]">
              <h2 className="text-[21px] font-bold">내 평점</h2>

              <p className="text-[13px] text-[#606774]">
                평점을 등록하려면{" "}
                <Link href="/login" className="font-bold text-[#2563EB]">
                  로그인
                </Link>
                이 필요해요.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
