const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// Product Model
const Product = require("./models/Product");

// 🔥 SEED FUNCTION (Auto insert products)
const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();

    if (count === 0) {
      await Product.insertMany([
        {
          name: "Running Shoes",
          price: 1999,
          image: "https://via.placeholder.com/200",
          description: "Comfortable running shoes"
        },
        {
          name: "Smart Watch",
          price: 3499,
          image: "https://via.placeholder.com/200",
          description: "Track your fitness easily"
        },
        {
          name: "Bluetooth Headphones",
          price: 1499,
          image: "https://via.placeholder.com/200",
          description: "High quality sound"
        },
        {
          name: "Laptop Bag",
          price: 999,
          image: "https://via.placeholder.com/200",
          description: "Durable and stylish"
        },
        {
          name: "Gaming Mouse",
          price: 799,
          image: "https://via.placeholder.com/200",
          description: "Precision gaming control"
        },
        {
          name: "Keyboard",
          price: 1299,
          image: "https://via.placeholder.com/200",
          description: "Mechanical keyboard"
        },
        {
          name: "Sunglasses",
          price: 599,
          image: "https://via.placeholder.com/200",
          description: "Stylish UV protection"
        },
        {
          name: "Backpack",
          price: 1199,
          image: "https://via.placeholder.com/200",
          description: "Perfect for travel"
        },
        {
          name: "Water Bottle",
          price: 299,
          image: "https://via.placeholder.com/200",
          description: "Stay hydrated"
        },
        {
          name: "Mobile Stand",
          price: 199,
          image: "https://via.placeholder.com/200",
          description: "Adjustable phone stand"
        }
      ]);

      console.log("✅ Sample Products Inserted");
    } else {
      console.log("ℹ Products already exist");
    }
  } catch (error) {
    console.error(error);
  }
};

// DB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    seedProducts(); // 👈 auto insert data
  })
  .catch(err => console.log(err));

// Test Route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));