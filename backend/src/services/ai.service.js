const { GoogleGenerativeAI } = require("@google/generative-ai");
const Product = require("../models/Product");

// ─── Gemini Setup ───────────────────────────────────────────────
const GEMINI_KEY = process.env.GEMINI_API_KEY;
let genAI = null;
if (GEMINI_KEY) {
  genAI = new GoogleGenerativeAI(GEMINI_KEY);
}

// ─── Input Normalization ────────────────────────────────────────
const normalizeValue = (val) => {
  if (!val || typeof val !== "string") return "";
  return val.toLowerCase().trim().replace(/\s+/g, "");
};

const normalizeArray = (arr) => {
  if (!Array.isArray(arr)) return [];
  return arr.map((v) => normalizeValue(v)).filter(Boolean);
};

// ─── Product Filtering ───────────────────────────────────────────
const findMatchingProducts = async (category, skinType, hairType, concerns) => {
  const query = {
    tags: category,
    isActive: true,
  };

  const orConditions = [];

  if (category === "skincare" && skinType) {
    orConditions.push({ skinTypes: { $in: [skinType] } });
  }

  if (category === "haircare" && hairType) {
    orConditions.push({ hairTypes: { $in: [hairType] } });
  }

  if (concerns.length > 0) {
    orConditions.push({ concerns: { $in: concerns } });
  }

  if (orConditions.length > 0) {
    query.$or = orConditions;
  }

  let products = await Product.find(query).limit(6).lean();

  if (products.length === 0) {
    products = await Product.find({ tags: category, isActive: true }).limit(6).lean();
  }

  return products;
};

// ─── Gemini AI Call ─────────────────────────────────────────────
const callGemini = async (
  products,
  category,
  skinType,
  hairType,
  concerns,
  language
) => {
  if (!genAI) return null;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const userType = skinType || hairType || "normal";
    const userConcerns =
      concerns.length > 0 ? concerns.join(", ") : "general care";

    const productList = products
      .map(
        (p) =>
          `- ${p.name}: ${p.description} (Ingredients: ${
            (p.ingredients || []).join(", ") || "N/A"
          })`
      )
      .join("\n");

    // 🔥 LANGUAGE CONTROL
    const isArabic = language === "ar";
    const langInstruction = isArabic
      ? "The active language is 'ar'. Therefore, you must generate the entire response, routine, and steps in fluent Arabic. You must respond ONLY in Arabic. Do not use any English words."
      : "You must respond ONLY in English. Do not use any Arabic words.";

    const prompt = `
You are a high-end luxury beauty expert.

IMPORTANT:
${langInstruction}
Do not mix languages under any circumstances.

A user is asking for a personalized ${category} routine.

User type: ${userType}
User concerns: ${userConcerns}

These are the ONLY products available (DO NOT invent products):
${productList}

Generate a personalized routine using ONLY the products listed above.

Return ONLY a raw JSON object. No markdown, no code blocks, no extra text.

Required JSON structure:
{
  "routine": {
    "morning": ["Step 1: ...", "Step 2: ..."],
    "night": ["Step 1: ...", "Step 2: ..."]
  },
  "tips": ["tip 1", "tip 2", "tip 3"],
  "explanation": "A detailed explanation for the user"
}
`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    const cleanJson = responseText
      .replace(/```json\s*/gi, "")
      .replace(/```\s*/gi, "")
      .trim();

    const parsed = JSON.parse(cleanJson);

    return {
      routine: parsed.routine || null,
      tips: parsed.tips || null,
      explanation: parsed.explanation || null,
    };
  } catch (err) {
    console.error("Gemini API call failed:", err.message);
    return null;
  }
};

// ─── Fallback Routines ───────────────────────────────────────────
const getFallbackRoutine = (category, language) => {
  const isArabic = language === "ar";
  const routines = {
    skincare: {
      morning: isArabic ? [
        "الخطوة 1: نظفي بشرتك بغسول لطيف للوجه",
        "الخطوة 2: ضعي سيروم علاجي مخصص",
        "الخطوة 3: رطبي بشرتك بكريم خفيف الوزن",
        "الخطوة 4: ضعي واقي شمس بمعامل حماية 30+"
      ] : [
        "Step 1: Cleanse with a gentle face wash",
        "Step 2: Apply a treatment serum",
        "Step 3: Moisturize with a lightweight cream",
        "Step 4: Apply SPF 30+ sunscreen",
      ],
      night: isArabic ? [
        "الخطوة 1: نظفي بشرتك تنظيفاً مزدوجاً لإزالة المكياج وواقي الشمس",
        "الخطوة 2: ضعي علاجاً مستهدفاً لاهتمامات بشرتك",
        "الخطوة 3: ضعي مرطبًا ليليًا مغذيًا"
      ] : [
        "Step 1: Double cleanse to remove makeup and SPF",
        "Step 2: Apply targeted treatment",
        "Step 3: Apply night moisturizer",
      ],
    },
    haircare: {
      morning: isArabic ? [
        "الخطوة 1: مشطي شعرك بلطف لفك التشابك",
        "الخطوة 2: ضعي بلسم مغذٍ يترك على الشعر"
      ] : [
        "Step 1: Brush hair gently",
        "Step 2: Apply leave-in conditioner",
      ],
      night: isArabic ? [
        "الخطوة 1: دلكي فروة رأسك بلطف لتنشيط الدورة الدموية",
        "الخطوة 2: استخدمي شامبو مرطب عند الحاجة"
      ] : [
        "Step 1: Massage scalp",
        "Step 2: Use hydrating shampoo if needed",
      ],
    },
    makeup: {
      morning: isArabic ? [
        "الخطوة 1: ضعي البرايمر لتهيئة البشرة",
        "الخطوة 2: ضعي كريم الأساس بالتساوي"
      ] : [
        "Step 1: Apply primer",
        "Step 2: Apply foundation",
      ],
      night: isArabic ? [
        "الخطوة 1: أزيلي المكياج بلطف باستخدام مزيل مكياج مناسب",
        "الخطوة 2: نظفي وجهك بغسولك المعتاد"
      ] : [
        "Step 1: Remove makeup",
        "Step 2: Cleanse face",
      ],
    },
  };

  return routines[category] || routines.skincare;
};

const getFallbackTips = (category, language) => {
  const isArabic = language === "ar";
  const tips = {
    skincare: isArabic ? [
      "حافظي على الاستمرار والانتظام في روتينك اليومي",
      "اشربي كمية كافية من الماء يومياً لترطيب داخلي",
      "استخدمي واقي الشمس كل صباح لحماية بشرتك"
    ] : [
      "Stay consistent with your routine",
      "Drink enough water daily",
      "Use sunscreen every morning",
    ],
    haircare: isArabic ? [
      "تجنبي غسل الشعر بالماء الساخن جداً",
      "قصي أطراف الشعر بانتظام لمنع التقصف",
      "استخدمي غطاء وسادة من الحرير لحماية شعرك أثناء النوم"
    ] : [
      "Avoid hot water on hair",
      "Trim regularly",
      "Use silk pillowcase",
    ],
    makeup: isArabic ? [
      "نظفي فرش وأدوات المكياج بانتظام لتجنب البكتيريا",
      "احرصي على إزالة المكياج بالكامل قبل النوم",
      "رطبي بشرتك جيداً دائماً قبل وضع المكياج"
    ] : [
      "Clean brushes regularly",
      "Remove makeup before sleep",
      "Hydrate skin before makeup",
    ],
  };

  return tips[category] || tips.skincare;
};

// ─── MAIN EXPORT ────────────────────────────────────────────────
exports.processRecommendation = async ({
  category,
  skinType,
  hairType,
  concerns,
  language, // 🔥 ADDED
}) => {
  category = normalizeValue(category);
  skinType = normalizeValue(skinType);
  hairType = normalizeValue(hairType);
  concerns = normalizeArray(concerns);

  const products = await findMatchingProducts(
    category,
    skinType,
    hairType,
    concerns
  );

  const isAr = language === "ar";

  if (products.length === 0) {
    return {
      products: [],
      routine: getFallbackRoutine(category, language),
      tips: getFallbackTips(category, language),
      explanation: isAr 
        ? "لم يتم العثور على منتجات متوافقة مع ملفك الشخصي." 
        : "No products found for your profile.",
    };
  }

  const aiResult = await callGemini(
    products,
    category,
    skinType,
    hairType,
    concerns,
    language // 🔥 PASS LANGUAGE HERE
  );

  if (aiResult && aiResult.routine) {
    return {
      products,
      routine: aiResult.routine,
      tips: aiResult.tips || getFallbackTips(category, language),
      explanation:
        aiResult.explanation || (isAr ? "تم إنشاء روتين مخصص لك." : "Personalized routine generated for you."),
    };
  }

  return {
    products,
    routine: getFallbackRoutine(category, language),
    tips: getFallbackTips(category, language),
    explanation: isAr 
      ? "بناءً على ملفك الشخصي، قمنا بإعداد هذا الروتين لك." 
      : "Based on your profile we prepared a routine for you.",
  };
};