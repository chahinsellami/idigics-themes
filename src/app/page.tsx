import Link from "next/link";

export default function HomePage() {
  const regularThemes = [
    {
      name: "Default",
      path: "/themes/default",
      color: "from-gray-400 to-slate-500",
    },
    {
      name: "Night",
      path: "/themes/night",
      color: "from-slate-600 to-blue-700",
    },
    {
      name: "Forest",
      path: "/themes/forest",
      color: "from-emerald-500 to-green-600",
    },
    {
      name: "Beach",
      path: "/themes/beach",
      color: "from-cyan-400 to-blue-500",
    },
    {
      name: "Sunset",
      path: "/themes/sunset",
      color: "from-orange-500 to-pink-500",
    },
    {
      name: "Cosmic",
      path: "/themes/cosmic",
      color: "from-purple-600 to-indigo-700",
    },
    { name: "Neon", path: "/themes/neon", color: "from-cyan-400 to-pink-500" },
    {
      name: "Glacier",
      path: "/themes/glacier",
      color: "from-blue-200 to-indigo-400",
    },
    { name: "Lava", path: "/themes/lava", color: "from-red-600 to-orange-700" },
    {
      name: "Aurora",
      path: "/themes/aurora",
      color: "from-purple-500 to-pink-600",
    },
    {
      name: "Ocean",
      path: "/themes/ocean",
      color: "from-blue-600 to-teal-700",
    },
    {
      name: "Desert",
      path: "/themes/desert",
      color: "from-amber-500 to-orange-600",
    },
    {
      name: "Sky",
      path: "/themes/sky",
      color: "from-sky-400 to-blue-500",
    },
    {
      name: "Retro",
      path: "/themes/retro",
      color: "from-orange-500 to-pink-500",
    },
    {
      name: "Cyberpunk",
      path: "/themes/cyberpunk",
      color: "from-cyan-500 to-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-slate-800 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Profile Themes
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore our collection of beautiful profile themes. Choose from
            standard layouts or advanced testing versions with enhanced visual
            effects.
          </p>
        </div>

        {/* Regular Themes Section */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-1 flex-1 bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <h2 className="text-3xl font-bold text-slate-800 px-6">
              Standard Themes
            </h2>
            <div className="h-1 flex-1 bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {regularThemes.map((theme) => (
              <Link
                key={theme.name}
                href={theme.path}
                className="group block relative overflow-hidden"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 group-hover:-translate-y-2 group-hover:scale-105 relative z-10">
                  <div
                    className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${theme.color} rounded-t-2xl`}
                  ></div>
                  <div className="pt-4">
                    <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">
                      {theme.name}
                    </h3>
                    <p className="text-slate-600 group-hover:text-slate-700 transition-colors">
                      Classic {theme.name.toLowerCase()} themed profile layout
                    </p>
                  </div>
                  <div className="mt-4 flex items-center text-sm text-slate-500 group-hover:text-slate-600 transition-colors">
                    <span>View Theme</span>
                    <svg
                      className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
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
              </Link>
            ))}
          </div>
        </div>

        {/* Advanced Testing Showcase Section */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-1 flex-1 bg-gradient-to-r from-transparent via-indigo-300 to-transparent"></div>
            <h2 className="text-3xl font-bold text-indigo-800 px-6">
              Advanced Testing Themes
            </h2>
            <div className="h-1 flex-1 bg-gradient-to-r from-transparent via-indigo-300 to-transparent"></div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-12 border border-indigo-200 shadow-xl text-center">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <svg
                  className="w-4 h-4"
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
                Enhanced Features
              </div>
              <h3 className="text-4xl font-bold text-slate-800 mb-4">
                Experience Premium Profile Layouts
              </h3>
              <p className="text-slate-700 max-w-3xl mx-auto text-lg leading-relaxed">
                Discover our collection of Facebook-style advanced profiles
                featuring glass morphism effects, floating elements, enhanced
                depth, and premium visual styling across 11 unique themes.
              </p>
            </div>

            <Link
              href="/themes/testing-showcase"
              className="group inline-flex items-center gap-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white font-bold px-12 py-6 rounded-2xl shadow-[0_20px_60px_rgba(79,70,229,0.4)] hover:shadow-[0_25px_80px_rgba(79,70,229,0.5)] transition-all duration-500 hover:-translate-y-2 hover:scale-105 text-xl"
            >
              <svg
                className="w-6 h-6"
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
              View All Testing Themes
              <svg
                className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/40 backdrop-blur-sm rounded-xl p-4 border border-indigo-100">
                <div className="text-indigo-600 font-semibold text-lg mb-2">
                  11 Unique Themes
                </div>
                <div className="text-slate-600 text-sm">
                  From classic to cosmic, explore diverse visual styles
                </div>
              </div>
              <div className="bg-white/40 backdrop-blur-sm rounded-xl p-4 border border-purple-100">
                <div className="text-purple-600 font-semibold text-lg mb-2">
                  Premium Effects
                </div>
                <div className="text-slate-600 text-sm">
                  Glass morphism, floating elements, and depth
                </div>
              </div>
              <div className="bg-white/40 backdrop-blur-sm rounded-xl p-4 border border-blue-100">
                <div className="text-blue-600 font-semibold text-lg mb-2">
                  Facebook-Style
                </div>
                <div className="text-slate-600 text-sm">
                  Social media inspired advanced layouts
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8 border-t border-slate-200">
          <p className="text-slate-500">
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}
