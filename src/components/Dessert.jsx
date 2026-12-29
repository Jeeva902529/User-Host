import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DESSERT_CATEGORIES } from "../data/categories";
import dessertVariety from "../assets/more.jpg";

const DessertGallery = () => {
  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Hero Section */}
      <div
        className="relative flex h-64 w-full items-center justify-center bg-cover bg-center sm:h-80"
        style={{ backgroundImage: `url(${dessertVariety})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-black/55 to-black/40" />
        <div className="relative z-10 px-4 text-center text-white">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Sweet <span className="text-[#ff5733]">Treats</span>
          </h1>
          <p className="mt-2 text-base text-slate-200 sm:text-xl">
            Indulge in our full collection of cakes, pastries &amp; Indian classics
          </p>
          <Link
            to="/Home"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Main Menu
          </Link>
        </div>
      </div>

      {/* Grid */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESSERT_CATEGORIES.map((item) => (
            <Link
              key={item.slug}
              to={item.path}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {item.badge}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-[#122348] group-hover:text-[#ff3131] transition-colors">
                    {item.name}
                  </h2>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#ff3131]" />
                </div>
                <p className="mt-1.5 text-sm text-slate-600">{item.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DessertGallery;
