export function Footer() {
  return (
    <footer className="mt-auto flex w-full items-center justify-end gap-2 border-t border-[#E3E6EB] bg-white px-20 py-4 text-[12px] text-[#606774] max-md:px-4">
      <img
        src="/images/logos/tmdb-logo.svg"
        alt="TMDB"
        className="h-6 w-6 object-contain"
      />

      <p>
        This product uses the TMDB API but is not endorsed or certified by{" "}
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          TMDB
        </a>
        .
      </p>
    </footer>
  );
}
