import { GoogleGenerativeAI } from "@google/generative-ai";
import Movie from "../models/Movie.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function getInsights(req, res) {
  try {
    const movies = await Movie.find();

    // Genre revenue trends (matches the by-genre-revenue aggregation)
    const genreRevenue = {};
    movies.forEach((m) => {
      genreRevenue[m.genre] = (genreRevenue[m.genre] || 0) + m.boxOfficeRevenue;
    });

    // ROI by year trends
    const roiByYear = {};
    movies.forEach((m) => {
      if (!roiByYear[m.year]) roiByYear[m.year] = [];
      roiByYear[m.year].push(m.roi);
    });

    const trendData = {
      revenueByGenre: Object.entries(genreRevenue).map(([genre, totalRevenue]) => ({ genre, totalRevenue })),
      avgRoiByYear: Object.entries(roiByYear).map(([year, rois]) => ({
        year: Number(year),
        avgROI: Number((rois.reduce((a, b) => a + b, 0) / rois.length).toFixed(2)),
      })),
    };

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Analyse this box office data showing revenue by genre and year: ${JSON.stringify(trendData)}. Identify 3 interesting trends or insights. Return JSON: [{ insight, supportingData }]. Return ONLY the JSON array, no other text.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json|```/g, "").trim();
    const insights = JSON.parse(text);

    res.json(insights);
  } catch (err) {
    res.status(500).json({ error: "Failed to generate insights", details: err.message });
  }
}
