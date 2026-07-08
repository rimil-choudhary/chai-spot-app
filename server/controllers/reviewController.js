const Review = require("../models/Review");
const Shop = require("../models/Shop");
const User = require("../models/User");

// Add or Update Review
const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const shopId = req.params.shopId;
    const userId = req.user.id;

    // Check if review already exists
    let review = await Review.findOne({
      user: userId,
      shop: shopId,
    });

    if (review) {
      review.rating = rating;
      review.comment = comment;
      await review.save();
    } else {
      review = await Review.create({
        user: userId,
        shop: shopId,
        rating,
        comment,
      });

      // Reward points
      await User.findByIdAndUpdate(userId, {
        $inc: { points: 10 },
      });
    }

    // Update average rating
    const reviews = await Review.find({ shop: shopId });

    const avg =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await Shop.findByIdAndUpdate(shopId, {
      averageRating: avg,
    });

    res.status(200).json({
      success: true,
      message: "Review saved successfully",
      review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Reviews of a Shop
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      shop: req.params.shopId,
    }).populate("user", "name");

    res.json({
      success: true,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addReview,
  getReviews,
};
