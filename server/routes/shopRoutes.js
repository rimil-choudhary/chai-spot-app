const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const {
  addShop,
  getAllShops,
  getShopById,
} = require("../controllers/shopController");

// Add a new shop (Protected)
router.post("/", auth, addShop);

// Get all shops
router.get("/", getAllShops);

// Get shop by ID
router.get("/:id", getShopById);

module.exports = router;