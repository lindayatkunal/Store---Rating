import db from "../models/index.js";

const { User, Store, Rating } = db;

export const getAdminStats = async (req, res) => {
  try {
    const users = await User.count();
    const stores = await Store.count();
    const ratings = await Rating.count();

    res.json({
      users,
      stores,
      ratings,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};