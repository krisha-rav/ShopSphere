const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const productRoutes = require("./routes/productRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/products", productRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("ShopSphere Backend is Running!");
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });

// Start server
const PORT = process.env.PORT || 5600;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
