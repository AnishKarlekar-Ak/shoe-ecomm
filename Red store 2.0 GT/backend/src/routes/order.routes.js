const express = require("express");
const { requireAuth } = require("../middleware/auth");
const User = require("../models/User");
const Order = require("../models/Order");

const router = express.Router();

router.get("/my", requireAuth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).lean();
  return res.json({
    orders: orders.map((order) => ({
      id: String(order._id),
      date: order.createdAt,
      items: order.items,
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      status: order.status,
      paymentMethod: order.paymentMethod,
      shippingAddress: order.shippingAddress
    }))
  });
});

router.post("/checkout", requireAuth, async (req, res) => {
  const { shippingAddress, paymentMethod = "cod" } = req.body || {};

  if (!shippingAddress || !shippingAddress.name || !shippingAddress.address) {
    return res.status(400).json({ message: "Shipping address is required" });
  }

  const user = await User.findById(req.user.id).populate("cart.product");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const validItems = user.cart.filter((item) => Boolean(item.product));
  if (validItems.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const items = validItems.map((item) => ({
    product: item.product._id,
    name: item.product.name,
    image: item.product.image,
    price: item.product.price,
    qty: item.qty,
    size: item.size || "",
    color: item.color || ""
  }));

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 1499 ? 0 : 149;
  const total = subtotal + shipping;

  const order = await Order.create({
    user: user._id,
    items,
    subtotal,
    shipping,
    total,
    paymentMethod,
    shippingAddress,
    status: "Placed"
  });

  user.cart = [];
  await user.save();

  return res.status(201).json({
    order: {
      id: String(order._id),
      date: order.createdAt,
      items: order.items,
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      status: order.status
    }
  });
});

module.exports = router;
