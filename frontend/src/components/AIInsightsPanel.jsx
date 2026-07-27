import { useState } from "react";
import { getAIInsights } from "../api/aiApi";

export default function AIInsightsPanel() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchInsights = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAIInsights();
      setInsights(Array.isArray(data) ? data : []);
    } catch {
      setError("Couldn't generate insights right now. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-cream rounded-2xl p-6 shadow-gold-lg border-2 border-gold mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-black text-darkbrown">✨ AI Market Insights</h3>
        <button
          onClick={fetchInsights}
          disabled={loading}
          className="bg-gradient-gold text-darkbrown font-bold py-2 px-5 rounded-lg disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Generate Insights"}
        </button>
      </div>

      {error && <p className="text-red-600 font-semibold">{error}</p>}

      {insights.length > 0 && (
        <ul className="space-y-3">
          {insights.map((item, i) => (
            <li key={i} className="bg-gold/20 border-2 border-gold/40 rounded-xl p-4">
              <p className="text-darkbrown font-bold">{item.insight}</p>
              {item.supportingData && (
                <p className="text-darkbrown/70 text-sm mt-1">{item.supportingData}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
