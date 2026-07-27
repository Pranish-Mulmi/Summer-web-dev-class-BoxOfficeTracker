import { useState, useMemo, useEffect } from "react";
import { useAuth } from "./context/AuthContext";
import Header from "./components/Header";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MyMoviesPage from "./pages/MyMoviesPage";
import FeaturedMovie from "./components/FeaturedMovie";
import StatsDashboard from "./components/StatsDashboard";
import FilterBar from "./components/FilterBar";
import MovieGrid from "./components/MovieGrid";
import AddMovieForm from "./components/AddMovieForm";
import RevenueByGenreChart from "./components/RevenueByGenreChart";
import ROITrendChart from "./components/ROITrendChart";
import AIInsightsPanel from "./components/AIInsightsPanel";
import { GENRES } from "./constants/genres";
import { calculateROI } from "./utils/calculations";
import { getMovies, getGenreRevenue, addMovie, deleteMovie } from "./api/movieApi";

function App() {
  const { isAuthenticated } = useAuth();
  const [authView, setAuthView] = useState(null); // null | "login" | "register"
  const [view, setView] = useState(() => (isAuthenticated ? "home" : "landing")); // "landing" | "home" | "myMovies"

  const [movies, setMovies] = useState([]);
  const [genreRevenue, setGenreRevenue] = useState([]);
  const [yearRange, setYearRange] = useState({ from: 2010, to: 2024 });
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortBy, setSortBy] = useState("roi-desc");
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchMovies = async () => {
    const data = await getMovies();
    setMovies(data);
  };

  const fetchGenreRevenue = async () => {
    const data = await getGenreRevenue();
    setGenreRevenue(data);
  };

  useEffect(() => {
    async function loadInitialData() {
      try {
        await Promise.all([fetchMovies(), fetchGenreRevenue()]);
      } catch (error) {
        setErrors((prev) => [...prev, error.message]);
      } finally {
        setIsLoading(false);
      }
    }
    loadInitialData();
  }, []);

  const processedMovies = useMemo(() => {
    let filtered = movies.filter((movie) => {
      const yearMatch = movie.year >= yearRange.from && movie.year <= yearRange.to;
      const genreMatch = selectedGenre === "" || movie.genre === selectedGenre;
      return yearMatch && genreMatch;
    });

    filtered.sort((a, b) => {
      const roiA = parseFloat(calculateROI(a.budget, a.boxOfficeRevenue));
      const roiB = parseFloat(calculateROI(b.budget, b.boxOfficeRevenue));

      switch (sortBy) {
        case "roi-desc":
          return roiB - roiA;
        case "roi-asc":
          return roiA - roiB;
        case "revenue-desc":
          return b.boxOfficeRevenue - a.boxOfficeRevenue;
        case "year-desc":
          return b.year - a.year;
        case "year-asc":
          return a.year - b.year;
        default:
          return roiB - roiA;
      }
    });

    return filtered;
  }, [movies, yearRange, selectedGenre, sortBy]);

  // Actually persists to MongoDB via POST /api/movies, then refetches
  // so the UI, the database, and Postman all agree on the same data.
  const handleAddMovie = async (movieData) => {
    await addMovie(movieData);
    await Promise.all([fetchMovies(), fetchGenreRevenue()]);
  };

  const handleDeleteMovie = async (id) => {
    try {
      await deleteMovie(id);
      await Promise.all([fetchMovies(), fetchGenreRevenue()]);
    } catch (error) {
      alert(error.response?.data?.error || "Could not delete movie");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-gold flex items-center justify-center font-black text-darkbrown text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-gold">
      {authView === "login" && (
        <>
          <Header onLoginClick={() => setAuthView("login")} onRegisterClick={() => setAuthView("register")} />
          <LoginPage
            onSuccess={() => {
              setAuthView(null);
              setView("home");
            }}
            onSwitchToRegister={() => setAuthView("register")}
          />
        </>
      )}
      {authView === "register" && (
        <>
          <Header onLoginClick={() => setAuthView("login")} onRegisterClick={() => setAuthView("register")} />
          <RegisterPage
            onSuccess={() => {
              setAuthView(null);
              setView("home");
            }}
            onSwitchToLogin={() => setAuthView("login")}
          />
        </>
      )}

      {!authView && view === "landing" && (
        <LandingPage
          onLoginClick={() => setAuthView("login")}
          onRegisterClick={() => setAuthView("register")}
          onBrowseClick={() => setView("home")}
        />
      )}

      {!authView && view === "myMovies" && (
        <>
          <Header
            onLoginClick={() => setAuthView("login")}
            onRegisterClick={() => setAuthView("register")}
            onMyMoviesClick={() => setView(view === "myMovies" ? "home" : "myMovies")}
          />
          <MyMoviesPage onBack={() => setView("home")} />
        </>
      )}

      {!authView && view === "home" && (
        <>
          <Header
            onLoginClick={() => setAuthView("login")}
            onRegisterClick={() => setAuthView("register")}
            onMyMoviesClick={() => setView(view === "myMovies" ? "home" : "myMovies")}
          />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {errors.length > 0 && (
            <div className="mb-8 bg-red-100 border-2 border-red-400 text-red-700 rounded-xl p-4 font-bold">
              Couldn't reach the server: {errors[errors.length - 1]}
            </div>
          )}

          {/* Featured Movie */}
          {processedMovies.length > 0 && <FeaturedMovie movies={processedMovies} />}

          {/* Stats */}
          {processedMovies.length > 0 && <StatsDashboard movies={processedMovies} />}

          {/* AI Insights */}
          <AIInsightsPanel />

          {/* Charts */}
          <RevenueByGenreChart data={genreRevenue} />
          <ROITrendChart movies={movies} />

          {/* Add Movie - only when logged in */}
          {isAuthenticated ? (
            <AddMovieForm onAddMovie={handleAddMovie} genres={GENRES} />
          ) : (
            <p className="mb-12 text-darkbrown font-bold bg-cream border-2 border-gold rounded-2xl p-5 text-center">
              🔒{" "}
              <button onClick={() => setAuthView("login")} className="underline">
                Log in
              </button>{" "}
              to add movies.
            </p>
          )}

          {/* Filters */}
          <FilterBar
            yearRange={yearRange}
            onYearRangeChange={(type, value) => setYearRange((p) => ({ ...p, [type]: value }))}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
            genres={GENRES}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {/* Movie Grid */}
          <MovieGrid movies={processedMovies} onDelete={isAuthenticated ? handleDeleteMovie : undefined} />
        </main>
        </>
      )}
    </div>
  );
}

export default App;
