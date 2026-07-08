const User = require("../models/User");
const Redemption = require("../models/Redemption");

const redeemCoupon = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Minimum 50 points required
    if (user.points < 50) {
      return res.status(400).json({
        success: false,
        message: "Not enough points",
      });
    }

    // Deduct points
    user.points -= 50;
    await user.save();

    // Generate coupon code
    const couponCode =
      "CHAI-" + Math.random().toString(36).substring(2, 8).toUpperCase();

    const redemption = await Redemption.create({
      user: userId,
      coupon: couponCode,
      pointsUsed: 50,
    });

    res.status(200).json({
      success: true,
      message: "Coupon redeemed successfully",
      coupon: redemption.coupon,
      remainingPoints: user.points,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyRedemptions = async (req, res) => {
  try {
    const redemptions = await Redemption.find({
      user: req.user.id,
    });

    res.json({
      success: true,
      data: redemptions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  redeemCoupon,
  getMyRedemptions,
};