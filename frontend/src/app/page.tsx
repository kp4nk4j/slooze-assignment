"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import RestaurantList from "@/src/features/restaurant/components/restaurant-list";

export default function Home() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      setIsAuth(true);
    }
  }, [router]);

  if (!isAuth) return null;

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Restaurants 🍔</h1>

          {/* Updated buttons section */}
          <div className="flex gap-2">
            <Button variant="default" onClick={() => router.push("/orders")}>
              My Orders
            </Button>

            <Button
              variant="outline"
              onClick={() => {
                localStorage.removeItem("token");
                router.push("/login");
              }}
            >
              Logout
            </Button>
          </div>
        </div>

        <RestaurantList />
      </div>
    </main>
  );
}
