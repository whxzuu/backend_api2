const express = require("express");
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const authRouter = express.Router();
const jwt = require("jsonwebtoken");

// Middleware to parse JSON bodies

// signup api endpoint for user registration
authRouter.post("/api/signup", async (req, res) => {
  try {
    const { fullName, email, password, state, city, birthDate } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ msg: "Email already exists" });
    } else {
      // Hash the password before saving
      const salt = await bcrypt.genSalt(10);
      // hash the password using the generated salt
      const hashedPassword = await bcrypt.hash(password, salt);
      // create a new user with the hashed password
      let user = new User({ fullName, email, password: hashedPassword, state, city, birthDate });
      user = await user.save();
      res.json({ user });
    }
  } catch (e) {
    res.status(500).json({ error: e.msg });
  }
});

// signin api endpoint for user login
authRouter.post("/api/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    const findUser = await User.findOne({ email });
    if (!findUser) {
      return res.status(400).json({ msg: "User not found with this email" });
    } else {
      // User found, proceed with password comparison
      const isMatch = await bcrypt.compare(password, findUser.password);

      if (!isMatch) {
        return res.status(400).json({ msg: "Incorrect password" });
      } else {
        // Passwords match, user is authenticated
        const token = jwt.sign({ id: findUser._id }, "PasswordSecretKey");
        // remove sensitive information before sending the user object
        const { password, ...userWithoutPassword } = findUser._doc;
        // send the response with the user object excluding the password
        res.json({ token, ...userWithoutPassword });
      }
    }
  } catch (e) {
    res.status(500).json({ error: e.msg });
  }
});

module.exports = authRouter;
