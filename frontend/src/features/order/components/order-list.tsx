"use client";

import { useEffect, useState } from "react";
import api from "@/src/lib/api";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/src/components/ui/dialog";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Pencil } from "lucide-react";

interface OrderItem {
  id: string;
  quantity: number;
  price: string;
  menuItem: {
    name: string;
  };
}

interface User {
  name: string;
  email: string;
  country: string;
}

interface Order {
  id: string;
  status: string;
  totalPrice: string;
  createdAt: string;
  paymentMethod: string;
  paidBy: string | null;
  orderItems: OrderItem[];
  user: User;
}

export default function OrderList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [newPaymentMethod, setNewPaymentMethod] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get("/order");
      setOrders(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async (orderId: string) => {
    try {
      await api.patch(`/order/${orderId}/pay`);
      toast.success("Order marked as Paid!");
      fetchOrders();
    } catch (error: any) {
      toast.error("You don't have permission to pay.");
    }
  };

  const handleCancel = async (orderId: string) => {
    try {
      await api.patch(`/order/${orderId}/cancel`);
      toast.success("Order Cancelled");
      fetchOrders();
    } catch (error: any) {
      toast.error("You don't have permission to cancel.");
    }
  };

  const handleUpdatePayment = async () => {
    if (!selectedOrder) return;
    try {
      await api.patch(`/order/${selectedOrder}/payment-method`, {
        method: newPaymentMethod,
      });
      toast.success("Payment method updated");
      setIsDialogOpen(false);
      fetchOrders();
    } catch (error: any) {
      toast.error("Failed. Only Admins can do this.");
    }
  };

  const openEditDialog = (order: Order) => {
    setSelectedOrder(order.id);
    setNewPaymentMethod(order.paymentMethod);
    setIsDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500 hover:bg-green-600";
      case "cancelled":
        return "bg-red-500 hover:bg-red-600";
      default:
        return "bg-yellow-500 hover:bg-yellow-600 text-black";
    }
  };

  if (loading) return <div className="p-8">Loading orders...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Order History</h2>
      {orders.length === 0 && (
        <p className="text-muted-foreground">No orders found.</p>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {orders.map((order) => (
          <Card key={order.id} className="flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <Badge className={`${getStatusColor(order.status)} text-white`}>
                  {order.status.toUpperCase()}
                </Badge>
                <span className="text-sm font-bold">${order.totalPrice}</span>
              </div>
              <CardTitle className="text-base mt-2">
                Order #{order.id.slice(0, 8)}
              </CardTitle>
              <CardDescription>
                by {order.user.name} ({order.user.country})
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 text-sm space-y-2">
              <div className="font-semibold text-muted-foreground">Items:</div>
              <ul className="list-disc pl-4 space-y-1">
                {order.orderItems.map((item) => (
                  <li key={item.id}>
                    {item.quantity}x {item.menuItem.name}
                  </li>
                ))}
              </ul>
              <div className="pt-2 text-xs text-muted-foreground flex items-center justify-between bg-slate-50 p-2 rounded">
                <span>
                  Payment: <strong>{order.paymentMethod}</strong>
                </span>
                {/* Edit Button - Admin Only */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => openEditDialog(order)}
                >
                  <Pencil className="h-3 w-3" />
                </Button>
              </div>
              {order.paidBy && (
                <div className="text-xs text-green-600 px-2">
                  Paid by Admin/Manager
                </div>
              )}
            </CardContent>

            {order.status === "pending" && (
              <CardFooter className="flex gap-2 pt-4 border-t">
                <Button
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  size="sm"
                  onClick={() => handlePay(order.id)}
                >
                  Pay
                </Button>
                <Button
                  className="flex-1"
                  variant="destructive"
                  size="sm"
                  onClick={() => handleCancel(order.id)}
                >
                  Cancel
                </Button>
              </CardFooter>
            )}
          </Card>
        ))}
      </div>

      {/* Edit Payment Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Payment Method</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="payment">New Payment Method</Label>
            <Input
              id="payment"
              value={newPaymentMethod}
              onChange={(e) => setNewPaymentMethod(e.target.value)}
              placeholder="e.g. UPI, CREDIT_CARD"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdatePayment}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
