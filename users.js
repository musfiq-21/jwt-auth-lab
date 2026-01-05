// users.js

const bcrypt = require("bcryptjs");

// TODO:
// 1. Create an array of user objects
// 2. Each user should have:
//    - id
//    - username
//    - password (hashed using bcrypt)
//    - role (e.g., "admin", "student")
// 3. Use bcrypt.hashSync(password, saltRounds) for hashing

const users = [
  // Example structure:
    {
        id: 1,
        username: "musfiq",
        password: bcrypt.hashSync("admin123", 10),
        role: "admin"
    },
    {
    id: 2,
    username: "murad",
    password: bcrypt.hashSync("admin123", 10),
    role: "admin"
  },
    {
    id: 3,
    username: "udoy",
    password: bcrypt.hashSync("admin123", 10),
    role: "student"
  },
    {
    id: 4,
    username: "ratul",
    password: bcrypt.hashSync("admin123", 10),
    role: "student"
  }
];

module.exports = users;
