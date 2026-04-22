export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    // check if user exists
    if (!req.user) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    // check role
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied for role: ${req.user.role}`,
      });
    }

    next();
  };
};