"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function AdminOrderDetail() {
  const pathname = usePathname();
  const router = useRouter();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const [rejectData, setRejectData] = useState({
    orderId: null,
    reason: "Out of stock",
  });

  const orderNumber = pathname?.split("/").pop();

  useEffect(() => {
    async function fetchOrder() {
      try {
        const res = await fetch(`/api/admin/orders/${orderNumber}`);
        const data = await res.json();

        if (!res.ok) {
          console.error(data);
          return;
        }

        setOrder(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    if (orderNumber) fetchOrder();
  }, [orderNumber]);

  // ✅ FIXED: update current order instead of orders[]
  async function updateStatus(id, status, reason = "") {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status,
        rejectionReason: reason,
      }),
    });

    setOrder((prev) => ({
      ...prev,
      status,
      rejectionReason: reason,
    }));
  }

  if (loading)
    return (
      <div className="p-10 text-center text-gray-500">Loading order...</div>
    );

  if (!order)
    return <div className="p-10 text-center text-red-500">Order not found</div>;

  const isCOD = order.paymentMethod?.toLowerCase() === "cod";

  const getStatusStyle = (status) => {
    switch (status) {
      case "Rejected":
        return "bg-red-100 text-red-600";
      case "Processing":
        return "bg-yellow-100 text-yellow-700";
      case "Ready to Pickup":
        return "bg-blue-100 text-blue-600";
      case "Completed":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
        >
          <ArrowLeft size={16} />
          Back to Orders
        </button>
      </div>

      {/* Order Header */}
      <div className="bg-white shadow rounded-xl p-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-accent">
            Order #{order.orderNumber}
          </h1>
        </div>

        {/* ACTIONS */}
        {order.status !== "Rejected" && order.status !== "Completed" && (
          <div className="flex space-x-4 w-50 h-8">
            <select
              value={order.status}
              onChange={(e) => updateStatus(order._id, e.target.value)}
              className="w-full border text-xs rounded bg-white shadow"
            >
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Ready to Pickup">Ready to Pickup</option>
              <option value="Completed">Completed</option>
            </select>

            <button
              onClick={() =>
                setRejectData({
                  orderId: order._id,
                  reason: "Out of stock",
                })
              }
              className="w-full bg-red-500 hover:bg-red-600 text-white text-sm rounded"
            >
              Reject
            </button>
          </div>
        )}

        {/* STATUS */}
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
            order.status,
          )}`}
        >
          {order.status}
        </span>
      </div>

      {/* Customer Details */}
      <div className="bg-white shadow rounded-xl p-6 space-y-2">
        <h2 className="text-lg font-semibold border-b pb-2">
          Customer Details
        </h2>
        <p>
          <span className="font-medium">Name:</span> {order.customerName}
        </p>
        <p>
          <span className="font-medium">Phone:</span> {order.phone}
        </p>
        <p>
          <span className="font-medium">Email:</span> {order.email}
        </p>
        <p>
          <span className="font-medium">Address: </span>
          {typeof order.address === "string"
            ? order.address
            : order.address?.street
              ? `${order.address.street}, ${order.address.city} - ${order.address.pincode}`
              : "Address not provided"}
        </p>
      </div>

      {/* Order Details */}
      <div className="bg-white shadow rounded-xl p-6 space-y-2">
        <h2 className="text-lg font-semibold border-b pb-2">Order Details</h2>
        <p className="flex items-center gap-2">
          <span className="font-medium">Ordered On:</span>
          <span>{new Date(order.createdAt).toLocaleDateString()}</span>
        </p>
        <p>
          <span className="font-medium">Pickup Date: </span> {order.pickupDate}
        </p>
        <p>
          <span className="font-medium">Time Slot: </span> {order.timeSlot}
        </p>

        {/* Products */}
        <h2 className="mt-4 text-lg font-semibold border-b pb-2 mb-4">
          Order Items
        </h2>

        <div className="space-y-3">
          {order.products?.map((item, i) => (
            <div
              key={i}
              className="flex justify-between items-center border rounded-lg px-4 py-3 hover:bg-gray-50 transition"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  Qty: {item.quantity}
                  {item.size && (
                    <span className="ml-1">• Size: {item.size}</span>
                  )}
                </p>
              </div>
              <p className="font-semibold">₹{item.price}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-6 border-t pt-4 text-lg font-semibold">
          <span>Total</span>
          <span>₹{order.totalAmount}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="bg-white shadow rounded-xl p-6 space-y-2">
        <h2 className="text-lg font-semibold border-b pb-2">Payment Details</h2>

        <p>
          <span className="font-medium">Method:</span> {order.paymentMethod}
        </p>

        <p>
          <span className="font-medium">Status:</span> {order.payment?.status}
        </p>

        {/* ✅ Correct + Safe condition */}
        {!isCOD && order.payment?.razorpay_payment_id && (
          <p>
            <span className="font-medium">Transaction ID:</span>{" "}
            {order.payment.razorpay_payment_id}
          </p>
        )}
      </div>

      {/* ✅ REJECT MODAL */}
      {rejectData.orderId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[90%] max-w-sm shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Reject Order</h2>

            <select
              value={rejectData.reason}
              onChange={(e) =>
                setRejectData((prev) => ({
                  ...prev,
                  reason: e.target.value,
                }))
              }
              className="w-full border px-3 py-2 rounded mb-4"
            >
              <option>Out of stock</option>
              <option>Shop closed</option>
            </select>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  setRejectData({ orderId: null, reason: "Out of stock" })
                }
                className="flex-1 border py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  updateStatus(
                    rejectData.orderId,
                    "Rejected",
                    rejectData.reason,
                  );
                  setRejectData({ orderId: null, reason: "Out of stock" });
                }}
                className="flex-1 bg-red-500 text-white py-2 rounded"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
