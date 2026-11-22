const express = require("express");
const {
  getCurrentUser,
  registerUser,
  loginUser,
  userLogout,
} = require("../controllers/userController");
const { auth } = require("../middleware/auth");
const router = express.Router();

router.get("/profile", auth, getCurrentUser);
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", userLogout);

module.exports = router;
