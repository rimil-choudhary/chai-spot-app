const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const {
  redeemCoupon,
  getMyRedemptions,
} = require("../controllers/redemptionController");

router.post("/redeem", auth, redeemCoupon);
router.get("/my", auth, getMyRedemptions);

module.exports = router;