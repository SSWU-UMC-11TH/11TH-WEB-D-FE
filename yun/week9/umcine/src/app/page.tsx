import { MovieListPage } from "@/screens/movies/movie-list-page";
import { Footer } from "@/components/layout/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-[calc(100dvh-91px)] flex-col">
      <MovieListPage />
      <Footer />
    </div>
  );
}
