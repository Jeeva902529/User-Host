"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X, ShoppingCart, LogOut, Home, Headphones, UtensilsCrossed } from "lucide-react";
import logo from "../assets/logo.jpg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../data/categories";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [orderCount, setOrderCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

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
      className={`sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-xs"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link to="/Home" className="flex items-center gap-2.5 group">
            <img
              className="h-10 w-10 rounded-xl border border-slate-200 bg-white object-contain p-0.5 shadow-xs transition-transform duration-200 group-hover:scale-105"
              src={logo}
              alt="Crave Corner Logo"
            />
            <span className="text-lg font-extrabold tracking-tight text-[#122348]">
              Crave <span className="text-[#ff3131]">Corner</span>
            </span>
          </Link>

          {tableNumber && (
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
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
            className="ml-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff3131] to-[#ff5733] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-[#e62c2c] hover:to-[#e64e2e]"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          {tableNumber && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              T-{tableNumber}
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="rounded-xl p-2 text-slate-700 hover:bg-slate-100 hover:text-[#ff3131] focus:outline-none focus:ring-2 focus:ring-[#ff3131]"
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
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
        ? "bg-[#122348] text-white"
        : "text-slate-700 hover:bg-slate-100 hover:text-[#ff3131]"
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
        ? "bg-[#122348] text-white"
        : "text-slate-700 hover:bg-slate-100 hover:text-[#ff3131]"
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
