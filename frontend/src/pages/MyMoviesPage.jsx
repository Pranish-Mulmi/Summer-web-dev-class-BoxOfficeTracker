import { useEffect, useState } from "react";
import { getMyMovies, deleteMovie } from "../api/movieApi";
import MovieCard from "../components/MovieCard";

export default function MyMoviesPage({ onBack }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const data = await getMyMovies();
    setMovies(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    await deleteMovie(id);
    load();
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-black text-darkbrown flex items-center gap-3">
          <span>🎟️</span> My Added Movies
        </h2>
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-lg font-bold text-darkbrown border-2 border-darkbrown hover:bg-darkbrown hover:text-cream transition-all"
        >
          ← Back to All Movies
        </button>
      </div>

      {loading ? (
        <p className="text-darkbrown font-bold">Loading...</p>
      ) : movies.length === 0 ? (
        <div className="text-center py-16 bg-cream rounded-3xl border-4 border-dashed border-gold shadow-card">
          <p className="text-6xl mb-4">🎬</p>
          <p className="text-2xl font-black text-darkbrown mb-2">You haven't added any movies yet</p>
          <p className="text-darkbrown/60">Go back and add your first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </main>
  );
}
