import { GENRES } from "../constants/genres";
export default function FilterBar({
  yearRange,
  onYearRangeChange,
  selectedGenre,
  onGenreChange,
  genres,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="mb-12 animate-slideInRight">
      <div className="bg-cream rounded-3xl shadow-gold-lg p-8 border-3 border-gold">
        <h3 className="text-2xl font-black text-darkbrown mb-8 flex items-center gap-3">
          <span>🔍</span> Filters & Sort
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Year From */}
          <div>
            <label className="block text-xs font-black text-darkbrown mb-4 uppercase tracking-widest">
              📅 Year From
            </label>
            <div className="space-y-3">
              <input
                type="range"
                min="2000"
                max="2026"
                value={yearRange.from}
                onChange={(e) =>
                  onYearRangeChange("from", parseInt(e.target.value))
                }
                className="w-full h-3 bg-gold rounded-lg appearance-none cursor-pointer accent-darkgold"
              />
              <div className="text-center bg-gold/30 rounded-lg py-2 border-2 border-gold">
                <p className="font-black text-darkbrown text-xl">
                  {yearRange.from}
                </p>
              </div>
            </div>
          </div>

          {/* Year To */}
          <div>
            <label className="block text-xs font-black text-darkbrown mb-4 uppercase tracking-widest">
              📅 Year To
            </label>
            <div className="space-y-3">
              <input
                type="range"
                min="2000"
                max="2026"
                value={yearRange.to}
                onChange={(e) =>
                  onYearRangeChange("to", parseInt(e.target.value))
                }
                className="w-full h-3 bg-gold rounded-lg appearance-none cursor-pointer accent-darkgold"
              />
              <div className="text-center bg-gold/30 rounded-lg py-2 border-2 border-gold">
                <p className="font-black text-darkbrown text-xl">
                  {yearRange.to}
                </p>
              </div>
            </div>
          </div>

          {/* Genre */}
          <div>
            <label className="block text-xs font-black mb-2 uppercase tracking-widest text-darkbrown">
              Genre
            </label>
            <select
              value={selectedGenre}
              onChange={(e) => onGenreChange(e.target.value)}
              className="w-full px-4 py-3 bg-white border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold cursor-pointer hover:border-darkgold transition-all"
            >
              <option value="">All Genres</option>
              {GENRES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-xs font-black text-darkbrown mb-4 uppercase tracking-widest">
              ⬆️ Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full px-4 py-3 bg-white border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold cursor-pointer hover:border-darkgold transition-all"
            >
              <option value="roi-desc">ROI (High to Low)</option>
              <option value="roi-asc">ROI (Low to High)</option>
              <option value="revenue-desc">Revenue (High to Low)</option>
              <option value="year-desc">Year (Newest)</option>
              <option value="year-asc">Year (Oldest)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
