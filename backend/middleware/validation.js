import { GENRES } from "../constants/genres.js";

export function validateMovie(req, res, next) {
  const { title, director, year, budget, boxOfficeRevenue, genre } = req.body;

  if (!title || !director || !year || !budget || !boxOfficeRevenue || !genre) {
    return res.status(400).json({ error: "All fields are required" });
  }
  if (!GENRES.includes(genre)) {
    return res.status(400).json({ error: `Genre must be one of: ${GENRES.join(", ")}` });
  }
  next();
}
