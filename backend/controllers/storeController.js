import db from "../models/index.js";
import { Op } from "sequelize";

const { Store, Rating, User } = db;

// ✅ CREATE STORE (Admin assigns owner)
export const createStore = async (req, res) => {
  try {
    const { name, address, ownerId } = req.body;

    // 🔴 Validation
    if (!name || !address || !ownerId) {
      return res.status(400).json({
        message: "Name, address and ownerId are required",
      });
    }

    // 🔴 Check owner exists
    const owner = await User.findOne({
      where: { id: ownerId, role: "owner" },
    });

    if (!owner) {
      return res.status(400).json({
        message: "Invalid owner selected",
      });
    }

    const store = await Store.create({
      name,
      address,
      ownerId, // ✅ assign to selected owner (NOT admin)
    });

    res.status(201).json({
      message: "Store created successfully",
      store,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};



// ✅ GET STORES (Role-based)
export const getStores = async (req, res) => {
  try {
    const { name, address } = req.query;

    let filter = {};

    // 🔍 Search filters
    if (name) {
      filter.name = { [Op.iLike]: `%${name}%` };
    }

    if (address) {
      filter.address = { [Op.iLike]: `%${address}%` };
    }

    // 🔥 Owner sees ONLY their stores
    if (req.user.role === "owner") {
      filter.ownerId = req.user.id;
    }

    const stores = await Store.findAll({
      where: filter,
      include: [
        {
          model: Rating,
          attributes: ["rating", "userId"],
        },
      ],
    });

    // ✅ Calculate avg + user rating
    const result = stores.map((store) => {
      const ratings = store.Ratings;

      const avg =
        ratings.length > 0
          ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
          : 0;

      const userRating = ratings.find(
        (r) => r.userId === req.user.id
      );

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        avgRating: avg.toFixed(1),
        totalRatings: ratings.length,
        userRating: userRating ? userRating.rating : null,
      };
    });

    res.json({ stores: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};



// ✅ OWNER DASHBOARD
export const getOwnerDashboard = async (req, res) => {
  try {
    const stores = await Store.findAll({
      where: {
        ownerId: req.user.id,
      },
      include: [
        {
          model: Rating,
          attributes: ["rating"],
          include: [
            {
              model: User,
              attributes: ["id", "name", "email"],
            },
          ],
        },
      ],
    });

    const result = stores.map((store) => {
      const ratings = store.Ratings;

      const avg =
        ratings.length > 0
          ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
          : 0;

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        avgRating: avg.toFixed(1),
        totalRatings: ratings.length,
        users: ratings.map((r) => ({
          name: r.User?.name,
          email: r.User?.email,
          rating: r.rating,
        })),
      };
    });

    res.json({ stores: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};