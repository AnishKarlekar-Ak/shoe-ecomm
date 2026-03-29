const { connectDb } = require("../config/db");
const { mongoUri } = require("../config/env");
const Product = require("../models/Product");
const seedProducts = require("../data/products");

async function seed() {
  await connectDb(mongoUri);
  await Product.deleteMany({});
  await Product.insertMany(seedProducts);
  console.log(`Seeded ${seedProducts.length} products`);
  process.exit(0);
}

seed().catch((error) => {
  console.error("Seeding failed", error);
  process.exit(1);
});
