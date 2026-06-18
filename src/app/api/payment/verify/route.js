import crypto from "crypto";
import Order from "@/models/Order";

export async function POST(req) {
  const body = await req.json();

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    orderId,
  } = body;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  // update order
  await Order.findByIdAndUpdate(orderId, {
    payment: {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      status: "paid",
      paidAt: new Date(),
    },
  });

  return Response.json({ success: true });
}
