
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "Node.js application is running!",
        technology: "Express.js"
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
