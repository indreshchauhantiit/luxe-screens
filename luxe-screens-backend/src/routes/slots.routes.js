const express = require("express");
const prisma = require("../prisma");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { date, theaterId } = req.query;

    if (!date || !theaterId) {
      return res.status(400).json({
        message: "Date and theatre are required",
      });
    }

    const slots = await prisma.slot.findMany({
      where: {
        theaterId: Number(theaterId),
        status: "AVAILABLE",
      },
      orderBy: {
        time: "asc",
      },
    });

    res.json({
      success: true,
      date,
      theaterId: Number(theaterId),
      slots,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch slots",
    });
  }
});

module.exports = router;