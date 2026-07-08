const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const {
  addReview,
  getReviews,
} = require("../controllers/reviewController");

// Add or Update Review
router.post("/:shopId", auth, addReview);

// Get Reviews of a Shop
router.get("/:shopId", getReviews);

module.exports = router;