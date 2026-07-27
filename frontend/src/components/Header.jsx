import { useAuth } from "../context/AuthContext";

export default function Header({ onLoginClick, onRegisterClick, onMyMoviesClick }) {
  const { auth, logout, isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-gradient-gold/95 shadow-gold-2xl border-b-4 border-darkgold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center gap-4 animate-fadeInDown">
            <div className="relative">
              <div className="absolute inset-0 bg-darkgold rounded-lg blur-md opacity-50"></div>
              <div className="relative bg-gradient-gold rounded-lg p-3">
                <span className="text-3xl">📊</span>
              </div>
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-darkbrown tracking-tight">
                BoxOffice
              </h1>
              <p className="text-xs sm:text-sm text-darkbrown/70 font-semibold tracking-widest">
                TRACKER
              </p>
            </div>
          </div>

          {/* Tagline */}
          <div
            className="hidden lg:block text-center animate-fadeInDown"
            style={{ animationDelay: "0.1s" }}
          >
            <p className="text-sm font-bold text-darkbrown">
              🎬 Real-Time Analytics
            </p>
          </div>

          {/* Auth controls */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="font-bold text-darkbrown hidden sm:inline">
                  👋 {auth.username}
                </span>
                {onMyMoviesClick && (
                  <button
                    onClick={onMyMoviesClick}
                    className="px-4 py-2 rounded-lg font-bold text-darkbrown border-2 border-darkbrown hover:bg-darkbrown hover:text-cream transition-all"
                  >
                    My Movies
                  </button>
                )}
                <button
                  onClick={logout}
                  className="px-4 py-2 rounded-lg font-bold bg-darkbrown text-cream hover:opacity-90 transition-all"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="px-4 py-2 rounded-lg font-bold text-darkbrown border-2 border-darkbrown hover:bg-darkbrown hover:text-cream transition-all"
                >
                  Login
                </button>
                <button
                  onClick={onRegisterClick}
                  className="px-4 py-2 rounded-lg font-bold bg-darkbrown text-cream hover:opacity-90 transition-all"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
