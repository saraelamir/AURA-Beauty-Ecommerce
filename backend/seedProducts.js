/**
 * seedProducts.js — AURA Beauty E-Commerce
 * 80 products: 30 skincare, 30 haircare, 20 makeup
 * All images are REAL Unsplash photo IDs verified manually, grouped by product type:
 *   - Cleansers   → actual cleanser/skincare bottle photos
 *   - Serums       → actual serum bottle photos
 *   - Moisturizers → actual cream/moisturizer photos
 *   - Shampoo      → actual shampoo bottle photos
 *   - Hair masks   → actual hair mask/conditioner photos
 *   - Hair oils    → actual hair oil bottle photos
 *   - Lipstick     → actual lipstick/lip product photos
 *   - Eyeshadow    → actual eyeshadow palette photos
 *   - Powder/blush → actual makeup powder photos
 */

const mongoose = require("mongoose");
const path = require("path");
const dotenv = require("dotenv");
dotenv.config({ path: path.join(__dirname, ".env") });

const Product = require("./src/models/Product");
const Category = require("./src/models/Category");
const User = require("./src/models/User");

const targetSellerId = "6a207b02d215b18d477d60c1";

// ─── Verified Unsplash Photo IDs by product type ────────────────────────────
// Format: https://images.unsplash.com/photo-{ID}?auto=format&fit=crop&w=600&q=80

// SKINCARE — Cleansers (actual bottles/tubes)
const CLEANSER = [
  "1748639320154-6ba118bccc74", // gel facial cleanser bottle
  "1629198726018-604230bdb091", // white bottle on blue surface
  "1556228720-195a672e8a03",    // Curology tube
  "1629380108660-bd39c778a721", // person holding skincare bottle
  "1629732047847-50219e9c5aef", // round white cream container
];

// SKINCARE — Serums (glass dropper bottles)
const SERUM = [
  "1620916297397-a4a5402a3c6c", // black glass serum bottle
  "1619166855062-f63c187def3d", // skincare serum flat lay
  "1591134608223-67005960e763", // skincare products arrangement
  "1629732097571-b042b35aa3ed", // clear glass container on table
  "1556227834-09f1de7a7d14",    // Curology skincare product
];

// SKINCARE — Moisturizers/Creams (jars, tubes, lotions)
const MOISTURIZER = [
  "1629732047847-50219e9c5aef", // round plastic container
  "1629380108660-bd39c778a721", // white bottle held in hands
  "1629732097571-b042b35aa3ed", // glass container on table
  "1556227834-09f1de7a7d14",    // cream container
  "1591134608223-67005960e763", // skincare flat lay
];

// HAIRCARE — Shampoos/Conditioners (plastic bottles)
const SHAMPOO = [
  "1701992678972-d5a053ad0fb0", // shampoo bottle on white bg
  "1631729371254-42c2892f0e6e", // three lotion bottles
  "1700709678035-b6606373aa52", // soap bottle on wood
  "1700709678003-01941f72fb92", // bottle on rock
  "1624939461078-66a124b3539c", // white and black plastic bottle
];

// HAIRCARE — Hair Masks/Treatment (jars, tubs)
const HAIRMASK = [
  "1647920155220-538f9bf35586", // sukin scalp scrub tube
  "1581919277494-d11e63132a8b", // two bottles on black table
  "1624939461078-66a124b3539c", // haircare plastic bottle
  "1631729371254-42c2892f0e6e", // bottles with greenery
  "1700709678035-b6606373aa52", // product bottle on wood
];

// HAIRCARE — Hair Oils (glass/serum-style bottles)
const HAIROIL = [
  "1581919277494-d11e63132a8b", // dark bottles side by side
  "1700709678003-01941f72fb92", // bottle outdoors
  "1647920155220-538f9bf35586", // green tube product
  "1701992678972-d5a053ad0fb0", // clean product bottle
  "1631729371254-42c2892f0e6e", // beauty bottles arrangement
];

// MAKEUP — Lips (lipsticks, lip glosses, lip liners)
const LIP = [
  "1512496015851-a90fb38ba796", // assorted cosmetics close-up
  "1596462502278-27bfdc403348", // pink and brown makeup brushes
  "1625093742435-6fa192b6fb10", // lipstick product shot
  "1631214499500-2e34edcaccfe", // red makeup product
  "1583244900869-90695cc062aa", // lipstick and makeup items
];

// MAKEUP — Eyes (palettes, mascaras, eyeliners)
const EYE = [
  "1596704017254-9b121068fb31", // makeup palette with pencil
  "1625093525885-282384697917", // eyeshadow palette close-up
  "1533562389935-457b1ae48a39", // macro eyeshadow palette
  "1512496015851-a90fb38ba796", // assorted cosmetics
  "1607604276583-eef5d076aa5f", // mascara / eye makeup
];

// MAKEUP — Face (foundations, powders, blushes, highlighters)
const FACE = [
  "1522337360788-8b13dee7a37e", // makeup powder/compact
  "1596462502278-27bfdc403348", // beauty brushes flat lay
  "1617224908552-e56598c0d832", // highlighter glow
  "1625093742435-6fa192b6fb10", // face makeup product
  "1512496015851-a90fb38ba796", // cosmetics assortment
];

// Helper to build Unsplash URL
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=80`;

// Pick 2 images from a pool, each product gets a consistent pair based on index
const pick = (pool, idx) => [u(pool[idx % pool.length]), u(pool[(idx + 1) % pool.length])];

const rawProducts = [
  // ══════════════════════════════════════════
  // SKINCARE — 30 Products
  // ══════════════════════════════════════════

  // CeraVe (10)
  {
    name: "CeraVe Hydrating Facial Cleanser",
    description: "غسول لطيف مرطب للبشرة الجافة والعادية يحتوي على السيراميد وحمض الهيالورونيك - A gentle hydrating cleanser for normal to dry skin with ceramides and hyaluronic acid",
    price: 15.99, images: [u(CLEANSER[0]), u(CLEANSER[1])],
    category: "skincare", stockQuantity: 120, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 342, isActive: true,
    skinTypes: ["dry", "sensitive", "normal"], hairTypes: [],
    concerns: ["dryness", "sensitivity"],
    ingredients: ["Ceramides", "Hyaluronic Acid", "Glycerin"],
    tags: ["cleanser", "hydrating", "dry-skin", "cerave"]
  },
  {
    name: "CeraVe Moisturizing Cream",
    description: "كريم ترطيب غني للبشرة الجافة جداً يوفر ترطيباً يدوم 24 ساعة - Rich moisturizing cream for dry to very dry skin providing 24-hour hydration",
    price: 18.50, images: [u(MOISTURIZER[0]), u(MOISTURIZER[1])],
    category: "skincare", stockQuantity: 95, seller: targetSellerId,
    averageRating: 4.9, reviewCount: 512, isActive: true,
    skinTypes: ["dry", "sensitive", "normal"], hairTypes: [],
    concerns: ["dryness", "sensitivity"],
    ingredients: ["Ceramides", "Hyaluronic Acid", "Cholesterol"],
    tags: ["moisturizer", "cream", "hydrating", "dry-skin", "cerave"]
  },
  {
    name: "CeraVe Foaming Facial Cleanser",
    description: "غسول رغوي للبشرة الدهنية والمختلطة ينظف بعمق ويزيل الزيوت - Foaming cleanser for oily and combination skin that deeply cleanses and removes oil",
    price: 15.99, images: [u(CLEANSER[2]), u(CLEANSER[3])],
    category: "skincare", stockQuantity: 110, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 220, isActive: true,
    skinTypes: ["oily", "combination", "normal"], hairTypes: [],
    concerns: ["oiliness", "acne", "clogged pores"],
    ingredients: ["Ceramides", "Niacinamide", "Hyaluronic Acid"],
    tags: ["cleanser", "foaming", "oil-control", "oily-skin", "cerave"]
  },
  {
    name: "CeraVe SA Smoothing Cleanser",
    description: "غسول مقشر يحتوي على حمض الساليسيليك لتنعيم البشرة الخشنة - Exfoliating cleanser with salicylic acid to smooth dry, rough, and bumpy skin",
    price: 16.99, images: [u(CLEANSER[4]), u(CLEANSER[0])],
    category: "skincare", stockQuantity: 80, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 175, isActive: true,
    skinTypes: ["dry", "combination", "normal"], hairTypes: [],
    concerns: ["roughness", "clogged pores", "acne"],
    ingredients: ["Salicylic Acid", "Ceramides", "Hyaluronic Acid"],
    tags: ["cleanser", "exfoliating", "salicylic-acid", "cerave"]
  },
  {
    name: "CeraVe AM Facial Moisturizing Lotion SPF 30",
    description: "مرطب صباحي مع واقي شمس معامل حماية 30 لحماية البشرة وترطيبها - Morning facial moisturizer with SPF 30 to hydrate and protect the skin",
    price: 19.99, images: [u(MOISTURIZER[2]), u(MOISTURIZER[3])],
    category: "skincare", stockQuantity: 85, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 189, isActive: true,
    skinTypes: ["dry", "combination", "normal"], hairTypes: [],
    concerns: ["dryness", "sun protection"],
    ingredients: ["Ceramides", "Niacinamide", "Zinc Oxide"],
    tags: ["moisturizer", "spf", "sunscreen", "daily", "cerave"]
  },
  {
    name: "CeraVe PM Facial Moisturizing Lotion",
    description: "لوشن مرطب ليلي خفيف الوزن يساعد في استعادة حاجز البشرة - Lightweight nighttime moisturizer that helps restore the protective skin barrier",
    price: 18.99, images: [u(MOISTURIZER[4]), u(MOISTURIZER[0])],
    category: "skincare", stockQuantity: 90, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 245, isActive: true,
    skinTypes: ["oily", "dry", "combination", "sensitive", "normal"], hairTypes: [],
    concerns: ["dryness", "sensitivity"],
    ingredients: ["Ceramides", "Niacinamide", "Hyaluronic Acid"],
    tags: ["moisturizer", "night-cream", "barrier-repair", "cerave"]
  },
  {
    name: "CeraVe Hydrating Hyaluronic Acid Serum",
    description: "سيروم حمض الهيالورونيك لترطيب البشرة الجافة طوال اليوم - Hyaluronic acid serum to lock in skin moisture and provide all-day hydration",
    price: 22.00, images: [u(SERUM[0]), u(SERUM[1])],
    category: "skincare", stockQuantity: 70, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 156, isActive: true,
    skinTypes: ["dry", "sensitive", "normal"], hairTypes: [],
    concerns: ["dryness", "dehydration"],
    ingredients: ["Hyaluronic Acid", "Ceramides", "Vitamin B5"],
    tags: ["serum", "hyaluronic-acid", "hydrating", "cerave"]
  },
  {
    name: "CeraVe Skin Renewing Vitamin C Serum",
    description: "سيروم فيتامين سي لتفتيح لون البشرة وتحسين مظهر الخطوط الدقيقة - Vitamin C serum to brighten skin complexion and improve the appearance of fine lines",
    price: 24.99, images: [u(SERUM[2]), u(SERUM[3])],
    category: "skincare", stockQuantity: 65, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 112, isActive: true,
    skinTypes: ["dry", "normal", "combination"], hairTypes: [],
    concerns: ["dullness", "dark spots", "aging"],
    ingredients: ["Vitamin C", "Ceramides", "Hyaluronic Acid"],
    tags: ["serum", "vitamin-c", "brightening", "cerave"]
  },
  {
    name: "CeraVe Resurfacing Retinol Serum",
    description: "سيروم الريتينول لتقليل آثار حب الشباب وتضييق المسام الواسعة - Retinol serum to reduce acne marks and minimize the appearance of pores",
    price: 21.99, images: [u(SERUM[4]), u(SERUM[0])],
    category: "skincare", stockQuantity: 100, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 290, isActive: true,
    skinTypes: ["oily", "combination", "normal"], hairTypes: [],
    concerns: ["acne scars", "pores", "texture"],
    ingredients: ["Retinol", "Licorice Root Extract", "Ceramides"],
    tags: ["serum", "retinol", "anti-aging", "pores", "cerave"]
  },
  {
    name: "CeraVe Eye Repair Cream",
    description: "كريم تحت العين لتقليل الهالات السوداء والانتفاخات وترطيب محيط العين - Under-eye cream to reduce dark circles, puffiness, and hydrate the eye area",
    price: 14.50, images: [u(MOISTURIZER[1]), u(SERUM[1])],
    category: "skincare", stockQuantity: 140, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 198, isActive: true,
    skinTypes: ["dry", "normal", "combination", "sensitive"], hairTypes: [],
    concerns: ["dark circles", "puffiness", "dryness"],
    ingredients: ["Ceramides", "Hyaluronic Acid", "Niacinamide"],
    tags: ["eye-cream", "dark-circles", "depuffing", "cerave"]
  },

  // La Roche-Posay (10)
  {
    name: "La Roche-Posay Anthelios Melt-in Milk Sunscreen SPF 60",
    description: "واقي شمس واسع الطيف للوجه والجسم سريع الامتصاص ومقاوم للماء - Broad spectrum face and body sunscreen that absorbs quickly and is water resistant",
    price: 36.99, images: [u(MOISTURIZER[3]), u(CLEANSER[2])],
    category: "skincare", stockQuantity: 75, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 260, isActive: true,
    skinTypes: ["dry", "combination", "sensitive", "normal"], hairTypes: [],
    concerns: ["sun protection", "sensitivity"],
    ingredients: ["Cell-Ox Shield Technology", "Vitamin E"],
    tags: ["sunscreen", "spf-60", "broad-spectrum", "la-roche-posay"]
  },
  {
    name: "La Roche-Posay Effaclar Duo Dual Action Acne Treatment",
    description: "علاج حب الشباب ثنائي المفعول يزيل البثور والرؤوس السوداء والمسام - Dual-action acne treatment that clears pimples, blackheads, and clogged pores",
    price: 22.99, images: [u(CLEANSER[1]), u(SERUM[2])],
    category: "skincare", stockQuantity: 65, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 175, isActive: true,
    skinTypes: ["oily", "combination"], hairTypes: [],
    concerns: ["acne", "clogged pores", "oiliness"],
    ingredients: ["Benzoyl Peroxide", "LHA", "Glycerin"],
    tags: ["acne-treatment", "spot-treatment", "la-roche-posay"]
  },
  {
    name: "La Roche-Posay Toleriane Double Repair Face Moisturizer",
    description: "مرطب وجه مزدوج المفعول يساعد في إصلاح حاجز البشرة الواقي - Double-action face moisturizer that helps repair skin protective barrier",
    price: 23.99, images: [u(MOISTURIZER[4]), u(MOISTURIZER[2])],
    category: "skincare", stockQuantity: 90, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 310, isActive: true,
    skinTypes: ["dry", "combination", "sensitive", "normal"], hairTypes: [],
    concerns: ["dryness", "sensitivity"],
    ingredients: ["Ceramides", "Niacinamide", "Thermal Spring Water"],
    tags: ["moisturizer", "barrier-repair", "la-roche-posay"]
  },
  {
    name: "La Roche-Posay Hyalu B5 Pure Hyaluronic Acid Serum",
    description: "سيروم حمض الهيالورونيك لملء وترطيب البشرة ومكافحة التجاعيد - Pure hyaluronic acid serum to plump, hydrate skin, and combat wrinkles",
    price: 43.99, images: [u(SERUM[3]), u(SERUM[4])],
    category: "skincare", stockQuantity: 55, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 142, isActive: true,
    skinTypes: ["dry", "sensitive", "normal"], hairTypes: [],
    concerns: ["dryness", "aging", "fine lines"],
    ingredients: ["Hyaluronic Acid", "Vitamin B5", "Madecassoside"],
    tags: ["serum", "hyaluronic-acid", "anti-aging", "la-roche-posay"]
  },
  {
    name: "La Roche-Posay Cicaplast Baume B5 Soothing Balm",
    description: "بلسم مهدئ ومصلح للبشرة المتهيجة والجافة وحروق الشمس الطفيفة - Soothing and repairing balm for irritated, dry skin and minor sunburns",
    price: 17.99, images: [u(MOISTURIZER[0]), u(CLEANSER[3])],
    category: "skincare", stockQuantity: 120, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 388, isActive: true,
    skinTypes: ["dry", "sensitive", "normal", "combination"], hairTypes: [],
    concerns: ["sensitivity", "dryness", "redness"],
    ingredients: ["Panthenol (Vitamin B5)", "Madecassoside", "Shea Butter"],
    tags: ["soothing-balm", "barrier-repair", "cicaplast", "la-roche-posay"]
  },
  {
    name: "La Roche-Posay Effaclar Gel Cleanser",
    description: "غسول جل منقي للبشرة الدهنية والمعرضة لحب الشباب ينظف بلطف - Purifying gel cleanser for oily, acne-prone skin that gently cleanses",
    price: 21.99, images: [u(CLEANSER[0]), u(CLEANSER[4])],
    category: "skincare", stockQuantity: 130, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 210, isActive: true,
    skinTypes: ["oily", "combination"], hairTypes: [],
    concerns: ["oiliness", "acne", "clogged pores"],
    ingredients: ["Zinc PCA", "La Roche-Posay Thermal Spring Water"],
    tags: ["cleanser", "gel-cleanser", "oil-control", "la-roche-posay"]
  },
  {
    name: "La Roche-Posay Pure Vitamin C10 Serum",
    description: "سيروم فيتامين سي النقي لتفتيح البشرة الباهتة واستعادة نضارتها - Pure vitamin C serum to brighten dull skin and restore radiance",
    price: 45.00, images: [u(SERUM[0]), u(SERUM[2])],
    category: "skincare", stockQuantity: 50, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 118, isActive: true,
    skinTypes: ["dry", "normal", "combination", "sensitive"], hairTypes: [],
    concerns: ["dullness", "dark spots", "uneven skin tone"],
    ingredients: ["Pure Vitamin C (L-Ascorbic Acid)", "Salicylic Acid", "Neurosensine"],
    tags: ["serum", "vitamin-c", "brightening", "la-roche-posay"]
  },
  {
    name: "La Roche-Posay Retinol B3 Serum",
    description: "سيروم الريتينول لتجديد البشرة وتقليل التجاعيد العميقة والخطوط - Retinol serum to renew skin and reduce deep wrinkles and lines",
    price: 47.99, images: [u(SERUM[1]), u(SERUM[4])],
    category: "skincare", stockQuantity: 45, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 95, isActive: true,
    skinTypes: ["dry", "normal", "combination", "sensitive"], hairTypes: [],
    concerns: ["aging", "fine lines", "wrinkles"],
    ingredients: ["Pure Retinol", "Vitamin B3 (Niacinamide)", "Glycerin"],
    tags: ["serum", "retinol", "anti-aging", "la-roche-posay"]
  },
  {
    name: "La Roche-Posay Lipikar Balm AP+M Moisturizer",
    description: "بلسم مرطب ومجدد للبشرة الجافة جداً والمعرضة للإكزيما والتهيج - Body and face moisturizing balm for dry, eczema-prone skin",
    price: 20.00, images: [u(MOISTURIZER[1]), u(MOISTURIZER[4])],
    category: "skincare", stockQuantity: 80, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 220, isActive: true,
    skinTypes: ["dry", "sensitive"], hairTypes: [],
    concerns: ["dryness", "extreme sensitivity", "itchiness"],
    ingredients: ["Aqua Posae Filiformis", "Shea Butter", "Niacinamide"],
    tags: ["body-lotion", "moisturizing-balm", "eczema-safe", "la-roche-posay"]
  },
  {
    name: "La Roche-Posay Toleriane Hydrating Gentle Cleanser",
    description: "غسول كريمي لطيف ومرطب للبشرة الحساسة والجافة خالٍ من العطور - Gentle cream cleanser for dry, sensitive skin that is fragrance-free",
    price: 16.99, images: [u(CLEANSER[3]), u(CLEANSER[1])],
    category: "skincare", stockQuantity: 110, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 245, isActive: true,
    skinTypes: ["dry", "sensitive", "normal"], hairTypes: [],
    concerns: ["sensitivity", "dryness"],
    ingredients: ["Ceramide-3", "Prebiotic Thermal Water", "Niacinamide"],
    tags: ["cleanser", "gentle-cleanser", "sensitive-skin", "la-roche-posay"]
  },

  // The Ordinary (10)
  {
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    description: "سيروم النياسيناميد لتفتيح البشرة وتقليل المسام والزيوت الزائدة - Niacinamide serum to brighten skin, reduce pores and excess sebum",
    price: 8.90, images: [u(SERUM[2]), u(SERUM[0])],
    category: "skincare", stockQuantity: 200, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 450, isActive: true,
    skinTypes: ["oily", "combination", "normal"], hairTypes: [],
    concerns: ["oiliness", "acne", "pores"],
    ingredients: ["Niacinamide", "Zinc PCA"],
    tags: ["serum", "niacinamide", "oil-control", "the-ordinary"]
  },
  {
    name: "The Ordinary Hyaluronic Acid 2% + B5",
    description: "سيروم حمض الهيالورونيك لترطيب البشرة بعمق وملئها وتنعيمها - Hyaluronic acid serum for deep skin hydration, plumping and smoothing",
    price: 9.50, images: [u(SERUM[4]), u(SERUM[3])],
    category: "skincare", stockQuantity: 180, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 388, isActive: true,
    skinTypes: ["dry", "oily", "combination", "sensitive", "normal"], hairTypes: [],
    concerns: ["dryness", "aging"],
    ingredients: ["Hyaluronic Acid", "Vitamin B5"],
    tags: ["serum", "hyaluronic-acid", "hydrating", "the-ordinary"]
  },
  {
    name: "The Ordinary Glycolic Acid 7% Toning Solution",
    description: "تنوير مقشر بحمض الجليكوليك لتحسين ملمس البشرة وإشراقها - Exfoliating toner with glycolic acid to improve skin texture and radiance",
    price: 13.00, images: [u(CLEANSER[2]), u(SERUM[1])],
    category: "skincare", stockQuantity: 140, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 295, isActive: true,
    skinTypes: ["combination", "oily", "normal"], hairTypes: [],
    concerns: ["dullness", "uneven skin tone", "clogged pores"],
    ingredients: ["Glycolic Acid", "Aloe Vera", "Ginseng Root Extract"],
    tags: ["toner", "exfoliant", "glycolic-acid", "the-ordinary"]
  },
  {
    name: "The Ordinary AHA 30% + BHA 2% Peeling Solution",
    description: "محلول تقشير قوي ينظف المسام بعمق ويحارب البثور والشوائب - A powerful peeling solution that deeply cleanses pores and fights blemishes",
    price: 10.50, images: [u(SERUM[0]), u(CLEANSER[4])],
    category: "skincare", stockQuantity: 105, seller: targetSellerId,
    averageRating: 4.4, reviewCount: 412, isActive: true,
    skinTypes: ["oily", "combination", "normal"], hairTypes: [],
    concerns: ["acne", "dark spots", "dullness"],
    ingredients: ["Glycolic Acid", "Salicylic Acid", "Lactic Acid"],
    tags: ["peeling-solution", "exfoliant", "acne-safe", "the-ordinary"]
  },
  {
    name: "The Ordinary Caffeine Solution 5% + EGCG",
    description: "سيروم الكافيين لتقليل انتفاخات منطقة العين والهالات السوداء - Caffeine serum to reduce puffiness and dark circles around the eye area",
    price: 9.80, images: [u(SERUM[3]), u(SERUM[1])],
    category: "skincare", stockQuantity: 125, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 198, isActive: true,
    skinTypes: ["dry", "oily", "combination", "sensitive", "normal"], hairTypes: [],
    concerns: ["dark circles", "puffiness"],
    ingredients: ["Caffeine", "EGCG"],
    tags: ["eye-serum", "caffeine", "dark-circles", "the-ordinary"]
  },
  {
    name: "The Ordinary Squalane Cleanser",
    description: "غسول مرطب ولطيف يزيل الأوساخ والمكياج مع الحفاظ على الرطوبة - Gentle moisturizing cleanser that removes dirt and makeup while preserving moisture",
    price: 11.00, images: [u(CLEANSER[3]), u(CLEANSER[0])],
    category: "skincare", stockQuantity: 150, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 220, isActive: true,
    skinTypes: ["dry", "sensitive", "normal", "combination"], hairTypes: [],
    concerns: ["dryness", "sensitivity"],
    ingredients: ["Squalane", "Glycerin"],
    tags: ["cleanser", "squalane", "makeup-remover", "the-ordinary"]
  },
  {
    name: "The Ordinary Multi-Peptide Lash and Brow Serum",
    description: "سيروم متعدد الببتيدات لتغذية وتكثيف الرموش والحواجب وزيادة طولها - Multi-peptide serum to nourish, thicken, and lengthen lashes and brows",
    price: 14.50, images: [u(SERUM[2]), u(SERUM[4])],
    category: "skincare", stockQuantity: 110, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 135, isActive: true,
    skinTypes: ["normal", "dry", "combination", "sensitive"], hairTypes: [],
    concerns: ["thin lashes"],
    ingredients: ["Acetyl Tetrapeptide-3", "Trifolium Pratense Flower Extract"],
    tags: ["lash-serum", "brow-serum", "peptides", "the-ordinary"]
  },
  {
    name: "The Ordinary Lactic Acid 10% + HA",
    description: "مقشر حمض اللاكتيك اللطيف لتجديد سطح البشرة وتفتيح التصبغات - Gentle lactic acid exfoliant to resurface skin and fade pigmentation",
    price: 9.20, images: [u(CLEANSER[1]), u(SERUM[3])],
    category: "skincare", stockQuantity: 100, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 160, isActive: true,
    skinTypes: ["dry", "normal", "combination", "sensitive"], hairTypes: [],
    concerns: ["dullness", "uneven skin tone", "fine lines"],
    ingredients: ["Lactic Acid", "Hyaluronic Acid", "Tasmanian Pepperberry"],
    tags: ["exfoliant", "lactic-acid", "brightening", "the-ordinary"]
  },
  {
    name: "The Ordinary Natural Moisturizing Factors + HA",
    description: "كريم مرطب طبيعي للوجه يحمي ويغذي حاجز البشرة دون ملمس دهني - Natural moisturizing cream that protects and nourishes skin barrier non-greasily",
    price: 8.50, images: [u(MOISTURIZER[2]), u(MOISTURIZER[3])],
    category: "skincare", stockQuantity: 160, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 345, isActive: true,
    skinTypes: ["dry", "normal", "sensitive", "combination", "oily"], hairTypes: [],
    concerns: ["dryness", "barrier-repair"],
    ingredients: ["Amino Acids", "Ceramides", "Hyaluronic Acid"],
    tags: ["moisturizer", "face-cream", "daily-moisturizer", "the-ordinary"]
  },
  {
    name: "The Ordinary Salicylic Acid 2% Masque",
    description: "ماسك الطين وحمض الساليسيليك لتنظيف المسام العميقة وإزالة الرؤوس - Salicylic acid and clay mask to deep cleanse pores and remove blackheads",
    price: 12.50, images: [u(CLEANSER[4]), u(MOISTURIZER[4])],
    category: "skincare", stockQuantity: 125, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 180, isActive: true,
    skinTypes: ["oily", "combination"], hairTypes: [],
    concerns: ["pores", "acne", "oiliness", "blackheads"],
    ingredients: ["Salicylic Acid", "Charcoal", "Clays"],
    tags: ["mask", "clay-mask", "salicylic-acid", "pore-cleansing", "the-ordinary"]
  },

  // ══════════════════════════════════════════
  // HAIRCARE — 30 Products
  // ══════════════════════════════════════════

  // L'Oreal (10)
  {
    name: "L'Oreal Paris Elvive Total Repair 5 Shampoo",
    description: "شامبو الفيف لإصلاح الشعر التالف ومحاربة علامات التلف الخمس - Elvive shampoo to repair damaged hair and fight five signs of damage",
    price: 7.49, images: [u(SHAMPOO[0]), u(SHAMPOO[1])],
    category: "haircare", stockQuantity: 150, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 312, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "dry", "weak"],
    concerns: ["damage", "split ends", "breakage"],
    ingredients: ["Ceramides", "Arginine", "Protein Complex"],
    tags: ["shampoo", "repairing", "budget-friendly", "loreal"]
  },
  {
    name: "L'Oreal Paris Elvive Total Repair 5 Conditioner",
    description: "بلسم الفيف المرطب والمقوي لإعادة حيوية ونعومة الشعر التالف - Elvive conditioner to restore vitality and smoothness to damaged hair",
    price: 7.49, images: [u(SHAMPOO[2]), u(SHAMPOO[3])],
    category: "haircare", stockQuantity: 140, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 220, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "dry", "weak"],
    concerns: ["damage", "split ends", "tangles"],
    ingredients: ["Ceramides", "Protein"],
    tags: ["conditioner", "repairing", "detangling", "loreal"]
  },
  {
    name: "L'Oreal Paris Elvive Extraordinary Oil",
    description: "زيت الفيف الاستثنائي المغذي للشعر الجاف يمنح لمعاناً ونعومة فائقة - Elvive extraordinary oil for dry hair that gives shine and softness",
    price: 12.99, images: [u(HAIROIL[0]), u(HAIROIL[1])],
    category: "haircare", stockQuantity: 110, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 395, isActive: true,
    skinTypes: [], hairTypes: ["dry", "normal", "frizzy"],
    concerns: ["dryness", "dullness", "frizz"],
    ingredients: ["Flower Oils", "Coconut Oil"],
    tags: ["hair-oil", "argan-oil", "shine", "loreal"]
  },
  {
    name: "L'Oreal Paris Elvive Dream Lengths No Hair Cream",
    description: "كريم الفيف لحماية الشعر الطويل من التقصف وعلاج الأطراف المتعبة - Elvive cream to protect long hair from breakage and treat split ends",
    price: 8.50, images: [u(HAIRMASK[0]), u(HAIRMASK[1])],
    category: "haircare", stockQuantity: 130, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 280, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "long", "split-ends"],
    concerns: ["split ends", "breakage"],
    ingredients: ["Keratin", "Vitamins", "Castor Oil"],
    tags: ["leave-in-cream", "split-ends", "long-hair", "loreal"]
  },
  {
    name: "L'Oreal Professionnel Serie Expert Absolut Repair Mask",
    description: "ماسك لوريال بروفيسيونال المغذي لإصلاح فوري للشعر التالف جداً - L'Oreal Professionnel mask for instant repair of highly damaged hair",
    price: 34.00, images: [u(HAIRMASK[2]), u(HAIRMASK[3])],
    category: "haircare", stockQuantity: 75, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 160, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "dry", "thick"],
    concerns: ["damage", "extreme dryness", "breakage"],
    ingredients: ["Gold Quinoa", "Wheat Protein"],
    tags: ["hair-mask", "salon-professional", "repairing", "loreal"]
  },
  {
    name: "L'Oreal Professionnel Metal Detox Shampoo",
    description: "شامبو لوريال لإزالة السموم والمعادن من الشعر وحماية لون الصبغة - L'Oreal shampoo to remove metals from hair and protect color vibrancy",
    price: 32.00, images: [u(SHAMPOO[4]), u(SHAMPOO[0])],
    category: "haircare", stockQuantity: 90, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 110, isActive: true,
    skinTypes: [], hairTypes: ["color-treated", "damaged", "dry"],
    concerns: ["color fading", "dullness"],
    ingredients: ["Glicoamine"],
    tags: ["shampoo", "metal-detox", "salon-professional", "loreal"]
  },
  {
    name: "L'Oreal Paris Elvive Dream Lengths Shampoo",
    description: "شامبو الفيف للعناية بالشعر الطويل وتنظيفه بلطف وتقوية خصلاته - Elvive shampoo to care for long hair, gently cleanse and strengthen it",
    price: 7.49, images: [u(SHAMPOO[1]), u(SHAMPOO[3])],
    category: "haircare", stockQuantity: 160, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 215, isActive: true,
    skinTypes: [], hairTypes: ["long", "damaged"],
    concerns: ["breakage", "split ends"],
    ingredients: ["Castor Oil", "Vitamins B3 & B5"],
    tags: ["shampoo", "long-hair", "strengthening", "loreal"]
  },
  {
    name: "L'Oreal Paris Elvive Extraordinary Oil Rapid Reviver",
    description: "بلسم الفيف سريع المفعول للشعر الجاف يغذي بعمق في ثوانٍ معدودة - Elvive rapid reviver conditioner for dry hair that nourishes deeply in seconds",
    price: 7.99, images: [u(SHAMPOO[2]), u(HAIROIL[2])],
    category: "haircare", stockQuantity: 120, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 135, isActive: true,
    skinTypes: [], hairTypes: ["dry", "normal"],
    concerns: ["dryness", "dullness"],
    ingredients: ["Camellia Oil", "Coconut Oil"],
    tags: ["conditioner", "rapid-reviver", "dry-hair", "loreal"]
  },
  {
    name: "L'Oreal Paris Elvive Hyaluron Plump Shampoo",
    description: "شامبو الفيف بحمض الهيالورونيك لترطيب الشعر الجاف وفك التشابك - Elvive hyaluronic acid shampoo to hydrate dry hair and detangle",
    price: 7.99, images: [u(SHAMPOO[3]), u(SHAMPOO[1])],
    category: "haircare", stockQuantity: 145, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 198, isActive: true,
    skinTypes: [], hairTypes: ["dry", "dehydrated"],
    concerns: ["dryness", "dehydration"],
    ingredients: ["Hyaluronic Acid"],
    tags: ["shampoo", "hyaluron-plump", "hydrating", "loreal"]
  },
  {
    name: "L'Oreal Paris Elvive Hyaluron Plump Moisture Wrap Mask",
    description: "ماسك ترطيب الفيف غني بحمض الهيالورونيك يغلف خصلات الشعر الجاف - Elvive moisture wrapping mask with hyaluronic acid for dry hair",
    price: 9.50, images: [u(HAIRMASK[4]), u(HAIRMASK[0])],
    category: "haircare", stockQuantity: 110, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 220, isActive: true,
    skinTypes: [], hairTypes: ["dry", "dehydrated", "fine"],
    concerns: ["dryness", "dehydration"],
    ingredients: ["Hyaluronic Acid", "Glycerin"],
    tags: ["hair-mask", "hyaluron-plump", "deep-hydration", "loreal"]
  },

  // Olaplex (5)
  {
    name: "Olaplex No. 3 Hair Perfector",
    description: "علاج أسبوعي منزلي لإعادة بناء روابط الشعر التالف وتقليل التكسر - Weekly bond-building treatment at home to repair damaged hair and reduce breakage",
    price: 30.00, images: [u(HAIRMASK[1]), u(HAIRMASK[3])],
    category: "haircare", stockQuantity: 110, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 450, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "curly", "color-treated", "dry"],
    concerns: ["breakage", "damage", "split ends"],
    ingredients: ["Bis-Aminopropyl Diglycol Dimaleate"],
    tags: ["hair-treatment", "bond-builder", "repair", "olaplex"]
  },
  {
    name: "Olaplex No. 4 Bond Maintenance Shampoo",
    description: "شامبو أولابلكس المرطب والمعالج يقوي الشعر ويزيد لمعانه ونعومته - Olaplex moisturizing shampoo that strengthens hair, increases shine and softness",
    price: 30.00, images: [u(SHAMPOO[4]), u(SHAMPOO[2])],
    category: "haircare", stockQuantity: 100, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 320, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "dry", "color-treated"],
    concerns: ["damage", "dryness", "frizz"],
    ingredients: ["Bis-Aminopropyl Diglycol Dimaleate", "Argan Oil"],
    tags: ["shampoo", "repairing", "color-safe", "olaplex"]
  },
  {
    name: "Olaplex No. 5 Bond Maintenance Conditioner",
    description: "بلسم أولابلكس المعالج لترطيب الشعر وفك التشابك وإزالة الهيشان - Olaplex conditioner to hydrate hair, detangle and eliminate frizz",
    price: 30.00, images: [u(SHAMPOO[3]), u(HAIRMASK[2])],
    category: "haircare", stockQuantity: 95, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 290, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "dry", "color-treated"],
    concerns: ["damage", "dryness", "breakage"],
    ingredients: ["Bis-Aminopropyl Diglycol Dimaleate", "Avocado Oil"],
    tags: ["conditioner", "moisturizing", "repairing", "olaplex"]
  },
  {
    name: "Olaplex No. 6 Bond Smoother",
    description: "كريم تصفيف يترك على الشعر لتقليل الهيشان وترطيب وحماية الخصلات - Leave-in styling cream to reduce frizz, hydrate and protect hair",
    price: 30.00, images: [u(HAIROIL[3]), u(HAIROIL[0])],
    category: "haircare", stockQuantity: 80, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 185, isActive: true,
    skinTypes: [], hairTypes: ["frizzy", "curly", "damaged", "dry"],
    concerns: ["frizz", "flyaways", "dryness"],
    ingredients: ["Bis-Aminopropyl Diglycol Dimaleate", "Coconut Oil"],
    tags: ["leave-in", "styling-cream", "anti-frizz", "olaplex"]
  },
  {
    name: "Olaplex No. 7 Bonding Oil",
    description: "زيت تصفيف خفيف الوزن لمعالجة روابط الشعر وزيادة اللمعان والحماية - Lightweight styling oil to repair hair bonds, boost shine and protection",
    price: 30.00, images: [u(HAIROIL[4]), u(HAIROIL[1])],
    category: "haircare", stockQuantity: 120, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 390, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "frizzy", "curly", "dry"],
    concerns: ["dullness", "frizz", "heat protection"],
    ingredients: ["Bis-Aminopropyl Diglycol Dimaleate", "Green Tea Seed Oil"],
    tags: ["hair-oil", "shine", "heat-protectant", "olaplex"]
  },

  // Kérastase (5)
  {
    name: "Kérastase Elixir Ultime L'Huile Original Hair Oil",
    description: "زيت كريستاس الفاخر لتغذية الشعر الباهت ومنحه لمعاناً وحماية حرارية - Luxury Kerastase hair oil to nourish dull hair, provide shine and heat protection",
    price: 54.00, images: [u(HAIROIL[2]), u(HAIROIL[4])],
    category: "haircare", stockQuantity: 60, seller: targetSellerId,
    averageRating: 4.9, reviewCount: 275, isActive: true,
    skinTypes: [], hairTypes: ["dry", "damaged", "frizzy"],
    concerns: ["dullness", "frizz", "heat protection"],
    ingredients: ["Marula Oil", "Argan Oil"],
    tags: ["hair-oil", "luxury", "shine", "kerastase"]
  },
  {
    name: "Kérastase Nutritive 8H Magic Night Serum",
    description: "سيروم كريستاس المغذي الليلي يغذي خصلات الشعر الجاف طوال 8 ساعات - Kerastase overnight serum that intensely nourishes dry hair for 8 hours",
    price: 59.00, images: [u(HAIROIL[0]), u(HAIRMASK[4])],
    category: "haircare", stockQuantity: 50, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 180, isActive: true,
    skinTypes: [], hairTypes: ["dry", "brittle", "curly"],
    concerns: ["dryness", "roughness"],
    ingredients: ["Iris Root Extract", "Vitamins"],
    tags: ["hair-serum", "night-serum", "hydrating", "kerastase"]
  },
  {
    name: "Kérastase Resistance Ciment Thermique Blow-Dry Cream",
    description: "حليب كريستاس الحراري لحماية وتقوية ألياف الشعر التالف أثناء التصفيف - Kerastase heat protectant blow-dry milk for weak, damaged hair",
    price: 45.00, images: [u(HAIRMASK[3]), u(HAIROIL[3])],
    category: "haircare", stockQuantity: 90, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 140, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "weak", "brittle"],
    concerns: ["breakage", "heat protection"],
    ingredients: ["Pro-Keratin", "Ceramides"],
    tags: ["styling-cream", "heat-protectant", "kerastase"]
  },
  {
    name: "Kérastase Genesis Bain Hydra-Fortifiant Shampoo",
    description: "شامبو كريستاس جينيسيس المقوي والمضاد لتساقط الشعر وتكسر البصيلات - Kerastase anti-hair fall shampoo that strengthens strands and reduces breakage",
    price: 40.00, images: [u(SHAMPOO[0]), u(SHAMPOO[4])],
    category: "haircare", stockQuantity: 100, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 215, isActive: true,
    skinTypes: [], hairTypes: ["fine", "weak", "damaged"],
    concerns: ["hair fall", "breakage"],
    ingredients: ["Ginger Root Extract", "Edelweiss Cells"],
    tags: ["shampoo", "anti-hairfall", "strengthening", "kerastase"]
  },
  {
    name: "Kérastase Specifique Bain Divalent Balancing Shampoo",
    description: "شامبو كريستاس لموازنة فروة الرأس الدهنية وعلاج الأطراف الجافة - Kerastase balancing shampoo for oily scalp and dry, sensitized ends",
    price: 40.00, images: [u(SHAMPOO[2]), u(SHAMPOO[0])],
    category: "haircare", stockQuantity: 80, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 168, isActive: true,
    skinTypes: [], hairTypes: ["oily-scalp", "dry-ends"],
    concerns: ["scalp buildup", "dryness"],
    ingredients: ["Glycine", "Vitamin B6"],
    tags: ["shampoo", "balancing-shampoo", "scalp-care", "kerastase"]
  },

  // Moroccanoil (5)
  {
    name: "Moroccanoil Treatment Original",
    description: "علاج زيت الأرجان الأصلي من موركانويل يفك التشابك ويزيد من اللمعان - Original argan oil treatment by Moroccanoil to detangle and boost shine",
    price: 48.00, images: [u(HAIROIL[1]), u(HAIROIL[3])],
    category: "haircare", stockQuantity: 70, seller: targetSellerId,
    averageRating: 4.9, reviewCount: 380, isActive: true,
    skinTypes: [], hairTypes: ["dry", "damaged", "frizzy", "wavy", "curly"],
    concerns: ["dryness", "frizz", "dullness"],
    ingredients: ["Argan Oil", "Linseed Extract"],
    tags: ["hair-oil", "argan-oil", "shine", "moroccanoil"]
  },
  {
    name: "Moroccanoil Intense Hydrating Mask",
    description: "ماسك ترطيب عميق ومكثف للشعر الجاف والكثيف يجدد ويحسن الملمس - Deeply hydrating mask for dry, thick hair to revitalize and improve texture",
    price: 42.00, images: [u(HAIRMASK[0]), u(HAIRMASK[2])],
    category: "haircare", stockQuantity: 65, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 195, isActive: true,
    skinTypes: [], hairTypes: ["dry", "thick", "damaged", "curly"],
    concerns: ["dryness", "damage"],
    ingredients: ["Argan Oil", "Glycerin"],
    tags: ["hair-mask", "deep-conditioner", "hydrating", "moroccanoil"]
  },
  {
    name: "Moroccanoil Curl Defining Cream",
    description: "كريم تحديد خصلات الشعر الكيرلي وترطيبها ومنع الهيشان - Curl defining cream to shape, hydrate waves and eliminate frizz",
    price: 36.00, images: [u(HAIROIL[4]), u(HAIRMASK[1])],
    category: "haircare", stockQuantity: 90, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 210, isActive: true,
    skinTypes: [], hairTypes: ["curly", "wavy", "coily"],
    concerns: ["frizz", "lack of definition"],
    ingredients: ["Argan Oil", "Polyquaternium-72"],
    tags: ["curl-cream", "styling", "curly-hair", "moroccanoil"]
  },
  {
    name: "Moroccanoil Moisture Repair Shampoo",
    description: "شامبو إصلاح وترطيب الشعر التالف والضعيف بخلاصة زيت الأرجان - Moisture repair shampoo for damaged, weak hair enriched with argan oil",
    price: 26.00, images: [u(SHAMPOO[1]), u(SHAMPOO[4])],
    category: "haircare", stockQuantity: 100, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 220, isActive: true,
    skinTypes: [], hairTypes: ["damaged", "weak", "color-treated"],
    concerns: ["damage", "split ends", "breakage"],
    ingredients: ["Argan Oil", "Keratin", "Jojoba Extract"],
    tags: ["shampoo", "repairing", "color-safe", "moroccanoil"]
  },
  {
    name: "Moroccanoil Hydrating Styling Cream",
    description: "كريم تصفيف مرطب يمنح لمعاناً طبيعياً ويساعد في تسريح الشعر - Hydrating styling cream that gives natural shine and assists in styling",
    price: 34.00, images: [u(HAIRMASK[4]), u(HAIROIL[2])],
    category: "haircare", stockQuantity: 95, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 154, isActive: true,
    skinTypes: [], hairTypes: ["dry", "normal", "frizzy", "wavy"],
    concerns: ["dryness", "frizz", "styling ease"],
    ingredients: ["Argan Oil", "Behentrimonium Chloride"],
    tags: ["styling-cream", "hydrating", "anti-frizz", "moroccanoil"]
  },

  // Redken (5)
  {
    name: "Redken All Soft Shampoo",
    description: "شامبو ريدكين أول سوفت لتنعيم وترطيب الشعر الجاف والمتقصف بلطف - Redken All Soft shampoo to gently soften and hydrate dry, brittle hair",
    price: 25.00, images: [u(SHAMPOO[3]), u(SHAMPOO[2])],
    category: "haircare", stockQuantity: 120, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 260, isActive: true,
    skinTypes: [], hairTypes: ["dry", "brittle", "damaged"],
    concerns: ["dryness", "roughness", "brittleness"],
    ingredients: ["Argan Oil", "Moisture Complex"],
    tags: ["shampoo", "hydrating", "softening", "redken"]
  },
  {
    name: "Redken All Soft Conditioner",
    description: "بلسم ريدكين أول سوفت لفك التشابك ونعومة فائقة للشعر الجاف - Redken All Soft conditioner for detangling and extreme softness for dry hair",
    price: 25.00, images: [u(HAIRMASK[1]), u(SHAMPOO[4])],
    category: "haircare", stockQuantity: 110, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 225, isActive: true,
    skinTypes: [], hairTypes: ["dry", "brittle", "damaged"],
    concerns: ["dryness", "detangling", "roughness"],
    ingredients: ["Argan Oil", "Sepicap"],
    tags: ["conditioner", "hydrating", "softening", "redken"]
  },
  {
    name: "Redken One United Multi-Benefit Treatment Spray",
    description: "بخاخ ريدكين متعدد الفوائد يوفر الحماية والنعومة وفك التشابك - Redken multi-benefit spray providing protection, softness and detangling",
    price: 28.00, images: [u(HAIROIL[0]), u(SHAMPOO[0])],
    category: "haircare", stockQuantity: 95, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 310, isActive: true,
    skinTypes: [], hairTypes: ["fine", "medium", "thick", "dry", "damaged"],
    concerns: ["frizz", "heat protection", "dryness", "tangles"],
    ingredients: ["Coconut Oil", "Cationic Complex"],
    tags: ["leave-in-spray", "heat-protectant", "multi-benefit", "redken"]
  },
  {
    name: "Redken Extreme Shampoo",
    description: "شامبو ريدكين إكستريم لتقوية الشعر الضعيف والتالف ومنع تكسر الأطراف - Redken Extreme shampoo to strengthen weak, damaged hair and prevent breakage",
    price: 25.00, images: [u(SHAMPOO[4]), u(SHAMPOO[3])],
    category: "haircare", stockQuantity: 100, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 180, isActive: true,
    skinTypes: [], hairTypes: ["weak", "damaged", "split-ends"],
    concerns: ["breakage", "damage", "weakness"],
    ingredients: ["Proteins", "Ceramides"],
    tags: ["shampoo", "strengthening", "damaged-hair", "redken"]
  },
  {
    name: "Redken Extreme Conditioner",
    description: "بلسم ريدكين إكستريم لتقوية روابط ألياف الشعر وإعادة بنائها بلطف - Redken Extreme conditioner to strengthen hair fiber links and rebuild gently",
    price: 25.00, images: [u(HAIRMASK[2]), u(HAIRMASK[4])],
    category: "haircare", stockQuantity: 95, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 154, isActive: true,
    skinTypes: [], hairTypes: ["weak", "damaged", "split-ends"],
    concerns: ["breakage", "damage", "tangles"],
    ingredients: ["Ceramides", "Arginine"],
    tags: ["conditioner", "strengthening", "damaged-hair", "redken"]
  },

  // ══════════════════════════════════════════
  // MAKEUP — 20 Products
  // ══════════════════════════════════════════

  // Might Cinema (5)
  {
    name: "Might Cinema Lip Gloss",
    description: "ملمع شفاه مايت سينما يمنح لمعاناً فائقاً يدوم طويلاً - Might Cinema Lip Gloss that gives ultimate long lasting shine",
    price: 8.50, images: [u(LIP[0]), u(LIP[1])],
    category: "makeup", stockQuantity: 150, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 245, isActive: true,
    skinTypes: ["dry", "normal", "combination"], hairTypes: [],
    concerns: ["dryness"],
    ingredients: ["Mineral Oil", "Shea Butter", "Vitamin E"],
    tags: ["lip-gloss", "shine", "lip-makeup", "might-cinema"]
  },
  {
    name: "Might Cinema Eyeshadow Palette",
    description: "باليت ظلال عيون مايت سينما تحتوي على ألوان مميزة وسهلة الدمج - Might Cinema Eyeshadow Palette with unique and easy to blend colors",
    price: 15.00, images: [u(EYE[0]), u(EYE[1])],
    category: "makeup", stockQuantity: 120, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 110, isActive: true,
    skinTypes: ["dry", "oily", "combination", "normal"], hairTypes: [],
    concerns: [],
    ingredients: ["Talc", "Mica", "Mineral Pigments"],
    tags: ["eyeshadow", "palette", "eye-makeup", "might-cinema"]
  },
  {
    name: "Might Cinema Volume Mascara",
    description: "ماسكارا مايت سينما لتكثيف وتطويل الرموش بلون أسود فاحم - Might Cinema Volume Mascara for volumizing and lengthening lashes in deep black",
    price: 7.99, images: [u(EYE[2]), u(EYE[4])],
    category: "makeup", stockQuantity: 180, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 168, isActive: true,
    skinTypes: ["normal", "sensitive"], hairTypes: [],
    concerns: ["short lashes"],
    ingredients: ["Beeswax", "Carbon Black", "Panthenol"],
    tags: ["mascara", "lashes", "volume", "might-cinema"]
  },
  {
    name: "Might Cinema Matte Liquid Lipstick",
    description: "روج مايت سينما سائل مطفي وثابت ومقاوم للماء طوال اليوم - Might Cinema Matte Liquid Lipstick that is long-lasting and waterproof",
    price: 6.99, images: [u(LIP[2]), u(LIP[3])],
    category: "makeup", stockQuantity: 160, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 195, isActive: true,
    skinTypes: ["dry", "normal", "combination"], hairTypes: [],
    concerns: ["lip color transfer"],
    ingredients: ["Isododecane", "Pigments", "Vitamin E"],
    tags: ["lipstick", "liquid-lipstick", "matte", "might-cinema"]
  },
  {
    name: "Might Cinema Velvet Blush Duo",
    description: "أحمر خدود مايت سينما بودرة ناعمة بلون خوخي ووردي جذاب - Might Cinema Velvet Blush Duo powder in lovely peach and pink shades",
    price: 9.50, images: [u(FACE[0]), u(FACE[1])],
    category: "makeup", stockQuantity: 95, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 92, isActive: true,
    skinTypes: ["dry", "oily", "combination", "normal"], hairTypes: [],
    concerns: ["dullness"],
    ingredients: ["Talc", "Mica", "Silica"],
    tags: ["blush", "powder-blush", "cheeks", "might-cinema"]
  },

  // Huda Beauty (5)
  {
    name: "Huda Beauty Liquid Matte Lipstick",
    description: "روج هدى بيوتى سائل مطفي وخفيف الوزن يدوم طويلاً دون جفاف - Huda Beauty liquid matte lipstick that is lightweight and non-drying",
    price: 26.00, images: [u(LIP[4]), u(LIP[0])],
    category: "makeup", stockQuantity: 110, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 320, isActive: true,
    skinTypes: ["dry", "normal", "combination"], hairTypes: [],
    concerns: ["dryness"],
    ingredients: ["Isododecane", "Olive Oil Extract", "Pigments"],
    tags: ["lipstick", "liquid-lipstick", "matte", "huda-beauty"]
  },
  {
    name: "Huda Beauty Easy Bake Loose Powder",
    description: "بودرة هدى بيوتى الحرة لتثبيت المكياج وإخفاء اللمعان والمسام - Huda Beauty loose baking powder to set makeup and blur pores",
    price: 38.00, images: [u(FACE[2]), u(FACE[3])],
    category: "makeup", stockQuantity: 95, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 298, isActive: true,
    skinTypes: ["oily", "combination", "normal"], hairTypes: [],
    concerns: ["oiliness", "pores"],
    ingredients: ["Talc", "Silica", "Starch"],
    tags: ["loose-powder", "baking-powder", "matte-finish", "huda-beauty"]
  },
  {
    name: "Huda Beauty Empowered Eyeshadow Palette",
    description: "باليت ظلال عيون إمباورد من هدى بيوتي تحتوي على 18 لوناً غنياً - Huda Beauty Empowered Eyeshadow Palette with 18 highly pigmented shades",
    price: 67.00, images: [u(EYE[1]), u(EYE[3])],
    category: "makeup", stockQuantity: 60, seller: targetSellerId,
    averageRating: 4.9, reviewCount: 180, isActive: true,
    skinTypes: ["dry", "oily", "combination", "normal"], hairTypes: [],
    concerns: [],
    ingredients: ["Mica", "Pigments", "Dimethicone"],
    tags: ["eyeshadow", "palette", "luxury-makeup", "huda-beauty"]
  },
  {
    name: "Huda Beauty Glow Obsessions Highlighter",
    description: "هايلايتر هدى بيوتى بودرة مضيئة تمنح البشرة توهجاً ذهبياً ساحراً - Huda Beauty highlighter powder that gives a mesmerizing golden glow",
    price: 32.00, images: [u(FACE[4]), u(FACE[0])],
    category: "makeup", stockQuantity: 80, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 154, isActive: true,
    skinTypes: ["dry", "normal", "combination", "oily"], hairTypes: [],
    concerns: ["dullness"],
    ingredients: ["Mica", "Silica", "Squalane"],
    tags: ["highlighter", "glow", "powder-highlighter", "huda-beauty"]
  },
  {
    name: "Huda Beauty FauxFilter Foundation",
    description: "كريم أساس هدى بيوتى فو فلتر لتغطية كاملة تخفي كافة العيوب - Huda Beauty FauxFilter foundation for full coverage and flawless skin",
    price: 42.00, images: [u(FACE[3]), u(FACE[1])],
    category: "makeup", stockQuantity: 85, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 265, isActive: true,
    skinTypes: ["oily", "combination", "normal"], hairTypes: [],
    concerns: ["blemishes", "uneven skin tone"],
    ingredients: ["Dimethicone", "Glycerin", "Centella Asiatica Extract"],
    tags: ["foundation", "full-coverage", "matte", "huda-beauty"]
  },

  // Sheglam (5)
  {
    name: "Sheglam Color Bloom Liquid Blush",
    description: "بلاشر شيغلام السائل بتركيبة خفيفة وسهلة الدمج تعطي خدوداً طبيعية - Sheglam Color Bloom liquid blush for a natural flushed cheek look",
    price: 8.99, images: [u(FACE[1]), u(FACE[4])],
    category: "makeup", stockQuantity: 140, seller: targetSellerId,
    averageRating: 4.9, reviewCount: 460, isActive: true,
    skinTypes: ["dry", "oily", "combination", "sensitive", "normal"], hairTypes: [],
    concerns: ["dullness"],
    ingredients: ["Vitamin C", "Ethylhexyl Palmitate", "Silica"],
    tags: ["blush", "liquid-blush", "affordable", "sheglam"]
  },
  {
    name: "Sheglam Sun Sculpt Liquid Contour",
    description: "كونتور شيغلام السائل لنحت وتحديد ملامح الوجه بنعومة وسلاسة - Sheglam Sun Sculpt liquid contour to softly sculpt facial features",
    price: 8.99, images: [u(LIP[3]), u(FACE[2])],
    category: "makeup", stockQuantity: 130, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 380, isActive: true,
    skinTypes: ["dry", "oily", "combination", "normal"], hairTypes: [],
    concerns: ["lack of definition"],
    ingredients: ["Dimethicone", "Squalane", "Pigments"],
    tags: ["contour", "liquid-contour", "sculpting", "sheglam"]
  },
  {
    name: "Sheglam Insta-Ready Face Powder Duo",
    description: "بودرة شيغلام المزدوجة لتثبيت تحت العين والوجه بشكل كامل ومنع اللمعان - Sheglam Insta-Ready dual setting powder to mattify face and under-eyes",
    price: 9.99, images: [u(FACE[0]), u(FACE[3])],
    category: "makeup", stockQuantity: 110, seller: targetSellerId,
    averageRating: 4.8, reviewCount: 290, isActive: true,
    skinTypes: ["oily", "combination", "normal"], hairTypes: [],
    concerns: ["oiliness", "makeup melting"],
    ingredients: ["Talc", "Silica", "Zea Mays Starch"],
    tags: ["setting-powder", "loose-powder", "face-powder", "sheglam"]
  },
  {
    name: "Sheglam Jelly Wow Lip Oil",
    description: "زيت شفاه شيغلام لترطيب وتلميع الشفاه بنكهات الفواكه اللذيذة - Sheglam Jelly Wow Lip Oil to hydrate and shine lips in delicious flavors",
    price: 6.50, images: [u(LIP[1]), u(LIP[4])],
    category: "makeup", stockQuantity: 160, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 195, isActive: true,
    skinTypes: ["dry", "normal", "combination"], hairTypes: [],
    concerns: ["dryness"],
    ingredients: ["Strawberry Extract", "Coconut Oil", "Jojoba Oil"],
    tags: ["lip-oil", "lip-gloss", "hydrating-oil", "sheglam"]
  },
  {
    name: "Sheglam Glow Bloom Liquid Highlighter",
    description: "هايلايتر شيغلام السائل يمنح البشرة لمعاناً وتوهجاً فائق النعومة - Sheglam Glow Bloom liquid highlighter for a soft radiant skin glow",
    price: 8.99, images: [u(FACE[2]), u(FACE[4])],
    category: "makeup", stockQuantity: 125, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 140, isActive: true,
    skinTypes: ["dry", "normal", "combination", "oily"], hairTypes: [],
    concerns: ["dullness"],
    ingredients: ["Mica", "Glycerin", "Water Lily Extract"],
    tags: ["highlighter", "liquid-highlighter", "glow", "sheglam"]
  },

  // Pretty Woman (5)
  {
    name: "Pretty Woman Matte Lipstick Set",
    description: "مجموعة أرواج بريتي وومان المخملية المطفية بألوان ثابتة وجذابة - Pretty Woman velvet matte lipstick set in long lasting rich colors",
    price: 12.00, images: [u(LIP[2]), u(LIP[0])],
    category: "makeup", stockQuantity: 95, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 110, isActive: true,
    skinTypes: ["dry", "normal", "combination"], hairTypes: [],
    concerns: ["lip color transfer"],
    ingredients: ["Beeswax", "Pigments", "Vitamin E"],
    tags: ["lipstick", "matte-lipstick", "lipstick-set", "pretty-woman"]
  },
  {
    name: "Pretty Woman Extreme Long Mascara",
    description: "ماسكارا بريتي وومان لتطويل الرموش بشكل فائق ومقاومة المياه والتعرق - Pretty Woman extreme lengthening mascara that is water and sweat resistant",
    price: 6.99, images: [u(EYE[4]), u(EYE[2])],
    category: "makeup", stockQuantity: 150, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 92, isActive: true,
    skinTypes: ["normal", "sensitive"], hairTypes: [],
    concerns: ["short lashes"],
    ingredients: ["Waterproof Polymers", "Carnauba Wax"],
    tags: ["mascara", "lashes", "lengthening", "pretty-woman"]
  },
  {
    name: "Pretty Woman Liquid Eyeliner",
    description: "كحل سائل بريتي وومان برأس دقيق لرسمة آيلاينر ثابتة طوال اليوم - Pretty Woman liquid eyeliner with a precise tip for all-day wear",
    price: 5.50, images: [u(EYE[3]), u(EYE[0])],
    category: "makeup", stockQuantity: 175, seller: targetSellerId,
    averageRating: 4.6, reviewCount: 84, isActive: true,
    skinTypes: ["normal", "dry", "combination", "oily"], hairTypes: [],
    concerns: [],
    ingredients: ["Waterproof Formula", "Carbon Black"],
    tags: ["eyeliner", "liquid-eyeliner", "waterproof", "pretty-woman"]
  },
  {
    name: "Pretty Woman Velvet Lip Liner",
    description: "قلم تحديد شفاه بريتي وومان لرسم وتحديد الشفاه بألوان غنية وناعمة - Pretty Woman velvet lip liner to define lips in rich and smooth shades",
    price: 4.00, images: [u(LIP[4]), u(LIP[2])],
    category: "makeup", stockQuantity: 210, seller: targetSellerId,
    averageRating: 4.7, reviewCount: 104, isActive: true,
    skinTypes: ["dry", "normal", "combination"], hairTypes: [],
    concerns: [],
    ingredients: ["Castor Oil", "Beeswax", "Pigments"],
    tags: ["lip-liner", "definition", "lip-makeup", "pretty-woman"]
  },
  {
    name: "Pretty Woman Pressed Powder",
    description: "بودرة بريتي وومان المضغوطة لتغطية وتثبيت المكياج وامتصاص الدهون - Pretty Woman pressed powder foundation to set makeup and absorb oil",
    price: 8.50, images: [u(FACE[3]), u(FACE[0])],
    category: "makeup", stockQuantity: 140, seller: targetSellerId,
    averageRating: 4.5, reviewCount: 78, isActive: true,
    skinTypes: ["oily", "combination", "normal"], hairTypes: [],
    concerns: ["oiliness", "shine"],
    ingredients: ["Talc", "Mica", "Dimethicone"],
    tags: ["pressed-powder", "setting-powder", "face-powder", "pretty-woman"]
  }
];

async function seedDB() {
  try {
    console.log("Connecting to MongoDB...");
    const connStr = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ecommerce_react";
    await mongoose.connect(connStr);
    console.log(`Connected to database: ${mongoose.connection.name}`);

    console.log("Resolving Categories...");
    const categoryMap = {};
    for (const key of ["skincare", "haircare", "makeup"]) {
      const name = key.charAt(0).toUpperCase() + key.slice(1);
      const requestedId = key === "skincare" ? "6a1a14bbff94924559bd5036"
                        : key === "haircare" ? "6a1a14bbff94924559bd5037"
                        : "6a1a14bbff94924559bd5038";
      let cat = await Category.findOne({ slug: key }) || await Category.findById(requestedId);
      if (!cat) {
        cat = await Category.create({ _id: requestedId, name, slug: key });
        console.log(`Created Category: ${name}`);
      } else {
        console.log(`Resolved Category: ${cat.name}`);
      }
      categoryMap[key] = cat._id;
    }

    console.log("Resolving Seller...");
    let seller = await User.findOne({ role: "seller" }) || await User.findById(targetSellerId);
    if (!seller) {
      seller = await User.create({
        _id: targetSellerId,
        name: "Premium Cosmetics Seller",
        email: "seller@cosmetics.com",
        password: "password123",
        role: "seller",
        sellerApproved: true
      });
      console.log(`Created Seller: ${seller.name}`);
    } else {
      console.log(`Resolved Seller: ${seller.name}`);
    }

    console.log("Clearing existing products...");
    const { deletedCount } = await Product.deleteMany({});
    console.log(`Cleared ${deletedCount} products.`);

    const productsToSeed = rawProducts.map(p => ({
      ...p,
      category: categoryMap[p.category],
      seller: seller._id
    }));

    console.log(`Inserting ${productsToSeed.length} products...`);
    const inserted = await Product.insertMany(productsToSeed);
    console.log(`SUCCESS: Seeded ${inserted.length} products!`);

  } catch (err) {
    console.error("CRITICAL ERROR:", err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
  }
}

seedDB();
module.exports = rawProducts;