export const getUsers = async (req, res) => {
  try {
    const { role } = req.query;

    const users = await User.findAll({
      where: role ? { role } : {},
    });

    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};