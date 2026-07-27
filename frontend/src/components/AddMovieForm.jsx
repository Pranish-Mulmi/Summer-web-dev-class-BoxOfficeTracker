import { GENRES } from "../constants/genres";
import { useState } from "react";

export default function AddMovieForm({ onAddMovie, genres }) {
  const [formData, setFormData] = useState({
    title: "",
    director: "",
    year: new Date().getFullYear(),
    budget: "",
    boxOfficeRevenue: "",
    genre: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title required";
    if (!formData.director.trim()) newErrors.director = "Director required";
    if (!formData.budget || formData.budget <= 0)
      newErrors.budget = "Valid budget required";
    if (!formData.boxOfficeRevenue || formData.boxOfficeRevenue <= 0)
      newErrors.boxOfficeRevenue = "Valid revenue required";
    if (!formData.genre) newErrors.genre = "Genre required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      try {
        // onAddMovie (passed from App.jsx) is responsible for the actual
        // POST /api/movies call and refetching the list afterward.
        await onAddMovie({
          ...formData,
          budget: parseInt(formData.budget),
          boxOfficeRevenue: parseInt(formData.boxOfficeRevenue),
          year: parseInt(formData.year),
        });

        setFormData({
          title: "",
          director: "",
          year: new Date().getFullYear(),
          budget: "",
          boxOfficeRevenue: "",
          genre: "",
        });
        setErrors({});
      } catch (error) {
        console.error("Error handling movie:", error);
        setErrors({
          general: error.response?.data?.error || "Something went wrong while saving the movie.",
        });
      }
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="mb-12 animate-slideInRight">
      <div className="bg-cream rounded-3xl shadow-gold-lg p-8 border-3 border-gold">
        <h2 className="text-3xl font-black text-darkbrown mb-8 flex items-center gap-3">
          <span>➕</span> Add New Movie
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div>
              <label className="block text-xs font-black text-darkbrown mb-2 uppercase tracking-widest">
                📽️ Movie Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold"
                placeholder="e.g., Avatar"
              />
              {errors.title && (
                <p className="text-red-600 text-sm mt-1">{errors.title}</p>
              )}
            </div>

            {/* Director */}
            <div>
              <label className="block text-xs font-black text-darkbrown mb-2 uppercase tracking-widest">
                🎬 Director
              </label>
              <input
                type="text"
                value={formData.director}
                onChange={(e) =>
                  setFormData({ ...formData, director: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold"
                placeholder="e.g., James Cameron"
              />
              {errors.director && (
                <p className="text-red-600 text-sm mt-1">{errors.director}</p>
              )}
            </div>

            {/* Year */}
            <div>
              <label className="block text-xs font-black text-darkbrown mb-2 uppercase tracking-widest">
                📅 Year
              </label>
              <input
                type="number"
                min="1900"
                max={new Date().getFullYear()}
                value={formData.year}
                onChange={(e) =>
                  setFormData({ ...formData, year: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold"
              />
            </div>

            {/* Genre */}
            <div>
              <label className="block text-xs font-black text-darkbrown mb-2 uppercase tracking-widest">
                🎭 Genre
              </label>
              <select
                value={formData.genre}
                onChange={(e) =>
                  setFormData({ ...formData, genre: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold"
                required
              >
                <option value="">Select Genre</option>
                {GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              {errors.genre && (
                <p className="text-red-600 text-sm mt-1">{errors.genre}</p>
              )}
            </div>

            {/* Budget */}
            <div>
              <label className="block text-xs font-black text-darkbrown mb-2 uppercase tracking-widest">
                💵 Budget
              </label>
              <input
                type="number"
                min="0"
                value={formData.budget}
                onChange={(e) =>
                  setFormData({ ...formData, budget: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold"
                placeholder="0"
              />
              {errors.budget && (
                <p className="text-red-600 text-sm mt-1">{errors.budget}</p>
              )}
            </div>

            {/* Box Office Revenue */}
            <div>
              <label className="block text-xs font-black text-darkbrown mb-2 uppercase tracking-widest">
                🎞️ Box Office Revenue
              </label>
              <input
                type="number"
                min="0"
                value={formData.boxOfficeRevenue}
                onChange={(e) =>
                  setFormData({ ...formData, boxOfficeRevenue: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gold rounded-lg font-bold text-darkbrown focus:ring-2 focus:ring-darkgold"
                placeholder="0"
              />
              {errors.boxOfficeRevenue && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.boxOfficeRevenue}
                </p>
              )}
            </div>
          </div>

          {errors.general && (
            <p className="text-red-600 text-sm font-bold text-center">{errors.general}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-gold text-darkbrown font-black text-lg py-4 rounded-2xl hover:shadow-gold-lg transition-all"
          >
            ➕ ADD MOVIE
          </button>
        </form>
      </div>
    </div>
  );
}
