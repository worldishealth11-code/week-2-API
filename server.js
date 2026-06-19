const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

// Custom middleware
app.use((req, res, next) => {
    console.log(`${req.method} request for ${req.url}`);
    next();
});

// GET /
app.get("/", (req, res) => {
    res.send("My Week 2 API!");
});

// POST /User
app.post("/User", (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: "Name and email are required" });
    }
    res.json({ message: `Hello, ${name}!` });
});

// GET /User/:id
app.get("/User/:id", (req, res) => {
    res.send(`User ID: ${req.params.id} profile`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
   