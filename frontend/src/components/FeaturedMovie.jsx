import { calculateROI, formatCurrency } from "../utils/calculations";

export default function FeaturedMovie({ movies }) {
  if (movies.length === 0) return null;

  // Get highest ROI movie
  const featured = [...movies].sort(
    (a, b) =>
      parseFloat(calculateROI(b.budget, b.boxOfficeRevenue)) -
      parseFloat(calculateROI(a.budget, a.boxOfficeRevenue)),
  )[0];

  const roi = calculateROI(featured.budget, featured.boxOfficeRevenue);
  const profit = featured.boxOfficeRevenue - featured.budget;

  return (
    <div className="mb-12 animate-fadeInUp">
      <div className="relative overflow-hidden rounded-3xl shadow-gold-2xl border-4 border-gold">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-gold/80 to-darkgold/80"></div>

        {/* Content */}
        <div className="relative p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Left: Movie Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <span className="inline-block bg-darkbrown text-cream px-4 py-2 rounded-full text-xs font-bold mb-4 tracking-widest">
                  ⭐ TOP PERFORMER
                </span>
                <h2 className="text-4xl sm:text-5xl font-black text-darkbrown mb-3 leading-tight">
                  {featured.title}
                </h2>
                <p className="text-darkbrown/80 text-lg font-semibold">
                  Directed by {featured.director}
                </p>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <InfoPill icon="📅" label="Year" value={featured.year} />
                <InfoPill icon="🎭" label="Genre" value={featured.genre} />
              </div>
            </div>

            {/* Right: Big ROI Display */}
            <div className="flex flex-col items-center justify-center bg-darkbrown/20 rounded-2xl p-8 border-3 border-darkbrown/40">
              <span className="text-5xl font-black text-darkbrown mb-2">
                {roi}%
              </span>
              <span className="text-sm font-bold text-darkbrown tracking-widest">
                ROI
              </span>
              <div className="mt-6 w-full space-y-3 text-sm">
                <Metric
                  label="Budget"
                  value={formatCurrency(featured.budget)}
                />
                <Metric
                  label="Revenue"
                  value={formatCurrency(featured.boxOfficeRevenue)}
                />
                <Metric
                  label="Profit"
                  value={formatCurrency(profit)}
                  color="text-green-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoPill({ icon, label, value }) {
  return (
    <div className="bg-darkbrown/20 backdrop-blur-sm rounded-xl p-4 border-2 border-darkbrown/30">
      <p className="text-xs font-bold text-darkbrown/70 mb-1">
        {icon} {label}
      </p>
      <p className="text-lg font-bold text-darkbrown">{value}</p>
    </div>
  );
}

function Metric({ label, value, color = "text-darkbrown" }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-darkbrown/70 font-semibold">{label}</span>
      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  );
}
