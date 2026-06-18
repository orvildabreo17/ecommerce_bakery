export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import jwt from "jsonwebtoken";

// ✅ GET ORDER (used when card is clicked)
export async function GET(req, context) {
  try {
    await connectDB();

    const token = req.cookies.get("adminToken")?.value;
    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }

    const { id } = await context.params;

    // 🔥 IMPORTANT: here id = orderNumber
    const order = await Order.findOne({ orderNumber: id });

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Failed to fetch order" },
      { status: 500 },
    );
  }
}

// ================= EXISTING PUT (UNCHANGED LOGIC) =================

export async function PUT(req, context) {
  try {
    await connectDB();

    const token = req.cookies.get("adminToken")?.value;
    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }

    const { id } = await context.params;

    const body = await req.json();

    // 🔥 THIS STILL USES MONGO _id (NO CHANGE)
    const order = await Order.findById(id);

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    let paymentUpdate = {};

    if (order.paymentMethod === "COD") {
      if (body.status === "Completed") {
        paymentUpdate = {
          "payment.status": "paid",
          "payment.paidAt": new Date(),
        };
      } else {
        paymentUpdate = {
          "payment.status": "pending",
        };
      }
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      {
        $set: {
          status: body.status,
          rejectionReason: body.rejectionReason || "",
          isNotified: false,
          ...paymentUpdate,
        },
      },
      { new: true },
    );

    return NextResponse.json(updatedOrder);
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Failed to update order" },
      { status: 500 },
    );
  }
}
