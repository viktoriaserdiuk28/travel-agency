const pool = require("../db/db");
const { generateToken } = require("../utils/generateToken");
const bcrypt = require("bcrypt");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "Lax",
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
};

async function registerUser(req, res) {
  const { first_name, last_name, email, password, date_of_birth } = req.body;
  try {
    if (!first_name || !last_name || !email || !password) {
      return res.status(400).json({
        message:
          "The first name, last name, email, and password fields must be filled in",
      });
    }
    const userExist = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (userExist.rows.length > 0) {
      return res
        .status(400)
        .json({ message: "A user with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await pool.query(
      "INSERT INTO users (first_name, last_name, email, password_hash, date_of_birth, role) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, first_name, last_name, email, date_of_birth",
      [first_name, last_name, email, hashedPassword, date_of_birth, "user"],
    );

    const token = generateToken(newUser.rows[0].id);
    res.cookie("token", token, cookieOptions);
    res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    if (err.code === "23505") {
      return res
        .status(400)
        .json({ message: "A user with this email already exists" });
    }
    console.error("registerUser error: ", err);
    res.status(500).send();
  }
}

async function loginUser(req, res) {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: "All fields must be filled in" });
    }

    const existedUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );
    if (existedUser.rows.length === 0) {
      return res.status(400).json({ message: "This user does not exist" });
    }

    const isMatch = await bcrypt.compare(
      password,
      existedUser.rows[0].password_hash,
    );

    if (!isMatch) {
      return res.status(400).json({ message: "Password entered incorrectly" });
    }

    const token = generateToken(existedUser.rows[0].id);

    res.cookie("token", token, cookieOptions);
    res.status(200).json({ message: "Login successful" });
  } catch (err) {
    console.error("loginUser error: ", err);
    res.status(500).send();
  }
}

async function userLogout(req, res) {
  try {
    // res.cookie("token", "", { ...cookieOptions, maxAge: 1 });
    res.clearCookie("token", cookieOptions);
    res.json({ message: "Logged out successfully" });
  } catch (err) {
    console.error("userLogout error: ", err);
    res.status(500).send();
  }
}

function getCurrentUser(req, res) {
  res.json(req.user);
}

module.exports = { getCurrentUser, loginUser, registerUser, userLogout };
