import mongoose from "mongoose";
import { GENRES } from "../constants/genres.js";

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    year: { type: Number, required: true },
    genre: { type: String, required: true, enum: GENRES },
    budget: { type: Number, required: true },
    boxOfficeRevenue: { type: Number, required: true },
    director: { type: String, required: true },
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

movieSchema.virtual("roi").get(function () {
  if (!this.budget) return 0;
  return Number(
    (((this.boxOfficeRevenue - this.budget) / this.budget) * 100).toFixed(2),
  );
});
movieSchema.set("toJSON", { virtuals: true });

export default mongoose.model("Movie", movieSchema);
