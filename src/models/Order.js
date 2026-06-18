import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    customerName: String,
    email: String,
    phone: String,

    address: {
      street: String,
      city: String,
      pincode: String,
    },

    orderType: {
      type: String,
      enum: ["normal", "custom"],
      default: "normal",
    },

    pickupDate: String,
    timeSlot: String,

    paymentMethod: {
      type: String,
      enum: ["COP", "Online"],
      required: true,
    },

    payment: {
      razorpay_order_id: String,
      razorpay_payment_id: String,
      razorpay_signature: String,
      status: {
        type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending",
      },
      paidAt: Date,
    },

    products: [
      {
        name: String,
        price: Number,
        quantity: Number,
        image: String,
        size: String,
      },
    ],

    customCake: {
      size: String,
      flavor: String,
      shape: String,
      message: String,
      description: String,
      image: String,
      estimatedPrice: Number,
      finalPrice: Number,
    },

    totalAmount: Number,

    status: {
      type: String,
      default: "Pending",
    },

    rejectionReason: String,

    isNotified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

orderSchema.pre("save", function (next) {
  if (this.paymentMethod === "COP") {
    if (this.status === "Completed") {
      this.payment = {
        ...this.payment,
        status: "paid",
        paidAt: new Date(),
      };
    } else {
      this.payment = {
        ...this.payment,
        status: "pending",
      };
    }
  }
});

orderSchema.pre("findOneAndUpdate", async function (next) {
  let update = this.getUpdate();

  const newStatus = update.status || update.$set?.status;

  if (!newStatus) return next();

  const doc = await this.model.findOne(this.getQuery());
  if (!doc) return next();

  if (doc.paymentMethod === "COP") {
    const paymentUpdate =
      newStatus === "Completed"
        ? {
            status: "paid",
            paidAt: new Date(),
          }
        : {
            status: "pending",
          };

    if (!update.$set) update.$set = {};

    update.$set.payment = {
      ...doc.payment,
      ...paymentUpdate,
    };

    this.setUpdate(update);
  }
});

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
