const Product = require("../models/Product");
const Category = require("../models/Category");
const createError = require("../utils/createError");

async function resolveCategoryId(categoryInput) {
  if (!categoryInput) return null;

  // Already a valid ObjectId — return as-is
  if (/^[a-f\d]{24}$/i.test(categoryInput)) return categoryInput;

  // It's a name/slug — find or create
  const trimmed = categoryInput.trim();
  const slug = trimmed.toLowerCase().replace(/\s+/g, "-");

  // Find case-insensitively by slug or name
  let cat = await Category.findOne({
    $or: [
      { slug: { $regex: new RegExp(`^${slug}$`, "i") } },
      { name: { $regex: new RegExp(`^${trimmed}$`, "i") } }
    ]
  });

  if (!cat) {
    // Exact seed casing: capitalize first letter (e.g. "Skincare")
    const formattedName = trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
    cat = await Category.create({ name: formattedName, slug });
  }
  return cat._id;
}

exports.createProduct = async (req, res, next) => {
  try {
    const categoryId = await resolveCategoryId(req.body.category);
    const { category, ...rest } = req.body;
    const product = await Product.create({
      ...rest,
      category: categoryId,
      seller: req.user._id,
    });
    res.status(201).json({ product });
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return next(createError(404, "Product not found"));
    const isAdmin = req.user.role === "admin";
    if (!isAdmin && product.seller.toString() !== req.user._id.toString()) {
      return next(createError(403, "Not allowed"));
    }
    if (req.body.category) {
      req.body.category = await resolveCategoryId(req.body.category);
    }
    Object.assign(product, req.body);
    await product.save();
    res.json({ product });
  } catch (err) {
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) return next(createError(404, "Product not found"));
  const isAdmin = req.user.role === "admin";
  if (!isAdmin && product.seller.toString() !== req.user._id.toString()) {
    return next(createError(403, "Not allowed"));
  }
  await product.deleteOne();
  res.json({ message: "Product deleted" });
};

exports.getProducts = async (req, res, next) => {
  try {
    const page  = Number(req.query.page  || 1);
    const limit = Number(req.query.limit || 10);
    const skip  = (page - 1) * limit;
    const query = { isActive: true };

    if (req.query.search) {
      query.name = { $regex: req.query.search, $options: "i" };
    }

    if (req.query.category) {
      const categoryId = await resolveCategoryId(req.query.category);
      if (categoryId) query.category = categoryId;
    }

    if (req.query.minPrice || req.query.maxPrice) {
      query.price = {};
      if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
    }

    const [products, total] = await Promise.all([
      Product.find(query)
        .populate("category seller", "name")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Product.countDocuments(query),
    ]);

    res.json({
      products,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate("category seller", "name");
    if (!product) return next(createError(404, "Product not found"));
    res.json({ product });
  } catch (err) {
    next(err);
  }
};