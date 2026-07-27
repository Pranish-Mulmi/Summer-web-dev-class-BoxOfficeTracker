import Movie from "../models/Movie.js";
import { GENRES } from "../constants/genres.js";

export async function getMovies(req, res) {
  try {
    const { yearFrom, yearTo, genre } = req.query;
    const filter = {};
    if (yearFrom || yearTo) filter.year = {};
    if (yearFrom) filter.year.$gte = Number(yearFrom);
    if (yearTo) filter.year.$lte = Number(yearTo);
    if (genre) filter.genre = genre;

    const movies = await Movie.find(filter).sort({ createdAt: -1 });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getAllGenres(req, res) {
  res.json(GENRES);
}

export async function getTopROI(req, res) {
  const movies = await Movie.find();
  const ranked = movies.sort((a, b) => b.roi - a.roi).slice(0, 5);
  res.json(ranked);
}

export async function getMyMovies(req, res) {
  const movies = await Movie.find({ addedBy: req.userId }).sort({ createdAt: -1 });
  res.json(movies);
}

export async function getRevenueByGenre(req, res) {
  const result = await Movie.aggregate([
    { $group: { _id: "$genre", totalRevenue: { $sum: "$boxOfficeRevenue" } } },
    { $project: { genre: "$_id", totalRevenue: 1, _id: 0 } },
  ]);
  res.json(result);
}

export async function addMovie(req, res) {
  try {
    const movie = await Movie.create({ ...req.body, addedBy: req.userId });
    res.status(201).json(movie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateMovie(req, res) {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!movie) return res.status(404).json({ error: "Movie not found" });
    res.json(movie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteMovie(req, res) {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ error: "Movie not found" });
    if (String(movie.addedBy) !== req.userId) {
      return res.status(403).json({ error: "You can only delete movies you added" });
    }
    await movie.deleteOne();
    res.json(movie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
