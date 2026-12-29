import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { DESSERT_CATEGORIES } from "../data/categories";
import heroDesserts from "../assets/cakemenu.jpg";

const DessertGallery = () => {
  return (
    <div className="min-h-screen bg-[#070a10] text-slate-100 pb-20">
      {/* Hero Section */}
      <div
        className="relative flex h-72 w-full items-center justify-center overflow-hidden border-b border-white/10 bg-cover bg-center sm:h-96"
        style={{ backgroundImage: `url(${heroDesserts})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#070a10] via-[#070a10]/65 to-black/50" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 px-4 text-center text-white"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Patisserie &amp; Indian Sweets
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">
            Sweet <span className="text-[#ff5733]">Treats</span>
          </h1>
          <p className="mt-2 max-w-xl text-base text-slate-300 sm:text-lg">
            Indulge in our full collection of cakes, pastries, gelato &amp; warm classics
          </p>
          <Link
            to="/Home"
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Main Menu
          </Link>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESSERT_CATEGORIES.map((item, idx) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
              whileHover={{ y: -6 }}
            >
              <Link
                to={item.path}
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#0d131f] shadow-lg transition-all duration-300 hover:border-[#ff5733]/40 hover:shadow-2xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d131f] via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {item.badge}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white transition-colors group-hover:text-[#ff5733]">
                      {item.name}
                    </h2>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#ff5733]" />
                  </div>
                  <p className="mt-1.5 text-sm text-slate-400">{item.subtitle}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DessertGallery;
