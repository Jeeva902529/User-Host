"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { ArrowLeft, Minus, Plus, Search, ShoppingBag, Sparkles } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { API_BASE_URL, findCategory } from "../data/categories";
import { useToast } from "./ToastProvider";

export default function CategoryMenu({ categorySlug }) {
  const params = useParams();
  const activeSlug = categorySlug || params.category;
  const category = useMemo(() => findCategory(activeSlug), [activeSlug]);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slowNotice, setSlowNotice] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [dietFilter, setDietFilter] = useState("all"); // all | veg | non-veg

  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemQuantity, setItemQuantity] = useState(1);
  const [addOns, setAddOns] = useState([]);
  const [customNotes, setCustomNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const { toast } = useToast();
  const token = localStorage.getItem("token");
  const tableNumber = localStorage.getItem("tableNumber");

  useEffect(() => {
    if (!category) return;

    let cancelled = false;
    setLoading(true);
    setFetchError("");
    setSlowNotice(false);

    const slowTimer = setTimeout(() => {
      if (!cancelled) setSlowNotice(true);
    }, 3000);

    axios
      .get(`${API_BASE_URL}/api/foods/${category.apiCategory}`)
      .then((res) => {
        if (!cancelled) {
          setItems(Array.isArray(res.data) ? res.data : []);
        }
      })
      .catch((err) => {
        console.error(`Error fetching ${category.apiCategory}:`, err);
        if (!cancelled) {
          setFetchError("Could not load menu items. Please try again.");
        }
      })
      .finally(() => {
        clearTimeout(slowTimer);
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      clearTimeout(slowTimer);
    };
  }, [category]);

  const openOrderModal = (item) => {
    if (item.quantity <= 0) return;
    setSelectedItem(item);
    setItemQuantity(1);
    setAddOns((category?.addOns || []).map((a) => ({ ...a, quantity: 0 })));
    setCustomNotes("");
    setIsModalOpen(true);
  };

  const handleAddonChange = (index, delta) => {
    setAddOns((prev) =>
      prev.map((addon, i) =>
        i === index ? { ...addon, quantity: Math.max(0, addon.quantity + delta) } : addon
      )
    );
  };

  const calculateTotal = () => {
    if (!selectedItem) return 0;
    const addOnsTotal = addOns.reduce((sum, a) => sum + a.price * a.quantity, 0);
    return (selectedItem.price + addOnsTotal) * itemQuantity;
  };

  const handlePlaceOrder = async () => {
    if (!selectedItem) return;
    if (!token || !tableNumber) {
      toast({
        title: "Sign in required",
        description: "Please sign in with your table number to place an order.",
        variant: "error",
      });
      navigate("/");
      return;
    }

    setSubmitting(true);
    try {
      const selectedAddOns = addOns.filter((a) => a.quantity > 0);
      const displayName =
        itemQuantity > 1 ? `${selectedItem.name} × ${itemQuantity}` : selectedItem.name;

      await axios.post(
        `${API_BASE_URL}/api/orders/place-order`,
        {
          foodId: selectedItem._id,
          foodName: displayName,
          basePrice: selectedItem.price * itemQuantity,
          addOns: selectedAddOns,
          specialInstructions: customNotes.trim(),
          totalPrice: calculateTotal(),
          tableNumber,
          quantity: itemQuantity,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setItems((prev) =>
        prev.map((it) =>
          it._id === selectedItem._id
            ? { ...it, quantity: Math.max(0, it.quantity - itemQuantity) }
            : it
        )
      );

      window.dispatchEvent(new Event("orders-updated"));
      setIsModalOpen(false);
      toast({
        title: "Added to Table Orders",
        description: `${displayName} (₹${calculateTotal()}) sent to Table ${tableNumber}.`,
        variant: "success",
      });
    } catch (error) {
      console.error("Error placing order:", error);
      toast({
        title: "Order failed",
        description: error?.response?.data?.message || "Could not place order. Please try again.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        !searchQuery.trim() ||
        item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDiet =
        dietFilter === "all" || (item.type || "").toLowerCase() === dietFilter;
      return matchesSearch && matchesDiet;
    });
  }, [items, searchQuery, dietFilter]);

  if (!category) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-[#122348]">Category not found</h1>
        <p className="mt-2 text-slate-500">We couldn't find that menu section.</p>
        <Button className="mt-6 bg-[#ff3131] text-white" onClick={() => navigate("/Home")}>
          Back to Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-slate-50 md:flex-row">
      {/* Left Hero Panel */}
      <div className="relative h-56 shrink-0 overflow-hidden md:sticky md:top-16 md:h-[calc(100vh-4rem)] md:w-[42%] lg:w-[46%]">
        <img
          src={category.image}
          alt={category.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-black/20" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff3131] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            {category.badge}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {category.title}
          </h1>
          <p className="mt-1.5 max-w-md text-sm text-slate-200 sm:text-base">
            {category.subtitle}
          </p>
        </div>
      </div>

      {/* Right Scrollable Menu List */}
      <div className="flex flex-1 flex-col">
        {/* Sticky Header & Filters */}
        <div className="sticky top-16 z-20 border-b border-slate-200 bg-slate-50/95 px-4 py-4 backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-slate-300 bg-white text-[#122348] hover:bg-slate-100"
              onClick={() => navigate(category.backPath)}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            <Button
              size="sm"
              className="gap-2 bg-[#122348] text-white hover:bg-[#1a3266]"
              onClick={() => navigate("/Home/Cart")}
            >
              <ShoppingBag className="h-4 w-4" />
              View Table Orders
            </Button>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${category.name.toLowerCase()}...`}
                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#ff3131] focus:ring-2 focus:ring-[#ff3131]/20"
              />
            </div>

            {category.section === "main" && (
              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold">
                {[
                  { id: "all", label: "All" },
                  { id: "veg", label: "Veg" },
                  { id: "non-veg", label: "Non-Veg" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDietFilter(opt.id)}
                    className={`rounded-lg px-3 py-1.5 transition-colors ${
                      dietFilter === opt.id
                        ? "bg-[#122348] text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Item Cards */}
        <div className="flex-1 p-4 sm:p-6">
          {loading ? (
            <div className="space-y-4">
              {slowNotice && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800">
                  Waking up the kitchen server... this can take a few seconds on the first load.
                </div>
              )}
              {Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2.5">
                      <div className="h-5 w-48 animate-pulse rounded-md bg-slate-200" />
                      <div className="h-4 w-full max-w-md animate-pulse rounded-md bg-slate-200" />
                      <div className="flex gap-2 pt-1">
                        <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200" />
                        <div className="h-5 w-20 animate-pulse rounded-full bg-slate-200" />
                      </div>
                    </div>
                    <div className="h-7 w-16 animate-pulse rounded-md bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          ) : fetchError ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
              <p className="font-semibold text-red-800">{fetchError}</p>
              <Button
                className="mt-4 bg-[#ff3131] text-white hover:bg-[#e62c2c]"
                onClick={() => window.location.reload()}
              >
                Retry
              </Button>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-[#122348]">No matching dishes found</p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your search or switching the filter.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredItems.map((item) => {
                const isVeg = (item.type || "").toLowerCase() === "veg";
                const outOfStock = item.quantity <= 0;

                return (
                  <button
                    key={item._id}
                    type="button"
                    disabled={outOfStock}
                    onClick={() => openOrderModal(item)}
                    className={`group w-full rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition-all duration-200 ${
                      outOfStock
                        ? "cursor-not-allowed opacity-55"
                        : "hover:-translate-y-0.5 hover:border-[#ff3131]/40 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                              isVeg ? "border-emerald-600" : "border-red-600"
                            }`}
                            title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isVeg ? "bg-emerald-600" : "bg-red-600"
                              }`}
                            />
                          </span>
                          <h3 className="truncate text-lg font-bold text-[#122348] group-hover:text-[#ff3131] transition-colors">
                            {item.name}
                          </h3>
                        </div>

                        {item.description && (
                          <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">
                            {item.description}
                          </p>
                        )}

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-700">
                            {category.badge}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              isVeg
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-red-50 text-red-700"
                            }`}
                          >
                            {isVeg ? "Veg" : "Non-Veg"}
                          </span>
                          {!outOfStock && item.quantity <= 5 && (
                            <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                              Only {item.quantity} left
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        {outOfStock ? (
                          <span className="inline-block rounded-lg border border-red-300 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                            Sold Out
                          </span>
                        ) : (
                          <>
                            <span className="block text-xl font-extrabold text-[#ff3131]">
                              ₹{item.price}
                            </span>
                            <span className="mt-1 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 group-hover:bg-[#ff3131] group-hover:text-white transition-colors">
                              + Customize
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Customize & Order Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md rounded-2xl bg-white p-0 overflow-hidden">
          {selectedItem && (
            <>
              <DialogHeader className="border-b border-slate-100 bg-slate-50 px-6 py-4 text-left">
                <DialogTitle className="text-xl font-bold text-[#122348]">
                  {selectedItem.name}
                </DialogTitle>
                <p className="text-sm text-slate-500">
                  Base price ₹{selectedItem.price} · {selectedItem.quantity} available
                </p>
              </DialogHeader>

              <ScrollArea className="max-h-[60vh] px-6 py-4">
                <div className="space-y-5">
                  {/* Dish Quantity */}
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
                    <span className="text-sm font-semibold text-[#122348]">Quantity</span>
                    <div className="flex items-center gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Decrease quantity"
                        className="h-8 w-8 rounded-full"
                        onClick={() => setItemQuantity((q) => Math.max(1, q - 1))}
                        disabled={itemQuantity <= 1}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </Button>
                      <span className="w-6 text-center text-sm font-bold text-[#122348]">
                        {itemQuantity}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Increase quantity"
                        className="h-8 w-8 rounded-full"
                        onClick={() =>
                          setItemQuantity((q) => Math.min(selectedItem.quantity, q + 1))
                        }
                        disabled={itemQuantity >= selectedItem.quantity}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Add-ons */}
                  {addOns.length > 0 && (
                    <div>
                      <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Optional Add-ons (per item)
                      </h4>
                      <div className="space-y-2">
                        {addOns.map((addon, idx) => (
                          <div
                            key={addon.name}
                            className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5"
                          >
                            <div>
                              <p className="text-sm font-medium text-[#122348]">{addon.name}</p>
                              <p className="text-xs text-slate-500">+₹{addon.price}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                aria-label={`Decrease ${addon.name}`}
                                className="h-7 w-7 rounded-full"
                                onClick={() => handleAddonChange(idx, -1)}
                                disabled={addon.quantity === 0}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-5 text-center text-sm font-semibold">
                                {addon.quantity}
                              </span>
                              <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                aria-label={`Increase ${addon.name}`}
                                className="h-7 w-7 rounded-full"
                                onClick={() => handleAddonChange(idx, 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Special Instructions */}
                  <div>
                    <label
                      htmlFor="special-notes"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
                    >
                      Special Instructions
                    </label>
                    <Textarea
                      id="special-notes"
                      placeholder="Less spicy, no onions, extra crispy..."
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      className="resize-none rounded-xl border-slate-200"
                      rows={3}
                    />
                  </div>
                </div>
              </ScrollArea>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
                <div>
                  <span className="block text-xs text-slate-500">Total</span>
                  <span className="text-2xl font-extrabold text-[#122348]">
                    ₹{calculateTotal()}
                  </span>
                </div>
                <Button
                  type="button"
                  disabled={submitting}
                  onClick={handlePlaceOrder}
                  className="rounded-xl bg-gradient-to-r from-[#ff3131] to-[#ff5733] px-6 font-semibold text-white shadow-md hover:from-[#e62c2c] hover:to-[#e64e2e]"
                >
                  {submitting ? "Placing Order..." : "Place Order"}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
