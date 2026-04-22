import db from "../models/index.js";
const { Rating, Store } = db;

// ✅ GET RATINGS
export const getRatings = async (req, res) => {
  try {
    const ratings = await Rating.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Store,
          attributes: ["id", "name", "address"],
        },
      ],
    });

    res.json({ ratings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch ratings" });
  }
};

// ✅ ADD / UPDATE
export const addRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    if (!storeId || !rating) {
      return res.status(400).json({
        message: "StoreId and rating are required",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5",
      });
    }

    let existing = await Rating.findOne({
      where: {
        userId: req.user.id,
        storeId,
      },
    });

    if (existing) {
      existing.rating = rating;
      await existing.save();

      return res.json({
        message: "Rating updated",
        rating: existing,
      });
    }

    const newRating = await Rating.create({
      userId: req.user.id,
      storeId,
      rating,
    });

    res.status(201).json({
      message: "Rating added",
      rating: newRating,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};