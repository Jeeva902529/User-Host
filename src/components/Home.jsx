import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Sparkles, ArrowRight } from "lucide-react";
import { MAIN_CATEGORIES, DESSERT_CATEGORIES, CATEGORIES } from "../data/categories";
import dessertVariety from "../assets/more.jpg";

function Menu() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // all | main | dessert

  const featuredDesserts = useMemo(() => DESSERT_CATEGORIES.slice(0, 7), []);

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.badge.toLowerCase().includes(q)
    );
  }, [search]);

  const showMain = activeTab === "all" || activeTab === "main";
  const showDesserts = activeTab === "all" || activeTab === "dessert";

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Hero Banner */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#122348] via-[#182d5c] to-[#0f172a] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#ff3131]/25 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#ff5733]/20 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Freshly Prepared to Order
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Welcome to <span className="text-[#ff5733]">Crave Corner</span>
              </h1>
              <p className="mt-2 text-base text-slate-300 sm:text-lg">
                Crave. Savor. Repeat. Pick a category below to customize your dishes.
              </p>
            </div>

            {/* Search & Section Filter */}
            <div className="w-full max-w-md space-y-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-200" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search categories (Pizza, Biryani, Cake)..."
                  className="h-11 w-full rounded-xl border border-white/20 bg-white/15 pl-10 pr-4 text-sm text-white placeholder-slate-200 backdrop-blur-md outline-none focus:border-[#ff5733] focus:bg-white/20"
                />
              </div>

              <div className="flex gap-2 text-xs font-semibold">
                {[
                  { id: "all", label: "All Categories" },
                  { id: "main", label: "Main Course" },
                  { id: "dessert", label: "Desserts" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-3 py-1.5 transition ${
                      activeTab === tab.id
                        ? "bg-[#ff3131] text-white shadow-sm"
                        : "bg-white/10 text-slate-200 hover:bg-white/20"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {search.trim() ? (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-[#122348]">
              Search Results ({searchResults.length})
            </h2>
            {searchResults.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
                No categories match "{search}".
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
                {searchResults.map((item) => (
                  <CategoryCard key={item.slug} item={item} />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {showMain && (
              <section className="mt-12">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 aria-label="MENU" className="text-2xl font-extrabold tracking-tight text-[#122348] sm:text-3xl">
                      <span className="text-[#ff3131]">ME</span>NU
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 sm:text-base">
                      Explore our savory favorites crafted fresh in the kitchen.
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
                  {MAIN_CATEGORIES.map((item) => (
                    <CategoryCard key={item.slug} item={item} />
                  ))}
                </div>
              </section>
            )}

            {showDesserts && (
              <section className="mt-14">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 aria-label="DESSERTS" className="text-2xl font-extrabold tracking-tight text-[#122348] sm:text-3xl">
                      <span className="text-[#ff3131]">DESS</span>ERTS
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 sm:text-base">
                      Sweet treats and warm classics to finish your meal.
                    </p>
                  </div>
                  <Link
                    to="/Desserts"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#ff3131] hover:underline"
                  >
                    View all 12 <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
                  {featuredDesserts.map((item) => (
                    <CategoryCard key={item.slug} item={item} />
                  ))}
                  <Link
                    to="/Desserts"
                    className="group relative aspect-square overflow-hidden rounded-2xl bg-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <img
                      src={dessertVariety}
                      alt="More Desserts"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="inline-block rounded-full bg-[#ff3131] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        +5 More
                      </span>
                      <h3 className="mt-1.5 flex items-center justify-between text-lg font-bold text-white">
                        All Desserts
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </h3>
                    </div>
                  </Link>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function CategoryCard({ item }) {
  return (
    <Link
      to={item.path}
      className="group relative aspect-square overflow-hidden rounded-2xl bg-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <img
        src={item.image}
        alt={item.name}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-100 backdrop-blur-sm">
          {item.badge}
        </span>
        <h3 className="mt-1.5 flex items-center justify-between text-base font-bold text-white sm:text-lg">
          {item.name}
          <ArrowRight className="h-4 w-4 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
        </h3>
      </div>
    </Link>
  );
}

export default Menu;
