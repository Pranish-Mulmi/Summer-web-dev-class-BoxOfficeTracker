import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, onDelete }) {
  return (
    <div className="mb-12">
      {movies.length === 0 ? (
        <div className="text-center py-16 bg-cream rounded-3xl border-4 border-dashed border-gold shadow-card">
          <p className="text-6xl mb-4">🎬</p>
          <p className="text-3xl font-black text-darkbrown mb-2">
            No Movies Found
          </p>
          <p className="text-darkbrown/60 text-lg">
            Try adjusting your filters or add a new movie!
          </p>
        </div>
      ) : (
        <div>
          <h2 className="text-3xl font-black text-darkbrown mb-8 flex items-center gap-3">
            <span>🎥</span> Movies{" "}
            <span className="text-2xl text-gold ml-2">({movies.length})</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {movies.map((movie, index) => (
              <div key={movie._id} style={{ animationDelay: `${index * 50}ms` }}>
                <MovieCard movie={movie} onDelete={onDelete} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
