import { MovieDetailPage } from "@/screens/movies/movie-detail-page";
import { Footer } from "@/components/layout/footer";

export default function Page() {
  return (
    <div className="flex min-h-[calc(100dvh-91px)] flex-col">
      <MovieDetailPage />
      <Footer />
    </div>
  );
}
