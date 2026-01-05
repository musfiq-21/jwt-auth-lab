// server.js

const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const users = require("./users");
const { authenticateToken, authorizeRole } = require("./authMiddleware");

const app = express();
app.use(express.json());

const SECRET_KEY = "whyrug";

// Login Route
app.post("/login", (req, res) => {
  // 1. Extract username and password from req.body
  const { username, password } = req.body;

  // 2. Find the user from the users array
  const user = users.find(u => u.username === username);

  // 3. If user not found, return 401
  if (!user) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  // 4. Compare password using bcrypt.compareSync
  const isPasswordValid = bcrypt.compareSync(password, user.password);

  // 5. If password invalid, return 401
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  // 6. Generate JWT token with userId and role
  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role
    },
    process.env.JWT_SECRET || SECRET_KEY, // 7. Set secret key
    { expiresIn: "1h" } // 7. Set token expiry to 1 hour
  );

  // 8. Return token in JSON response
  res.json({
    message: "Login successful",
    token: token
  });
});

// Protected Profile Route
app.get("/profile", authenticateToken, (req, res) => {
  // 1. Access decoded token data from req.user
  // 2. Return userId and role in response
  res.json({
    message: "Profile accessed successfully",
    userId: req.user.userId,
    role: req.user.role
  });
});

// Admin-only route using authorizeRole
app.get("/admin", authenticateToken, authorizeRole("admin"), (req, res) => {
  res.json({
    message: "Welcome to admin panel",
    adminAccess: true
  });
});


// Student-only route
app.get("/student", authenticateToken, authorizeRole("student"), (req, res) => {
  res.json({
    message: "student dashboard",
    data: "sensitive student data"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});