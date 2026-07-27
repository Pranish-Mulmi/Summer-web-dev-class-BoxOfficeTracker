import {
  calculateROI,
  getROIBadgeColor,
  formatCurrency,
} from "../utils/calculations";

export default function MovieCard({ movie, onDelete }) {
  const roi = calculateROI(movie.budget, movie.boxOfficeRevenue);
  const profit = movie.boxOfficeRevenue - movie.budget;

  return (
    <div className="group bg-cream rounded-2xl overflow-hidden shadow-card hover:shadow-gold-lg transition-all hover:scale-105 border-3 border-cream hover:border-gold animate-fadeInUp">
      {/* Header Gradient */}
      <div className="relative h-32 bg-gradient-to-r from-gold via-gold to-darkgold overflow-hidden">
        <div className="absolute inset-0 opacity-20 group-hover:scale-110 transition-transform duration-500">
          <div className="absolute top-0 right-0 text-6xl opacity-40">🎬</div>
        </div>

        <div className="absolute inset-0 p-5 flex flex-col justify-end">
          <h3 className="text-2xl font-black text-darkbrown line-clamp-2 leading-tight">
            {movie.title}
          </h3>
          <p className="text-sm text-darkbrown/70 font-bold mt-2">
            {movie.director}
          </p>
        </div>

        {onDelete && (
          <button
            onClick={() => {
              if (window.confirm("Delete this movie?")) {
                onDelete(movie._id);
              }
            }}
            className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg font-bold text-xs transition-all"
          >
            ✕
          </button>
        )}
      </div>

      {/* Body */}
      <div className="p-6 space-y-4">
        {/* Year & Genre Pills */}
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-gold/30 border border-gold rounded-full text-xs font-bold text-darkbrown">
            📅 {movie.year}
          </span>
          <span className="px-3 py-1 bg-gold/30 border border-gold rounded-full text-xs font-bold text-darkbrown">
            🎭 {movie.genre}
          </span>
        </div>

        {/* Finance Section */}
        <div className="bg-gradient-cream-gold rounded-xl p-4 space-y-3 border-2 border-gold/40">
          <FinanceRow
            icon="💵"
            label="Budget"
            value={formatCurrency(movie.budget)}
          />
          <FinanceRow
            icon="🎞️"
            label="Revenue"
            value={formatCurrency(movie.boxOfficeRevenue)}
          />
          <div className="border-t-2 border-gold/30 pt-3">
            <FinanceRow
              icon="📈"
              label="Profit"
              value={formatCurrency(profit)}
              color={profit >= 0 ? "text-green-600" : "text-red-600"}
              bold
            />
          </div>
        </div>

        {/* ROI Badge */}
        <div
          className={`${getROIBadgeColor(roi)} text-white rounded-xl py-4 text-center font-black text-2xl shadow-lg transform group-hover:scale-110 transition-transform`}
        >
          {roi}% ROI
        </div>
      </div>
    </div>
  );
}

function FinanceRow({
  icon,
  label,
  value,
  color = "text-darkbrown",
  bold = false,
}) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm font-bold text-darkbrown/70">
        {icon} {label}
      </span>
      <span className={`font-bold text-sm ${color} ${bold ? "text-lg" : ""}`}>
        {value}
      </span>
    </div>
  );
}
