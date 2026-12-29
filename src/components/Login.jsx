"use client";

import { useState } from "react";
import bgimg from "../assets/loginbg.jpg";
import logo from "../assets/logo.jpg";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../data/categories";

const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const navigate = useNavigate();

  const existingToken = localStorage.getItem("token");
  const existingTable = localStorage.getItem("tableNumber");

  const handleLoginOrSignup = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!name.trim() || !password.trim() || !tableNumber.trim()) {
      setStatus({
        type: "error",
        message: "Please enter your name, phone number, and table number.",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          password: password.trim(),
          tableNumber: tableNumber.trim(),
        }),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error("Invalid response from server.");
      }

      if (response.status === 201) {
        setStatus({
          type: "success",
          message: "Registered successfully! Submit again to sign in to your table.",
        });
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("tableNumber", tableNumber.trim());
        navigate(`/Home?table=${encodeURIComponent(tableNumber.trim())}`);
      } else {
        throw new Error("Login failed: No token received.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setStatus({
        type: "error",
        message: error.message || "Server error. Please try again in a moment.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-8">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgimg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-black/70 to-slate-900/80 backdrop-blur-[3px]" />
      </div>

      {/* Unified Frosted Glass Card */}
      <div className="relative z-10 w-full max-w-md animate-fade-in-up">
        <div className="rounded-3xl border border-white/15 bg-slate-950/65 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          {/* Header */}
          <div className="text-center">
            <img
              src={logo}
              alt="Crave Corner"
              className="mx-auto mb-4 h-16 w-16 rounded-2xl border border-white/20 bg-white/95 object-contain p-1 shadow-lg"
            />
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Welcome to <span className="text-[#ff5733]">Crave Corner</span>
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Check in with your table number to browse &amp; order
            </p>
          </div>

          {/* Quick Resume Session */}
          {existingToken && existingTable && (
            <button
              type="button"
              onClick={() => navigate(`/Home?table=${encodeURIComponent(existingTable)}`)}
              className="mt-5 w-full rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2.5 text-sm font-medium text-emerald-200 transition hover:bg-emerald-500/25"
            >
              Continue as Table {existingTable} →
            </button>
          )}

          {/* Status Banner */}
          {status.message && (
            <div
              role="alert"
              className={`mt-5 rounded-xl border px-4 py-3 text-sm font-medium ${
                status.type === "success"
                  ? "border-emerald-400/30 bg-emerald-500/20 text-emerald-100"
                  : "border-red-400/30 bg-red-500/20 text-red-100"
              }`}
            >
              {status.message}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLoginOrSignup} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-200">
                Name
              </label>
              <input
                id="login-name"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                className="h-11 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#ff5733] focus:bg-white/15 focus:ring-2 focus:ring-[#ff5733]/30"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-200">
                Phone Number
              </label>
              <input
                id="login-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Enter your phone number"
                className="h-11 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#ff5733] focus:bg-white/15 focus:ring-2 focus:ring-[#ff5733]/30"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-table" className="block text-xs font-semibold uppercase tracking-wider text-slate-200">
                Table Number
              </label>
              <input
                id="login-table"
                type="number"
                min="1"
                inputMode="numeric"
                placeholder="e.g. 5"
                className="h-11 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#ff5733] focus:bg-white/15 focus:ring-2 focus:ring-[#ff5733]/30"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`mt-2 h-11 w-full rounded-xl bg-gradient-to-r from-[#ff3131] to-[#ff5733] text-sm font-bold text-white shadow-lg shadow-[#ff3131]/25 transition-all duration-200 ${
                isLoading
                  ? "cursor-not-allowed opacity-70"
                  : "hover:from-[#e62c2c] hover:to-[#e64e2e] active:scale-[0.99]"
              }`}
            >
              {isLoading ? "Signing in..." : "Continue to Menu"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
