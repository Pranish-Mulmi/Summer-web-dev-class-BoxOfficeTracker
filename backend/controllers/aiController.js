import { GoogleGenAI } from "@google/genai";
import Movie from "../models/Movie.js";

if (!process.env.GEMINI_API_KEY) {
  console.warn(
    "GEMINI_API_KEY is missing — AI insights will fail until it's set.",
  );
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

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
      revenueByGenre: Object.entries(genreRevenue).map(
        ([genre, totalRevenue]) => ({ genre, totalRevenue }),
      ),
      avgRoiByYear: Object.entries(roiByYear).map(([year, rois]) => ({
        year: Number(year),
        avgROI: Number(
          (rois.reduce((a, b) => a + b, 0) / rois.length).toFixed(2),
        ),
      })),
    };

    const prompt = `Analyse this box office data showing revenue by genre and year: ${JSON.stringify(trendData)}. Identify 3 interesting trends or insights. Return JSON: [{ insight, supportingData }]`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    const insights = JSON.parse(response.text);
    res.json(insights);
  } catch (err) {
    console.error("Gemini insights error:", err);
    res
      .status(500)
      .json({ error: "Failed to generate insights", details: err.message });
  }
}
