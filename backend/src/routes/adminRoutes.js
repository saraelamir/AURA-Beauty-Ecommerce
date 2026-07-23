const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const controller = require("../controllers/adminController");
const orderController = require("../controllers/orderController");

const router = express.Router();
router.use(protect, authorize("admin"));
router.get("/dashboard", controller.getDashboard);
router.get("/users", controller.getUsers);
router.patch("/users/:id/block", controller.toggleBlockUser);
router.patch("/users/:id/delete", controller.softDeleteUser);
router.patch("/users/:id/approve", controller.approveSeller);
router.get("/orders", controller.getOrders);
router.patch("/orders/:id/status", orderController.updateOrderStatus);

module.exports = router;