"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ShoppingCart, ArrowLeft, Clock, X, Info, CheckCircle, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";
import { format } from "date-fns";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Separator } from "./ui/separator";
import { API_BASE_URL } from "../data/categories";
import { useToast } from "./ToastProvider";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const { toast } = useToast();

  const selectedTable = localStorage.getItem("tableNumber");
  const token = localStorage.getItem("token");

  const fetchUserOrders = useCallback(async () => {
    if (!selectedTable) {
      setCartItems([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/api/orders/my-orders`, {
        params: { tableNumber: selectedTable },
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });

      const list = Array.isArray(res.data) ? res.data : [];
      const filteredOrders = list.filter(
        (order) => String(order.tableNumber) === String(selectedTable)
      );

      setCartItems(filteredOrders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast({
        title: "Could not load orders",
        description: "Please try refreshing in a moment.",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  }, [selectedTable, token, toast]);

  useEffect(() => {
    fetchUserOrders();
  }, [fetchUserOrders]);

  const handleCancelOrder = async (orderId) => {
    setCancellingId(orderId);
    try {
      await axios.delete(`${API_BASE_URL}/api/orders/cancel-order/${orderId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });

      setCartItems((prev) => prev.filter((item) => item._id !== orderId));
      window.dispatchEvent(new Event("orders-updated"));
      toast({
        title: "Order cancelled",
        description: "The item was removed from your table orders.",
        variant: "success",
      });
    } catch (error) {
      console.error("Error cancelling order:", error);
      toast({
        title: "Cancellation failed",
        description: "Could not cancel order. Please try again.",
        variant: "error",
      });
    } finally {
      setCancellingId(null);
    }
  };

  const grandTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + (Number(item.totalPrice) || 0), 0),
    [cartItems]
  );

  const formatOrderDate = (date) => {
    try {
      return format(new Date(date), "PPP 'at' p");
    } catch {
      return "";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            to="/Home"
            className="flex items-center gap-2 font-semibold text-[#122348] transition-colors hover:text-[#ff3131]"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Menu
          </Link>
          <div className="flex items-center gap-2 font-semibold text-[#122348]">
            <ShoppingCart className="h-5 w-5 text-[#ff3131]" />
            <span>Your Orders</span>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-[#122348]">Your Orders</h1>
            <p className="mt-1 text-sm text-slate-500">
              {selectedTable ? (
                <>
                  Showing active orders for{" "}
                  <span className="font-semibold text-[#122348]">Table {selectedTable}</span>
                </>
              ) : (
                "No table selected — please sign in first."
              )}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={fetchUserOrders}
            disabled={loading}
            className="gap-2 bg-white"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {/* Summary Bar */}
        {!loading && cartItems.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#122348] to-[#1a3266] p-5 text-white shadow-md">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Table {selectedTable} Summary
              </p>
              <p className="mt-0.5 text-lg font-bold">
                {cartItems.length} {cartItems.length === 1 ? "order" : "orders"} placed
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-300">Grand Total</p>
              <p className="text-2xl font-extrabold text-[#ff5733]">₹{grandTotal}</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-b-2 border-[#ff3131]" />
          </div>
        ) : cartItems.length === 0 ? (
          <Card className="border-0 text-center shadow-md">
            <CardHeader>
              <Info className="mx-auto h-14 w-14 text-[#122348]/30" />
              <h3 className="mt-4 text-xl font-semibold text-[#122348]">No orders yet</h3>
            </CardHeader>
            <CardContent>
              <p className="text-slate-500">
                Items you order for your table will appear here.
              </p>
            </CardContent>
            <CardFooter className="flex justify-center pb-6">
              <Link to={selectedTable ? "/Home" : "/"}>
                <Button className="bg-[#ff3131] text-white hover:bg-[#e62c2c]">
                  {selectedTable ? "Browse Menu" : "Sign In to Table"}
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ) : (
          <div className="grid gap-4">
            {cartItems.map((order) => (
              <Card key={order._id} className="overflow-hidden border border-slate-200/80 shadow-sm">
                <CardHeader className="bg-slate-900 p-4 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 shrink-0 text-emerald-400" />
                      <div>
                        <h3 className="text-lg font-semibold">
                          {order.foodName || `Order #${order._id.slice(-6)}`}
                        </h3>
                        {order.createdAt && (
                          <div className="mt-0.5 flex items-center text-xs text-slate-300">
                            <Clock className="mr-1 h-3 w-3" />
                            {formatOrderDate(order.createdAt)}
                          </div>
                        )}
                      </div>
                    </div>
                    <span className="rounded-full bg-white/10 px-3.5 py-1 text-lg font-bold">
                      ₹{order.totalPrice}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="p-4 sm:p-5">
                  <div className="grid gap-3 text-sm sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Base Price:</span>
                        <span className="font-medium text-[#122348]">₹{order.basePrice}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Table Number:</span>
                        <span className="font-medium text-[#122348]">{order.tableNumber}</span>
                      </div>
                    </div>

                    {order.addOns && order.addOns.length > 0 && (
                      <div>
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Add-ons
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {order.addOns.map((addon, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {addon.name} × {addon.quantity} (+₹{addon.price * addon.quantity})
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {order.specialInstructions && (
                    <>
                      <Separator className="my-3" />
                      <p className="text-xs text-slate-600">
                        <span className="font-semibold text-[#122348]">Note:</span>{" "}
                        {order.specialInstructions}
                      </p>
                    </>
                  )}
                </CardContent>

                <CardFooter className="flex justify-end border-t border-slate-100 bg-slate-50 px-4 py-3">
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    disabled={cancellingId === order._id}
                    onClick={() => handleCancelOrder(order._id)}
                    className="gap-1.5"
                  >
                    <X className="h-4 w-4" />
                    {cancellingId === order._id ? "Cancelling..." : "Cancel Order"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default CartPage;
