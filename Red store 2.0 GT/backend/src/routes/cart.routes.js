const express = require("express");
const { requireAuth } = require("../middleware/auth");
const User = require("../models/User");
const Product = require("../models/Product");

const router = express.Router();

function toClientItem(item) {
  const product = item.product;
  return {
    key: `${product._id}-${item.size || ""}-${item.color || ""}`,
    id: String(product._id),
    name: product.name,
    price: product.price,
    img: product.image,
    cat: product.category,
    size: item.size || "",
    color: item.color || "",
    qty: item.qty,
    inStock: product.inStock
  };
}

router.get("/", requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id).populate("cart.product");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const items = user.cart
    .filter((entry) => Boolean(entry.product))
    .map((entry) => toClientItem(entry));

  return res.json({ items });
});

router.post("/items", requireAuth, async (req, res) => {
  const { productId, qty = 1, size = "", color = "" } = req.body || {};

  if (!productId) {
    return res.status(400).json({ message: "productId is required" });
  }

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const existing = user.cart.find(
    (entry) =>
      String(entry.product) === String(product._id) &&
      (entry.size || "") === (size || "") &&
      (entry.color || "") === (color || "")
  );

  if (existing) {
    existing.qty += Number(qty) || 1;
  } else {
    user.cart.push({
      product: product._id,
      qty: Math.max(1, Number(qty) || 1),
      size,
      color
    });
  }

  await user.save();
  const populated = await user.populate("cart.product");
  const items = populated.cart.filter((entry) => Boolean(entry.product)).map((entry) => toClientItem(entry));

  return res.status(201).json({ items });
});

router.patch("/items", requireAuth, async (req, res) => {
  const { productId, size = "", color = "", qty } = req.body || {};

  if (!productId || typeof qty !== "number") {
    return res.status(400).json({ message: "productId and qty are required" });
  }

  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const item = user.cart.find(
    (entry) =>
      String(entry.product) === String(productId) &&
      (entry.size || "") === (size || "") &&
      (entry.color || "") === (color || "")
  );

  if (!item) {
    return res.status(404).json({ message: "Cart item not found" });
  }

  item.qty = Math.max(1, qty);
  await user.save();
  const populated = await user.populate("cart.product");
  const items = populated.cart.filter((entry) => Boolean(entry.product)).map((entry) => toClientItem(entry));

  return res.json({ items });
});

router.delete("/items", requireAuth, async (req, res) => {
  const { productId, size = "", color = "" } = req.body || {};

  if (!productId) {
    return res.status(400).json({ message: "productId is required" });
  }

  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.cart = user.cart.filter(
    (entry) =>
      !(
        String(entry.product) === String(productId) &&
        (entry.size || "") === (size || "") &&
        (entry.color || "") === (color || "")
      )
  );

  await user.save();
  const populated = await user.populate("cart.product");
  const items = populated.cart.filter((entry) => Boolean(entry.product)).map((entry) => toClientItem(entry));

  return res.json({ items });
});

router.delete("/clear", requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.cart = [];
  await user.save();

  return res.json({ items: [] });
});

module.exports = router;
