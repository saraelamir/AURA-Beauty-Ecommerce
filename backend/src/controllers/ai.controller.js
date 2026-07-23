const aiService = require("../services/ai.service");

exports.getRecommendations = async (req, res, next) => {
  try {
    let { category, skinType, hairType, concerns, language } = req.body;

    if (!category || typeof category !== "string") {
      return res.status(400).json({ error: "Invalid or missing category." });
    }

    category = category.toLowerCase().trim().replace(/\s+/g, " ");
    const categoryMap = { "skin care": "skincare", "hair care": "haircare", "make up": "makeup" };
    category = categoryMap[category] || category.replace(/\s+/g, "");

    if (!["skincare", "haircare", "makeup"].includes(category)) {
      return res.status(400).json({ error: "Invalid or missing category. Must be skincare, haircare, or makeup." });
    }

    const recommendations = await aiService.processRecommendation({
      category: category.toLowerCase(),
      skinType,
      hairType,
      concerns: concerns || [],
      language: language || "en",
    });

    res.status(200).json(recommendations);
  } catch (error) {
    console.error("AI Controller Error:", error);
    next(error);
  }
};