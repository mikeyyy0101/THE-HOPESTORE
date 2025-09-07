import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());

// ✅ Connect to MongoDB with your DB name
mongoose
  .connect("mongodb://localhost:27017/nachidb", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected to nachidb"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Define Product Schema
const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
});

const Product = mongoose.model("Product", ProductSchema);

// ✅ API Route - Fetch products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// ✅ Run server
app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));
