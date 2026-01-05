// authMiddleware.js

const jwt = require("jsonwebtoken");

const SECRET_KEY = "whyrug";

function authenticateToken(req, res, next) {

  // 1. Read Authorization header
  const authHeader = req.headers["authorization"];

  // 2. Extract token from "Bearer <token>"
  const token = authHeader && authHeader.split(" ")[1];

  // 3. If token missing, return 401
  if (!token) {
    return res.status(401).json({
      message: "Access token required"
    });
  }

  // 4. Verify token using jwt.verify
  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    // 5. If invalid or expired, return 403
    if (err) {
      return res.status(403).json({
        message: "Invalid or expired token"
      });
    }

    // 6. Attach decoded payload to req.user
    req.user = decoded;

    // 7. Call next()
    next();
  });
}
// Example authorization middleware
function authorizeRole(requiredRole) {
  return (req, res, next) => {
    // Compare req.user.role with requiredRole
    if (req.user.role !== requiredRole) {
      // Return 403 if not authorized
      return res.status(403).json({
        message: `Access denied. ${requiredRole} role required.`
      });
    }

    // Call next() if authorized
    next();
  };
}
module.exports = {authenticateToken, authorizeRole};