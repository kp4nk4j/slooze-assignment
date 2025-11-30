"use client";
import OrderList from "@/src/features/order/components/order-list";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";

export default function OrdersPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard 📊</h1>
          <Link href="/">
            <Button variant="outline">Back to Menu</Button>
          </Link>
        </div>

        <OrderList />
      </div>
    </main>
  );
}
