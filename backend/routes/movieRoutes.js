import { Router } from "express";
import * as MovieController from "../controllers/movieController.js";
import { validateMovie } from "../middleware/validation.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/", MovieController.getMovies);
router.get("/genres/all", MovieController.getAllGenres);
router.get("/top-roi", MovieController.getTopROI);
router.get("/mine", protect, MovieController.getMyMovies);
router.get("/by-genre-revenue", MovieController.getRevenueByGenre);

router.post("/", protect, validateMovie, MovieController.addMovie);
router.put("/:id", protect, MovieController.updateMovie);
router.delete("/:id", protect, MovieController.deleteMovie);

export default router;
