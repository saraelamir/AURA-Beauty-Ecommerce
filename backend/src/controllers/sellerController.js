const Product = require("../models/Product");
const Order = require("../models/Order");
const createError = require("../utils/createError");

const ALLOWED_SELLER_STATUSES = ["pending", "processing", "shipped", "delivered"];

exports.dashboard = async (req, res) => {
  const [products, orders, revenueData] = await Promise.all([
    Product.countDocuments({ seller: req.user._id }),
    Order.countDocuments({ "items.seller": req.user._id }),
    Order.aggregate([
      { $match: { "items.seller": req.user._id } },
      { $unwind: "$items" },
      { $match: { "items.seller": req.user._id } },
      {
        $group: {
          _id: null,
          revenue: {
            $sum: { $multiply: ["$items.price", "$items.quantity"] },
          },
        },
      },
    ]),
  ]);

  const revenue = revenueData[0]?.revenue || 0;

  res.json({ metrics: { products, orders, revenue } });
};

exports.myProducts = async (req, res) => {
  const products = await Product.find({ seller: req.user._id }).populate("category", "name").sort({ createdAt: -1 });
  res.json({ products });
};

exports.myOrders = async (req, res) => {
  const orders = await Order.find({ "items.seller": req.user._id }).populate("user", "name email");
  res.json({ orders });
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return next(createError(404, "Order not found"));

    const ownsItem = order.items.some((i) => String(i.seller) === String(req.user._id));
    if (!ownsItem) return next(createError(403, "This order does not contain any of your products"));

    const { status } = req.body;
    if (!ALLOWED_SELLER_STATUSES.includes(status)) {
      return next(createError(400, "Invalid status"));
    }

    order.status = status;
    await order.save();
    res.json({ order });
  } catch (err) {
    next(err);
  }
};