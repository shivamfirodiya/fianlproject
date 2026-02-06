const router = require("express").Router();
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

/* REGISTER */
router.post("/register", async (req, res) => {
    try {
        const user = await User.create(req.body);

        res.json({ message: "User registered" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/* LOGIN */
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.matchPassword(email, password);

        if (!user)
            return res.status(401).json({ message: "Invalid credentials" });

        const token = jwt.sign(
            { _id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ token });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
