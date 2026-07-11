
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.json({
        message: "Hello FlyRank!"
    });
});

app.get("/about", (req, res) => {
    res.json({
        name: "Anshika Mishra",
        internship: "Backend AI Engineering"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});