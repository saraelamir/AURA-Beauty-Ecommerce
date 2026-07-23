const express = require("express");
const router = express.Router();
const aiController = require("../controllers/ai.controller");

// POST /api/ai/recommend
router.post("/recommend", aiController.getRecommendations);

module.exports = router;
