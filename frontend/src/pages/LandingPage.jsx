export default function LandingPage({ onLoginClick, onRegisterClick, onBrowseClick }) {
  const features = [
    {
      icon: "💰",
      title: "ROI Tracking",
      desc: "See profit and loss at a glance with color-coded ROI badges on every movie.",
    },
    {
      icon: "📊",
      title: "Financial Analytics",
      desc: "Revenue-by-genre and ROI-trend charts built from live, aggregated data.",
    },
    {
      icon: "✨",
      title: "AI Market Insights",
      desc: "Gemini analyses your box office data and surfaces the trends worth noticing.",
    },
    {
      icon: "🔒",
      title: "Your Own Contributions",
      desc: "Sign in to add movies under your name — manage only what you added.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-gold">
      {/* Minimal top nav */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-gold rounded-lg p-2 border-2 border-darkgold">
            <span className="text-2xl">📊</span>
          </div>
          <span className="text-2xl font-black text-darkbrown tracking-tight">BoxOffice Tracker</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onLoginClick}
            className="px-4 py-2 rounded-lg font-bold text-darkbrown border-2 border-darkbrown hover:bg-darkbrown hover:text-cream transition-all"
          >
            Log In
          </button>
          <button
            onClick={onRegisterClick}
            className="px-4 py-2 rounded-lg font-bold bg-darkbrown text-cream hover:opacity-90 transition-all"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest bg-darkbrown text-cream mb-6">
          MOVIE FINANCIAL ANALYTICS
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-darkbrown leading-tight mb-6">
          Track box office performance
          <br />
          like a studio executive
        </h1>
        <p className="text-lg text-darkbrown/80 font-semibold max-w-2xl mx-auto mb-10">
          Log budgets and revenue, watch ROI update live, and let AI surface the trends behind
          every genre and year.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onRegisterClick}
            className="px-8 py-4 rounded-2xl font-black text-lg bg-gradient-gold text-darkbrown shadow-gold-lg border-2 border-darkgold hover:shadow-gold-2xl transition-all"
          >
            Get Started — It's Free
          </button>
          <button
            onClick={onBrowseClick}
            className="px-8 py-4 rounded-2xl font-black text-lg text-darkbrown border-2 border-darkbrown hover:bg-darkbrown hover:text-cream transition-all"
          >
            Browse Movies First
          </button>
        </div>
      </section>

      {/* Feature grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-cream rounded-2xl p-6 shadow-card border-2 border-gold text-center"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-black text-darkbrown mb-2">{f.title}</h3>
              <p className="text-sm text-darkbrown/70 font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-darkbrown py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-black text-cream mb-4">Ready to add your first movie?</h2>
          <button
            onClick={onRegisterClick}
            className="px-8 py-3 rounded-xl font-black bg-gradient-gold text-darkbrown shadow-gold-lg hover:shadow-gold-2xl transition-all"
          >
            Create Free Account
          </button>
        </div>
      </section>
    </div>
  );
}
