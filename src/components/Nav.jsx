"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X, ShoppingCart, LogOut, Home, Headphones, UtensilsCrossed } from "lucide-react";
import logo from "../assets/logo.jpg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import axios from "axios";
import { API_BASE_URL } from "../data/categories";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [orderCount, setOrderCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const tableNumber = localStorage.getItem("tableNumber");
  const token = localStorage.getItem("token");

  const fetchOrderCount = useCallback(async () => {
    if (!tableNumber) {
      setOrderCount(0);
      return;
    }
    try {
      const res = await axios.get(`${API_BASE_URL}/api/orders/my-orders`, {
        params: { tableNumber },
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      const list = Array.isArray(res.data)
        ? res.data.filter((o) => String(o.tableNumber) === String(tableNumber))
        : [];
      setOrderCount(list.length);
    } catch {
      // Keep previous count if background check fails
    }
  }, [tableNumber, token]);

  useEffect(() => {
    fetchOrderCount();
    const onOrdersUpdated = () => fetchOrderCount();
    window.addEventListener("orders-updated", onOrdersUpdated);
    return () => window.removeEventListener("orders-updated", onOrdersUpdated);
  }, [fetchOrderCount, location.pathname]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("tableNumber");
    setIsOpen(false);
    navigate("/");
  };

  const isActive = (path) => location.pathname.toLowerCase() === path.toLowerCase();

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/15 bg-[#070a10]/90 shadow-2xl shadow-black/40 backdrop-blur-xl"
          : "border-white/10 bg-[#070a10]/80 backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link to="/Home" className="group flex items-center gap-2.5">
            <img
              className="h-10 w-10 rounded-xl border border-white/15 bg-white object-contain p-0.5 shadow-md transition-transform duration-300 group-hover:scale-105"
              src={logo}
              alt="Crave Corner Logo"
            />
            <span className="text-lg font-extrabold tracking-tight text-white">
              Crave <span className="text-[#ff5733]">Corner</span>
            </span>
          </Link>

          {tableNumber && (
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              Table {tableNumber}
            </span>
          )}
        </div>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1.5 md:flex">
          <NavLink to="/Home" active={isActive("/Home")} icon={<Home className="h-4 w-4" />}>
            Menu
          </NavLink>
          <NavLink
            to="/Home/Support"
            active={isActive("/Home/Support")}
            icon={<Headphones className="h-4 w-4" />}
          >
            Support
          </NavLink>
          <NavLink
            to="/Home/Cart"
            active={isActive("/Home/Cart")}
            icon={<ShoppingCart className="h-4 w-4" />}
            badge={orderCount > 0 ? orderCount : null}
          >
            My Orders
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="ml-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff3131] to-[#ff5733] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#ff3131]/20 transition hover:from-[#e62c2c] hover:to-[#e64e2e] active:scale-[0.98]"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          {tableNumber && (
            <span className="rounded-full border border-emerald-400/25 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
              T-{tableNumber}
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="rounded-xl p-2 text-slate-200 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#ff5733]"
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#ff3131] via-[#ff5733] to-amber-400"
      />

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-t border-white/10 bg-[#0b101b] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            <MobileNavLink to="/Home" active={isActive("/Home")} icon={<Home className="h-5 w-5" />}>
              Menu
            </MobileNavLink>
            <MobileNavLink
              to="/Home/Support"
              active={isActive("/Home/Support")}
              icon={<Headphones className="h-5 w-5" />}
            >
              Support
            </MobileNavLink>
            <MobileNavLink
              to="/Home/Cart"
              active={isActive("/Home/Cart")}
              icon={<ShoppingCart className="h-5 w-5" />}
              badge={orderCount > 0 ? orderCount : null}
            >
              My Orders
            </MobileNavLink>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-2 flex w-full items-center gap-3 rounded-xl bg-gradient-to-r from-[#ff3131] to-[#ff5733] px-4 py-3 text-left text-base font-semibold text-white"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ to, icon, children, active, badge }) => (
  <Link
    to={to}
    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
      active
        ? "bg-white/15 text-white shadow-inner"
        : "text-slate-300 hover:bg-white/10 hover:text-white"
    }`}
  >
    {icon}
    <span>{children}</span>
    {badge !== null && badge !== undefined && (
      <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff3131] px-1.5 text-[11px] font-bold text-white">
        {badge}
      </span>
    )}
  </Link>
);

const MobileNavLink = ({ to, icon, children, active, badge }) => (
  <Link
    to={to}
    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
      active
        ? "bg-white/15 text-white"
        : "text-slate-300 hover:bg-white/10 hover:text-white"
    }`}
  >
    <span className="flex items-center gap-3">
      {icon}
      {children}
    </span>
    {badge !== null && badge !== undefined && (
      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff3131] px-1.5 text-xs font-bold text-white">
        {badge}
      </span>
    )}
  </Link>
);

export default Navbar;
