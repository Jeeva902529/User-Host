import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Sparkles, ArrowRight, Flame, Clock, Utensils } from "lucide-react";
import { MAIN_CATEGORIES, DESSERT_CATEGORIES, CATEGORIES } from "../data/categories";
import heroDining from "../assets/loginbg.jpg";
import pizzaHero from "../assets/pizza.jpg";
import biryaniHero from "../assets/biryani-menu.jpg";
import momosHero from "../assets/momos-menu.jpg";
import cakeHero from "../assets/cakemenu.jpg";
import dessertVariety from "../assets/more.jpg";

const MARQUEE_ITEMS = [
  "WOOD-FIRED PIZZAS",
  "ROYAL SAFFRON BIRYANI",
  "HAND-FOLDED MOMOS",
  "CRISPY SOUTH INDIAN DOSA",
  "TANDOORI BUTTER NAAN",
  "WOK-TOSSED NOODLES",
  "ARTISANAL DESSERTS",
];

function Menu() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // all | main | dessert

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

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
    <div className="min-h-screen overflow-x-hidden bg-[#070a10] text-slate-100 pb-20">
      {/* Editorial Parallax Hero */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-white/10">
        <motion.div
          style={{ y: heroImageY, opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <img
            src={heroDining}
            alt="Crave Corner Dining"
            className="h-full w-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070a10]/80 via-[#070a10]/70 to-[#070a10]" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-300 backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Kitchen Open · Freshly Crafted to Order
              </motion.div>

              {/* Kinetic Headline */}
              <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                {["CRAVE.", "SAVOR.", "REPEAT."].map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`mr-3 inline-block ${
                      idx === 1
                        ? "bg-gradient-to-r from-[#ff3131] via-[#ff5733] to-amber-400 bg-clip-text text-transparent"
                        : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.4 }}
                className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg"
              >
                From wood-fired pizzas and smoky wok classics to warm Indian sweets—customize every dish and order straight from your table.
              </motion.p>
            </div>

            {/* Search & Animated Filter Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-white/5 p-4 shadow-2xl backdrop-blur-xl"
            >
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-200" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search categories (Pizza, Biryani, Cake)..."
                  className="h-11 w-full rounded-xl border border-white/15 bg-black/40 pl-10 pr-4 text-sm text-white placeholder-slate-300 outline-none transition focus:border-[#ff5733] focus:ring-2 focus:ring-[#ff5733]/30"
                />
              </div>

              <div className="mt-3 flex gap-1.5 rounded-xl bg-black/40 p-1 text-xs font-semibold">
                {[
                  { id: "all", label: "All Categories" },
                  { id: "main", label: "Main Course" },
                  { id: "dessert", label: "Desserts" },
                ].map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex-1 rounded-lg px-3 py-2 transition-colors ${
                        active ? "text-white" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="home-tab-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#ff3131] to-[#ff5733] shadow-md"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Infinite Culinary Marquee */}
      <div className="overflow-hidden border-b border-white/10 bg-[#0c111c] py-3.5">
        <div className="animate-marquee flex items-center gap-8 text-xs font-bold tracking-[0.2em] text-slate-300">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{text}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5733]" />
            </span>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {search.trim() ? (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-white">
              Search Results ({searchResults.length})
            </h2>
            {searchResults.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-slate-400">
                No categories match "{search}".
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
                {searchResults.map((item, idx) => (
                  <CategoryCard key={item.slug} item={item} index={idx} />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* 2027 Bento Grid Chef's Spotlight */}
            {activeTab === "all" && (
              <section className="mt-12">
                <div className="mb-6 flex items-end justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#ff5733]">
                      Curated Picks
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      Chef&apos;s Spotlight
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:grid-rows-2">
                  {/* Large Feature Bento Tile */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="md:col-span-6 md:row-span-2"
                  >
                    <Link
                      to="/Home/Pizza"
                      className="group relative flex h-72 w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-900 md:h-full md:min-h-[360px]"
                    >
                      <img
                        src={pizzaHero}
                        alt="Wood-Fired Pizzas"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff3131] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                          <Flame className="h-3.5 w-3.5" />
                          Most Ordered
                        </span>
                        <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                          Artisanal Wood-Fired Pizzas
                        </h3>
                        <p className="mt-1.5 max-w-md text-sm text-slate-300">
                          Hand-stretched dough, bubbling mozzarella &amp; custom toppings made fresh.
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff5733] group-hover:translate-x-1 transition-transform">
                          Customize &amp; Order <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>

                  {/* Top-Right Bento Tile */}
                  <motion.div
                    initial={{ opacity: 0.85, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.01 }}
                    transition={{ duration: 0.45, delay: 0.05 }}
                    className="md:col-span-6"
                  >
                    <Link
                      to="/Home/Biriyani"
                      className="group relative flex h-52 w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-900"
                    >
                      <img
                        src={biryaniHero}
                        alt="Royal Biryani"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent" />
                      <div className="relative z-10 flex w-full flex-col justify-end p-6">
                        <span className="inline-flex w-fit items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                          <Utensils className="h-3 w-3" /> Signature
                        </span>
                        <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                          Royal Saffron Biryani
                        </h3>
                        <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                          Slow-cooked dum biryani with aromatic whole spices
                        </p>
                      </div>
                    </Link>
                  </motion.div>

                  {/* Bottom-Right Split Bento Tiles */}
                  <motion.div
                    initial={{ opacity: 0.85, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.01 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="md:col-span-3"
                  >
                    <Link
                      to="/Home/Momos"
                      className="group relative flex h-44 w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-900"
                    >
                      <img
                        src={momosHero}
                        alt="Hand-Folded Momos"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                      <div className="relative z-10 flex w-full flex-col justify-end p-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff5733]">
                          Steamed &amp; Crispy
                        </span>
                        <h3 className="text-lg font-bold text-white">Momos</h3>
                      </div>
                    </Link>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0.85, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.01 }}
                    transition={{ duration: 0.45, delay: 0.15 }}
                    className="md:col-span-3"
                  >
                    <Link
                      to="/Desserts"
                      className="group relative flex h-44 w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-900"
                    >
                      <img
                        src={cakeHero}
                        alt="Sweet Finale Desserts"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                      <div className="relative z-10 flex w-full flex-col justify-end p-4">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          <Clock className="h-3 w-3" /> 12 Varieties
                        </span>
                        <h3 className="text-lg font-bold text-white">Desserts →</h3>
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </section>
            )}

            {/* Main Course Grid */}
            {showMain && (
              <section className="mt-16">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#ff5733]">
                      Savory Kitchen
                    </span>
                    <h2
                      aria-label="MENU"
                      className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                    >
                      <span className="text-[#ff5733]">ME</span>NU
                    </h2>
                    <p className="mt-1 text-sm text-slate-400 sm:text-base">
                      Tap any category to explore dishes, filter Veg/Non-Veg, and customize add-ons.
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
                  {MAIN_CATEGORIES.map((item, idx) => (
                    <CategoryCard key={item.slug} item={item} index={idx} />
                  ))}
                </div>
              </section>
            )}

            {/* Desserts Grid */}
            {showDesserts && (
              <section className="mt-16">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                      Patisserie &amp; Mithai
                    </span>
                    <h2
                      aria-label="DESSERTS"
                      className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                    >
                      <span className="text-[#ff5733]">DESS</span>ERTS
                    </h2>
                    <p className="mt-1 text-sm text-slate-400 sm:text-base">
                      Sweet treats and warm classics to finish your meal.
                    </p>
                  </div>
                  <Link
                    to="/Desserts"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#ff5733] hover:underline"
                  >
                    View all 12 <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
                  {featuredDesserts.map((item, idx) => (
                    <CategoryCard key={item.slug} item={item} index={idx} />
                  ))}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: 0.25 }}
                    whileHover={{ y: -6 }}
                  >
                    <Link
                      to="/Desserts"
                      className="group relative flex aspect-square overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-lg"
                    >
                      <img
                        src={dessertVariety}
                        alt="More Desserts"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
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
                  </motion.div>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function CategoryCard({ item, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0.85, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.2) }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link
        to={item.path}
        className="group relative block aspect-square overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-lg transition-shadow duration-300 hover:border-[#ff5733]/40 hover:shadow-2xl hover:shadow-[#ff3131]/10"
      >
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <span className="inline-block rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-100 backdrop-blur-md">
            {item.badge}
          </span>
          <h3 className="mt-1.5 flex items-center justify-between text-base font-bold text-white sm:text-lg">
            {item.name}
            <ArrowRight className="h-4 w-4 text-[#ff5733] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </h3>
        </div>
      </Link>
    </motion.div>
  );
}

export default Menu;
