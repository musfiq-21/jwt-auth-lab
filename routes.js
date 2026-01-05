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
