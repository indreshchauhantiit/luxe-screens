const express = require("express");

const router = express.Router();

router.post("/validate", async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        valid: false,
        message: "Coupon code is required",
      });
    }

    const coupons = {
      LUXE10: 10,
      LUXE20: 20,
      LUXE25: 25,
    };

    const discount = coupons[code.toUpperCase()];

    if (!discount) {
      return res.json({
        valid: false,
        discount: 0,
        message: "Invalid coupon code",
      });
    }

    res.json({
      valid: true,
      discount,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      valid: false,
      message: "Coupon validation failed",
    });
  }
});

module.exports = router;