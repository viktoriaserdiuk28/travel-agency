const jwt = require("jsonwebtoken");
const pool = require("../db/db");

async function auth(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await pool.query(
      "SELECT id , first_name, last_name, date_of_birth, email FROM users WHERE id = $1",
      [decoded.id],
    );

    if (user.rows.length === 0) {
      return res
        .status(401)
        .json({ message: "Not authorized, user not found" });
    }

    req.user = user.rows[0];
    next();
  } catch (err) {
    console.error("auth error: ", err);
    res.status(500).send();
  }
}

module.exports = { auth };
