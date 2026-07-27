import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Movie from "./models/Movie.js";

dotenv.config();

const sampleMovies = [
  { title: "Avatar: The Way of Water", year: 2022, genre: "Sci-Fi", budget: 350000000, boxOfficeRevenue: 2320250281, director: "James Cameron" },
  { title: "Top Gun: Maverick", year: 2022, genre: "Action", budget: 170000000, boxOfficeRevenue: 1495128061, director: "Joseph Kosinski" },
  { title: "The Avengers", year: 2012, genre: "Action", budget: 220000000, boxOfficeRevenue: 1520640960, director: "Joss Whedon" },
  { title: "Inception", year: 2010, genre: "Sci-Fi", budget: 160000000, boxOfficeRevenue: 839306925, director: "Christopher Nolan" },
  { title: "Barbie", year: 2023, genre: "Comedy", budget: 145000000, boxOfficeRevenue: 1440900000, director: "Greta Gerwig" },
];

const run = async () => {
  await connectDB();
  await Movie.deleteMany({});
  await Movie.insertMany(sampleMovies);
  console.log("Seeded 5 movies");
  await mongoose.connection.close();
};

run();
