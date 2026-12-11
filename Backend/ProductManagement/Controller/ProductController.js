import mongoose from "mongoose";
import ProductModel from "../Model/ProductModel.js";

// ================= COMMON HELPERS =================

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const serverError = (res, error) =>
  res.status(500).json({ success: false, message: error.message });

// ================= CREATE PRODUCT - Only Canteen Owner =================
export const createProduct = async (req, res) => {
  try {
    const {
      productName,
      description,
      price,
      image,
      category,
      preparationTime,
    } = req.body;

    if (
      !productName?.trim() ||
      !description?.trim() ||
      price === undefined ||
      !image ||
      !category?.trim() ||
      preparationTime === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (isNaN(Number(price)) || Number(price) < 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be a valid number",
      });
    }

    if (isNaN(Number(preparationTime)) || Number(preparationTime) < 0) {
      return res.status(400).json({
        success: false,
        message: "Preparation time must be a valid number",
      });
    }

    const product = await ProductModel.create({
      productName: productName.trim(),
      description: description.trim(),
      price: Number(price),
      image,
      category: category.trim(),
      preparationTime: Number(preparationTime),
      createdBy: req.id,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    return serverError(res, error);
  }
};

// ================= GET ALL PRODUCTS - Public =================
export const getAllProducts = async (req, res) => {
  try {
    const products = await ProductModel.find({ isAvailable: true }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      totalProducts: products.length,
      products,
    });
  } catch (error) {
    return serverError(res, error);
  }
};

// ================= GET SINGLE PRODUCT - Public =================
export const getSingleProduct = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product id" });
    }

    const product = await ProductModel.findOne({
      _id: req.params.id,
      isAvailable: true,
    });

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    return res.status(200).json({ success: true, product });
  } catch (error) {
    return serverError(res, error);
  }
};

// ================= UPDATE PRODUCT - Only Canteen Owner =================
export const updateProduct = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product id" });
    }

    // Sirf wahi fields update hongi jo body mein bheji gayi hain
    const allowed = [
      "productName",
      "description",
      "price",
      "image",
      "category",
      "preparationTime",
      "isAvailable",
    ];

    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No fields to update" });
    }

    const product = await ProductModel.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.id },
      { $set: updates },
      { new: true, runValidators: true },
    );

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    return serverError(res, error);
  }
};

// ================= DELETE PRODUCT - Only Canteen Owner =================
export const deleteProduct = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product id" });
    }

    const product = await ProductModel.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.id,
    });

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    return res
      .status(200)
      .json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    return serverError(res, error);
  }
};

// ================= LIKE / UNLIKE PRODUCT =================
export const toggleProductLike = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.id;

    if (!isValidId(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product id" });
    }

    const product = await ProductModel.findOne({ _id: id, isAvailable: true });

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    const alreadyLiked = product.likes.some(
      (likeUserId) => likeUserId.toString() === userId.toString(),
    );

    const updatedProduct = await ProductModel.findByIdAndUpdate(
      id,
      alreadyLiked
        ? { $pull: { likes: userId } }
        : { $addToSet: { likes: userId } },
      { new: true },
    );

    return res.status(200).json({
      success: true,
      message: alreadyLiked
        ? "Product unliked successfully"
        : "Product liked successfully",
      isLiked: !alreadyLiked,
      totalLikes: updatedProduct.likes.length,
      product: updatedProduct,
    });
  } catch (error) {
    return serverError(res, error);
  }
};

// ================= GET ALL LIKED PRODUCTS =================
export const getLikedProducts = async (req, res) => {
  try {
    const products = await ProductModel.find({
      likes: req.id,
      isAvailable: true,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Liked products fetched successfully",
      totalLikedProducts: products.length,
      products,
    });
  } catch (error) {
    return serverError(res, error);
  }
};

// ================= SEARCH HELPERS =================

const escapeRegex = (str = "") => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// "Pizzas" -> "pizza", "Burgers" -> "burger" (simple plural stemming)
const stem = (t) => {
  if (t.length > 4 && t.endsWith("es")) return t.slice(0, -2);
  if (t.length > 3 && t.endsWith("s")) return t.slice(0, -1);
  return t;
};

// Valid number ho to number, warna undefined
const toNum = (v) => {
  if (v === undefined || v === null || String(v).trim() === "")
    return undefined;
  const n = Number(v);
  return Number.isNaN(n) ? undefined : n;
};

// Ek word ke liye 2 patterns:
// exact -> sahi spelling (zyada score)
// loose -> last char hata ke prefix match (typo / adhoora word: "pizzaa", "pizz")
const buildToken = (raw) => {
  const base = escapeRegex(stem(raw.toLowerCase()));
  const loose = base.length >= 5 ? base.slice(0, -1) : base;
  return { exact: base, loose };
};

// Score ka ek hissa: field mein regex mile to points do
const pts = (field, regex, points) => ({
  $cond: [
    {
      $regexMatch: {
        input: { $toString: { $ifNull: [field, ""] } },
        regex,
        options: "i",
      },
    },
    points,
    0,
  ],
});

// ================= ADVANCED SEARCH PRODUCTS =================
// GET /search?q=paneer pizza&category=snacks,pizza&minPrice=50&maxPrice=300
//            &maxPrepTime=20&match=any&sort=relevance&page=1&limit=12
//
// match=any (default) -> koi bhi word mile to product aayega, jyada match = upar
// match=all           -> saare words milne chahiye
// sort = relevance | price_asc | price_desc | newest | popular | prep_time

export const searchProducts = async (req, res) => {
  try {
    const {
      q = "",
      category,
      minPrice,
      maxPrice,
      maxPrepTime,
      match: matchMode = "any",
      sort = "relevance",
      page = 1,
      limit = 12,
    } = req.query;

    // ---------- Pagination ----------
    const pageNum = Math.max(parseInt(page) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit) || 12, 1), 50);
    const skip = (pageNum - 1) * limitNum;

    // ---------- Search words ----------
    const cleanQuery = String(q).trim().replace(/\s+/g, " ").slice(0, 100);
    const tokens = [
      ...new Set(cleanQuery.toLowerCase().split(" ").filter(Boolean)),
    ]
      .slice(0, 5)
      .map(buildToken);

    const fullPhrase = escapeRegex(cleanQuery.toLowerCase());

    // ---------- Match conditions ----------
    const conditions = [{ isAvailable: true }];

    if (tokens.length > 0) {
      const tokenConds = tokens.map((t) => ({
        $or: [
          { productName: { $regex: t.loose, $options: "i" } },
          { description: { $regex: t.loose, $options: "i" } },
          { category: { $regex: t.loose, $options: "i" } },
        ],
      }));
      conditions.push(
        matchMode === "all" ? { $and: tokenConds } : { $or: tokenConds },
      );
    }

    // Category filter: ek ya multiple (comma separated), exact + case-insensitive
    if (category && String(category).trim()) {
      const cats = String(category)
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean)
        .slice(0, 10)
        .map((c) => new RegExp(`^${escapeRegex(c)}$`, "i"));
      if (cats.length) conditions.push({ category: { $in: cats } });
    }

    // Price filter
    const min = toNum(minPrice);
    const max = toNum(maxPrice);
    if (min !== undefined || max !== undefined) {
      const price = {};
      if (min !== undefined) price.$gte = min;
      if (max !== undefined) price.$lte = max;
      conditions.push({ price });
    }

    // Preparation time filter
    const prep = toNum(maxPrepTime);
    if (prep !== undefined)
      conditions.push({ preparationTime: { $lte: prep } });

    // ---------- Relevance score ----------
    // Pura phrase name mein = +10 | name exact = 5 | name word-start = 3
    // name loose (typo) = 2 | category exact = 3, loose = 1 | description = 1
    const scoreParts = [];
    if (tokens.length > 0) {
      scoreParts.push(pts("$productName", fullPhrase, 10));
      for (const t of tokens) {
        scoreParts.push(
          pts("$productName", t.exact, 5),
          pts("$productName", `(^|\\s)${t.exact}`, 3),
          pts("$productName", t.loose, 2),
          pts("$category", t.exact, 3),
          pts("$category", t.loose, 1),
          pts("$description", t.exact, 1),
        );
      }
    }

    // ---------- Sorting ----------
    const sortOptions = {
      relevance:
        tokens.length > 0
          ? { score: -1, likesCount: -1, createdAt: -1, _id: 1 }
          : { likesCount: -1, createdAt: -1, _id: 1 },
      price_asc: { price: 1, _id: 1 },
      price_desc: { price: -1, _id: 1 },
      newest: { createdAt: -1, _id: 1 },
      popular: { likesCount: -1, createdAt: -1, _id: 1 },
      prep_time: { preparationTime: 1, _id: 1 },
    };
    const sortStage = sortOptions[sort] || sortOptions.relevance;

    // ---------- Pipeline ----------
    const pipeline = [
      { $match: { $and: conditions } },
      {
        $addFields: {
          score: scoreParts.length ? { $add: scoreParts } : 0,
          likesCount: { $size: { $ifNull: ["$likes", []] } },
        },
      },
      { $sort: sortStage },
      {
        $facet: {
          products: [
            { $skip: skip },
            { $limit: limitNum },
            { $project: { likes: 0, score: 0 } },
          ],
          total: [{ $count: "count" }],
          priceRange: [
            {
              $group: {
                _id: null,
                min: { $min: "$price" },
                max: { $max: "$price" },
              },
            },
          ],
          categories: [
            { $group: { _id: "$category", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
          ],
          prepTimeRange: [
            {
              $group: {
                _id: null,
                min: { $min: "$preparationTime" },
                max: { $max: "$preparationTime" },
              },
            },
          ],
        },
      },
    ];

    const [result] = await ProductModel.aggregate(pipeline);

    const total = result.total[0]?.count || 0;
    const totalPages = Math.ceil(total / limitNum);

    // ---------- Kuch na mile to popular products dikhao ----------
    let fallbackProducts = [];
    if (total === 0) {
      fallbackProducts = await ProductModel.aggregate([
        { $match: { isAvailable: true } },
        { $addFields: { likesCount: { $size: { $ifNull: ["$likes", []] } } } },
        { $sort: { likesCount: -1, createdAt: -1 } },
        { $limit: 6 },
        { $project: { likes: 0 } },
      ]);
    }

    return res.status(200).json({
      success: true,
      message: total > 0 ? "Products found" : "No products found",
      query: cleanQuery,
      totalProducts: total,
      products: result.products,
      fallbackProducts, // sirf tab bharta hai jab total 0 ho
      pagination: {
        page: pageNum,
        limit: limitNum,
        totalPages,
        hasNext: pageNum < totalPages,
        hasPrev: pageNum > 1,
      },
      filters: {
        priceRange: result.priceRange[0]
          ? { min: result.priceRange[0].min, max: result.priceRange[0].max }
          : null,
        prepTimeRange: result.prepTimeRange[0]
          ? {
              min: result.prepTimeRange[0].min,
              max: result.prepTimeRange[0].max,
            }
          : null,
        categories: result.categories.map((c) => ({
          name: c._id,
          count: c.count,
        })),
      },
    });
  } catch (error) {
    return serverError(res, error);
  }
};

// ================= SEARCH SUGGESTIONS (autocomplete) =================
// GET /search/suggestions?q=pi
// Pehle woh jo shuru se match ho, phir jo beech mein match ho

export const searchSuggestions = async (req, res) => {
  try {
    const q = String(req.query.q || "")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 50);

    if (!q) {
      return res
        .status(200)
        .json({ success: true, suggestions: [], categories: [] });
    }

    const safe = escapeRegex(q.toLowerCase());

    const [result] = await ProductModel.aggregate([
      {
        $match: {
          isAvailable: true,
          $or: [
            { productName: { $regex: safe, $options: "i" } },
            { category: { $regex: safe, $options: "i" } },
          ],
        },
      },
      {
        $addFields: {
          score: {
            $add: [
              pts("$productName", `^${safe}`, 5),
              pts("$productName", `(^|\\s)${safe}`, 3),
              pts("$productName", safe, 1),
              pts("$category", safe, 1),
            ],
          },
          likesCount: { $size: { $ifNull: ["$likes", []] } },
        },
      },
      { $sort: { score: -1, likesCount: -1 } },
      {
        $facet: {
          suggestions: [
            { $limit: 8 },
            { $project: { productName: 1, category: 1, image: 1, price: 1 } },
          ],
          categories: [
            { $match: { category: { $regex: safe, $options: "i" } } },
            { $group: { _id: "$category", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 3 },
          ],
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      suggestions: result.suggestions,
      categories: result.categories.map((c) => ({
        name: c._id,
        count: c.count,
      })),
    });
  } catch (error) {
    return serverError(res, error);
  }
};
