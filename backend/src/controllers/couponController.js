const Coupon = require("../models/Coupon");
const createError = require("../utils/createError");

// لو المستخدم سيلر بيتحط الكوبون باسمه تلقائيًا، الأدمن يفضل يعمل كوبونات عامة (seller: null)
exports.createCoupon = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (req.user.role === "seller") payload.seller = req.user._id;
    const coupon = await Coupon.create(payload);
    res.status(201).json({ coupon });
  } catch (err) {
    next(err);
  }
};

// دي بتستخدم في لوحة الأدمن: كل الكوبونات (عامة وخاصة بالسيلرز)
exports.getCoupons = async (_req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 });
  res.json({ coupons });
};

// دي بتستخدم في لوحة السيلر: كوبوناته هو بس
exports.getMyCoupons = async (req, res) => {
  const coupons = await Coupon.find({ seller: req.user._id }).sort({ createdAt: -1 });
  res.json({ coupons });
};

exports.deleteCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) return next(createError(404, "Coupon not found"));

    if (req.user.role === "seller" && String(coupon.seller) !== String(req.user._id)) {
      return next(createError(403, "You can only delete your own coupons"));
    }

    await coupon.deleteOne();
    res.json({ message: "Coupon deleted" });
  } catch (err) {
    next(err);
  }
};