import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function ROITrendChart({ movies }) {
  const byYear = Object.values(
    movies.reduce((acc, m) => {
      if (!acc[m.year]) acc[m.year] = { year: m.year, total: 0, count: 0 };
      acc[m.year].total += m.roi ?? 0;
      acc[m.year].count += 1;
      return acc;
    }, {}),
  )
    .map((y) => ({
      year: y.year,
      avgROI: Number((y.total / y.count).toFixed(2)),
    }))
    .sort((a, b) => a.year - b.year);

  return (
    <div className="bg-cream rounded-2xl p-6 shadow-card border-2 border-gold mb-8">
      <h3 className="text-xl font-black text-darkbrown mb-4">
        ROI Trend by Year
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={byYear}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="avgROI"
            stroke="#a67c00"
            strokeWidth={3}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
