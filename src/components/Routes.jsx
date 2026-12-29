import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Dessert from "./Dessert";
import Nav from "./Nav";
import Footer from "./Footer";
import Login from "./Login";
import Cart from "./Maincart";
import Support from "./Support";
import CategoryMenu from "./CategoryMenu";
import { CATEGORIES } from "../data/categories";

function Error404() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ff3131]">
        404 Error
      </span>
      <h1 className="mt-4 text-4xl font-extrabold text-[#122348]">Page Not Found</h1>
      <p className="mt-2 max-w-md text-slate-600">
        The page you requested doesn't exist or may have moved.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          to="/Home"
          className="rounded-xl bg-[#122348] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1a3266]"
        >
          Go to Menu
        </Link>
        <Link
          to="/"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#122348] transition hover:bg-slate-100"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Root */}
      <Route path="/" element={<Login />} />

      {/* Main & Utility Routes */}
      <Route
        path="/Home"
        element={
          <>
            <Nav />
            <Home />
            <Footer />
          </>
        }
      />
      <Route path="/Home/Cart" element={<Cart />} />
      <Route
        path="/Home/Support"
        element={
          <>
            <Nav />
            <Support />
            <Footer />
          </>
        }
      />
      <Route
        path="/Desserts"
        element={
          <>
            <Nav />
            <Dessert />
            <Footer />
          </>
        }
      />

      {/* Dynamic Category Route */}
      <Route
        path="/menu/:category"
        element={
          <>
            <Nav />
            <CategoryMenu />
          </>
        }
      />

      {/* Legacy Category Routes (all powered by CategoryMenu) */}
      {CATEGORIES.map((cat) => (
        <Route
          key={cat.path}
          path={cat.path}
          element={
            <>
              <Nav />
              <CategoryMenu categorySlug={cat.slug} />
            </>
          }
        />
      ))}

      {/* 404 Fallback */}
      <Route path="*" element={<Error404 />} />
    </Routes>
  );
}

export default AppRoutes;
