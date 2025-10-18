const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET_KEY;

const verifyAdminToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];
  console.log("Authorization header:", req.headers["authorization"]);

  if (!token) {
    return res
      .status(401)
      .json({ message: "Access Denied: No token provided" });
  }
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      if (err.name === "TokenExpiredError") {
        return res
          .status(401)
          .json({ message: "Session expired. Please log in again." });
      }
      console.error("JWT verification error:", err.message);

      return res.status(403).json({ message: "Access Denied: Invalid token" });
    }

    // ✅ Now check role *after* successful verification
    if (user.role !== "admin") {
      return res.status(403).json({ message: "Access Denied: Admins only" });
    }

    req.user = user;
    next();
  });
};

module.exports = verifyAdminToken;
