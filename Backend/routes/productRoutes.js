
const express = require("express");
const router = express.Router();

const Product = require("../model/product.js");

// Get all products
router.get("/", async (req, res) => {

    try {

        const products = await Product.find();

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching products"
        });

    }

});

// Add a product
router.post("/", async (req, res) => {

    try {

        const newProduct = new Product(req.body);

        await newProduct.save();

        res.status(201).json(newProduct);

    } catch (error) {

        res.status(500).json({
            message: "Error adding product"
        });

    }

});

module.exports = router;
