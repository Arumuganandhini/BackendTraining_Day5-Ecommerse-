const express = require("express");
const Product = require("../models/product");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();


// ================= USER & ADMIN – GET ALL PRODUCTS =================
router.get("/", auth, async (req, res) => {
    const products = await Product.find();
    res.json(products);
});


// ================= ADMIN – ADD PRODUCT =================
router.post("/", auth, admin, async (req, res) => {
    const { name, price, description } = req.body;

    const product = new Product({
        name,
        price,
        description
    });

    await product.save();
    res.json({ message: "Product added successfully" });
});


// ================= ADMIN – UPDATE PRODUCT =================
router.put("/:id", auth, admin, async (req, res) => {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Product updated successfully" });
});


// ================= ADMIN – DELETE PRODUCT =================
router.delete("/:id", auth, admin, async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
});

module.exports = router;
