"use client";

import Link from "next/link";

export default function TestingShowcasePage() {
  const testingThemes = [
    {
      name: "Testing (Original)",
      description: "Facebook-style profile with advanced depth effects",
      href: "/themes/testing",
      gradient: "from-blue-600 to-purple-600",
    },
    {
      name: "Night Testing",
      description: "Dark theme with star-filled sky and purple accents",
      href: "/themes/testing-night",
      gradient: "from-purple-800 to-indigo-900",
    },
    {
      name: "Forest Testing",
      description: "Natural green theme with woodland atmosphere",
      href: "/themes/testing-forest",
      gradient: "from-green-600 to-emerald-700",
    },
    {
      name: "Beach Testing",
      description: "Coastal blue theme with ocean-inspired elements",
      href: "/themes/testing-beach",
      gradient: "from-blue-500 to-cyan-600",
    },
    {
      name: "Sunset Testing",
      description: "Warm orange theme with golden hour vibes",
      href: "/themes/testing-sunset",
      gradient: "from-orange-500 to-red-600",
    },
    {
      name: "Cosmic Testing",
      description: "Space theme with galaxy effects and cosmic elements",
      href: "/themes/testing-cosmic",
      gradient: "from-purple-600 to-pink-700",
    },
    {
      name: "Neon Testing",
      description: "Vibrant neon theme with electric blue accents",
      href: "/themes/testing-neon",
      gradient: "from-cyan-400 to-blue-600",
    },
    {
      name: "Glacier Testing",
      description: "Ice-cold theme with pristine winter aesthetics",
      href: "/themes/testing-glacier",
      gradient: "from-blue-200 to-indigo-400",
    },
    {
      name: "Lava Testing",
      description: "Fiery theme with molten effects and warm glows",
      href: "/themes/testing-lava",
      gradient: "from-red-600 to-orange-700",
    },
    {
      name: "Aurora Testing",
      description: "Northern lights theme with magical animated backgrounds",
      href: "/themes/testing-aurora",
      gradient: "from-purple-500 to-pink-600",
    },
    {
      name: "Ocean Testing",
      description: "Deep sea theme with floating bubble effects",
      href: "/themes/testing-ocean",
      gradient: "from-blue-600 to-teal-700",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      {/* Background effects */}
      <div className="fixed inset-0 bg-[url('/x0jrus041ea71.png')] bg-cover bg-center opacity-10" />
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/40 via-blue-900/30 to-slate-900/40" />

      {/* Floating elements */}
      <div className="fixed top-20 left-10 w-3 h-3 bg-purple-400/40 rounded-full blur-sm animate-pulse" />
      <div className="fixed top-40 right-20 w-4 h-4 bg-blue-400/40 rounded-full blur-sm animate-pulse delay-500" />
      <div className="fixed bottom-32 left-1/4 w-2 h-2 bg-pink-400/40 rounded-full blur-sm animate-pulse delay-1000" />
      <div className="fixed bottom-60 right-1/3 w-5 h-5 bg-cyan-400/40 rounded-full blur-sm animate-pulse delay-700" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(147,51,234,0.5)]">
            Advanced Testing Themes
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Explore our collection of Facebook-style profile layouts with
            advanced visual effects, glass morphism, and unique thematic
            designs.
          </p>

          {/* Back to home button */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 mt-8 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-2xl shadow-[0_8px_32px_rgba(147,51,234,0.4)] hover:from-purple-700 hover:to-blue-700 hover:shadow-[0_12px_40px_rgba(147,51,234,0.5)] transition-all duration-300 hover:-translate-y-1"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* Testing themes grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testingThemes.map((theme, index) => (
            <Link
              key={theme.name}
              href={theme.href}
              className="group relative block p-8 bg-slate-800/60 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-2 hover:border-slate-600/60"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Card background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-10 rounded-3xl group-hover:opacity-20 transition-opacity duration-500`}
              />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${theme.gradient} shadow-lg flex items-center justify-center`}
                  >
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-slate-100 transition-colors duration-300">
                    {theme.name}
                  </h3>
                </div>

                <p className="text-slate-400 leading-relaxed mb-6 group-hover:text-slate-300 transition-colors duration-300">
                  {theme.description}
                </p>

                <div className="flex items-center justify-between">
                  <span
                    className={`text-sm font-semibold bg-gradient-to-r ${theme.gradient} bg-clip-text text-transparent`}
                  >
                    Advanced Profile
                  </span>
                  <svg
                    className="w-5 h-5 text-slate-500 group-hover:text-slate-400 group-hover:translate-x-1 transition-all duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Hover glow effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500 blur-xl`}
              />
            </Link>
          ))}
        </div>

        {/* Footer info */}
        <div className="mt-16 text-center">
          <div className="bg-slate-800/40 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
            <h3 className="text-2xl font-bold text-white mb-4">
              About Advanced Testing Themes
            </h3>
            <p className="text-slate-400 max-w-4xl mx-auto leading-relaxed">
              These testing themes showcase advanced CSS techniques including
              glass morphism, complex shadow systems, gradient effects, floating
              animations, and depth layering. Each theme maintains the
              Facebook-style profile layout while incorporating unique visual
              elements and sophisticated design patterns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
