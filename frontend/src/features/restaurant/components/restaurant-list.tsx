"use client";

import { useEffect, useState } from "react";
import api from "@/src/lib/api";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
}

interface Restaurant {
  id: string;
  name: string;
  address: string;
  menuItems: MenuItem[];
}

// Track items in the cart: { "itemId": quantity }
interface Cart {
  [menuItemId: string]: number;
}

export default function RestaurantList() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<Cart>({});
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await api.get("/restaurant");
      setRestaurants(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load restaurants");
    } finally {
      setLoading(false);
    }
  };

  // Helper to update cart quantity
  const updateQuantity = (itemId: string, change: number) => {
    setCart((prev) => {
      const currentQty = prev[itemId] || 0;
      const newQty = Math.max(0, currentQty + change); // Prevent negative

      const newCart = { ...prev };
      if (newQty === 0) {
        delete newCart[itemId]; // Remove if 0
      } else {
        newCart[itemId] = newQty;
      }
      return newCart;
    });
  };

  // Submit the order
  const handlePlaceOrder = async () => {
    setPlacingOrder(true);
    try {
      // Convert our Cart object {id: qty} into the Array [{menuItemId, quantity}] the backend expects
      const items = Object.entries(cart).map(([menuItemId, quantity]) => ({
        menuItemId,
        quantity,
      }));

      await api.post("/order", { items });

      toast.success("Order placed successfully! 🍔");
      setCart({}); // Clear cart
      // Ideally redirect to an "Orders" page here
    } catch (error: any) {
      console.error(error);
      toast.error("Failed to place order");
    } finally {
      setPlacingOrder(false);
    }
  };

  // Calculate total items for the floating button
  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  if (loading)
    return <div className="p-10 text-center">Loading tasty food...</div>;

  return (
    <div className="relative pb-24">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant) => (
          <Card key={restaurant.id} className="w-full flex flex-col">
            <CardHeader className="bg-slate-50 border-b">
              <CardTitle className="flex justify-between items-start">
                <span>{restaurant.name}</span>
              </CardTitle>
              <CardDescription>{restaurant.address}</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 flex-1">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
                Menu
              </h4>
              <div className="space-y-4">
                {restaurant.menuItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-start space-x-4"
                  >
                    <div className="flex-1 space-y-1">
                      <div className="font-medium leading-none">
                        {item.name}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                      <div className="font-bold text-sm text-green-600">
                        ${item.price}
                      </div>
                    </div>

                    {/* Add/Remove Buttons */}
                    <div className="flex items-center space-x-2 bg-slate-100 rounded-md p-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => updateQuantity(item.id, -1)}
                        disabled={!cart[item.id]}
                      >
                        -
                      </Button>
                      <span className="w-4 text-center text-sm font-medium">
                        {cart[item.id] || 0}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                ))}
                {restaurant.menuItems.length === 0 && (
                  <div className="text-sm text-gray-500 italic">
                    No items available
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Floating "Place Order" Button */}
      {totalItems > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-4">
          <Button
            size="lg"
            className="shadow-xl rounded-full px-8 bg-black hover:bg-slate-800 text-white"
            onClick={handlePlaceOrder}
            disabled={placingOrder}
          >
            {placingOrder
              ? "Placing Order..."
              : `Place Order (${totalItems} items)`}
          </Button>
        </div>
      )}
    </div>
  );
}
