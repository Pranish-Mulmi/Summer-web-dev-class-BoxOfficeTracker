import { formatCurrency, calculateROI } from "../utils/calculations";

export default function StatsDashboard({ movies }) {
  if (movies.length === 0) return null;

  const stats = {
    totalBudget: movies.reduce((sum, m) => sum + m.budget, 0),
    totalRevenue: movies.reduce((sum, m) => sum + m.boxOfficeRevenue, 0),
    totalProfit: movies.reduce(
      (sum, m) => sum + (m.boxOfficeRevenue - m.budget),
      0,
    ),
    averageROI: (
      movies.reduce(
        (sum, m) =>
          sum + parseFloat(calculateROI(m.budget, m.boxOfficeRevenue)),
        0,
      ) / movies.length
    ).toFixed(2),
    profitableCount: movies.filter((m) => m.boxOfficeRevenue > m.budget).length,
    totalMovies: movies.length,
  };

  return (
    <div className="mb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          icon="🎬"
          title="Total Movies"
          value={stats.totalMovies}
          subtitle="in database"
          gradient="from-blue-400 to-blue-600"
        />
        <StatCard
          icon="✅"
          title="Profitable"
          value={`${stats.profitableCount}/${stats.totalMovies}`}
          subtitle="success rate"
          gradient="from-green-400 to-green-600"
        />
        <StatCard
          icon="📊"
          title="Avg ROI"
          value={`${stats.averageROI}%`}
          subtitle="average return"
          gradient="from-purple-400 to-purple-600"
        />
        <StatCard
          icon="💰"
          title="Total Budget"
          value={formatCurrency(stats.totalBudget)}
          subtitle="all time"
          gradient="from-cyan-400 to-cyan-600"
          isLarge
        />
        <StatCard
          icon="💸"
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          subtitle="all time"
          gradient="from-indigo-400 to-indigo-600"
          isLarge
        />
        <StatCard
          icon="📈"
          title="Total Profit"
          value={formatCurrency(stats.totalProfit)}
          subtitle="earnings"
          gradient="from-emerald-400 to-emerald-600"
          isLarge
        />
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, subtitle, gradient, isLarge }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl p-6 border-2 border-gold shadow-card hover:shadow-gold-lg transition-all hover:scale-105 cursor-pointer animate-fadeInUp bg-cream`}
    >
      {/* Gradient Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-all`}
      ></div>

      {/* Content */}
      <div className="relative z-10 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-3xl">{icon}</span>
          <div
            className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradient} opacity-20`}
          ></div>
        </div>

        <div>
          <p className="text-xs font-bold text-darkbrown/60 uppercase tracking-wider mb-1">
            {subtitle}
          </p>
          <p
            className={`font-black text-darkbrown ${isLarge ? "text-2xl" : "text-3xl"} leading-tight`}
          >
            {value}
          </p>
          <p className="text-sm font-bold text-darkbrown/80 mt-2">{title}</p>
        </div>
      </div>
    </div>
  );
}
