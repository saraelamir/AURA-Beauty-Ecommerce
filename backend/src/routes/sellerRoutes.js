const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const controller = require("../controllers/sellerController");
const couponController = require("../controllers/couponController");

const router = express.Router();
router.use(protect, authorize("seller", "admin"));
router.get("/dashboard", controller.dashboard);
router.get("/products", controller.myProducts);
router.get("/orders", controller.myOrders);
router.patch("/orders/:id/status", controller.updateOrderStatus);

router.get("/coupons", couponController.getMyCoupons);
router.post("/coupons", couponController.createCoupon);
router.delete("/coupons/:id", couponController.deleteCoupon);

module.exports = router;