const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// POST /foods
router.post("/", async (req, res) => {
  try {
    const { name, category, price, isAvailable } = req.body;
    const food = new Food({ name, category, price, isAvailable });
    await food.save();
    res.status(201).json(food);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /foods
router.get("/", async (req, res) => {
  const foods = await Food.find();
  res.json(foods);
});

// GET /foods/available
router.get("/available", async (req, res) => {
  const foods = await Food.find({ isAvailable: true });
  res.json(foods);
});

// GET /foods/:id
router.get("/:id", async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Not found" });
    res.json(food);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /foods/:id
router.put("/:id", async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!food) return res.status(404).json({ message: "Not found" });
    res.json(food);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /foods/:id
router.delete("/:id", async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
