const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

function toClientProduct(product) {
  return {
    id: String(product._id),
    name: product.name,
    cat: product.category,
    category: product.category,
    price: product.price,
    oldPrice: product.oldPrice,
    rating: product.rating,
    reviews: product.reviews,
    badge: product.badge,
    img: product.image,
    image: product.image,
    gallery: product.gallery,
    colors: product.colors,
    sizes: product.sizes,
    description: product.description,
    inStock: product.inStock
  };
}

router.get("/", async (req, res) => {
  const { category, search, minPrice, maxPrice, sort = "featured" } = req.query;
  const filter = {};

  if (category) {
    filter.category = category;
  }

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } }
    ];
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  let query = Product.find(filter);

  if (sort === "price-low") query = query.sort({ price: 1 });
  if (sort === "price-high") query = query.sort({ price: -1 });
  if (sort === "rating") query = query.sort({ rating: -1 });
  if (sort === "newest") query = query.sort({ createdAt: -1 });

  const products = await query.lean();
  return res.json({ products: products.map(toClientProduct) });
});

router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id).lean();
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json({ product: toClientProduct(product) });
});

module.exports = router;
