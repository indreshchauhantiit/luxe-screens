const express = require("express");
const prisma = require("../prisma");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      theaterId,
      slotId,
      date,
      guests,
      name,
      phone,
      email,
      occasion,
      total,
    } = req.body;

    if (
      !theaterId ||
      !slotId ||
      !date ||
      !guests ||
      !name ||
      !phone ||
      !email ||
      !occasion
    ) {
      return res.status(400).json({
        success: false,
        message: "All required booking fields are required",
      });
    }

    const theater = await prisma.theater.findUnique({
      where: {
        id: Number(theaterId),
      },
    });

    if (!theater) {
      return res.status(404).json({
        success: false,
        message: "Theatre not found",
      });
    }

    const slot = await prisma.slot.findUnique({
      where: {
        id: Number(slotId),
      },
    });

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: "Slot not found",
      });
    }

    if (slot.status !== "AVAILABLE") {
      return res.status(400).json({
        success: false,
        message: "This slot is not available",
      });
    }

    const booking = await prisma.booking.create({
      data: {
        theaterId: Number(theaterId),
        date: new Date(date),
        guests: Number(guests),
        name,
        phone,
        email,
        occasion,
        total: Number(total),
        paymentStatus: "PENDING",
      },
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Booking creation failed",
    });
  }
});

module.exports = router;