import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function RevenueByGenreChart({ data }) {
  return (
    <div className="bg-cream rounded-2xl p-6 shadow-card border-2 border-gold mb-8">
      <h3 className="text-xl font-black text-darkbrown mb-4">
        Revenue by Genre
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="genre" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="totalRevenue" fill="#d4af37" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
