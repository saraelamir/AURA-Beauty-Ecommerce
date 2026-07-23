const Cart    = require("../models/Cart");
const Order   = require("../models/Order");
const Coupon  = require("../models/Coupon");
const createError = require("../utils/createError");
const { sendEmail } = require("../services/emailService");
const Stripe  = require("stripe");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

/* ── Create Payment Intent (Stripe) ─────────────────── */
exports.createPaymentIntent = async (req, res, next) => {
  try {
    const { amount } = req.body; // amount in dollars
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // convert to cents
      currency: "usd",
      automatic_payment_methods: { enabled: true },
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    next(err);
  }
};

/* ── Create Order ────────────────────────────────────── */
exports.createOrder = async (req, res, next) => {
  const { shippingAddress, paymentMethod = "cod", couponCode, paymentIntentId } = req.body;

  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart || !cart.items.length) return next(createError(400, "Cart is empty"));

  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let discount = 0, coupon = null;

  if (couponCode) {
    coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), active: true });
    if (coupon && coupon.expiresAt > new Date()) {
      discount = (subtotal * coupon.discountPercent) / 100;
    }
  }

  const total = subtotal - discount;

  // Verify Stripe payment if method is stripe
  if (paymentMethod === "stripe") {
    if (!paymentIntentId) return next(createError(400, "Payment intent ID is required"));
    const intent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (intent.status !== "succeeded") return next(createError(400, "Payment not completed"));
  }

  const order = await Order.create({
    user: req.user._id,
    items: cart.items.map((item) => ({
      product: item.product._id,
      seller:  item.product.seller,
      quantity: item.quantity,
      price:   item.price,
    })),
    shippingAddress,
    paymentMethod,
    paymentStatus: paymentMethod === "cod" ? "pending" : "paid",
    coupon:   coupon?._id,
    subtotal,
    discount,
    total,
  });

  cart.items = [];
  await cart.save();

  await sendEmail({
    to:      req.user.email,
    subject: "Order Created",
    text:    `Order ${order._id} has been created successfully.`,
  });

  res.status(201).json({ order });
};

exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate("items.product").sort({ createdAt: -1 });
  res.json({ orders });
};

exports.updateOrderStatus = async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  if (!order) return next(createError(404, "Order not found"));
  order.status = req.body.status || order.status;
  await order.save();
  res.json({ order });
};