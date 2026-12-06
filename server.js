
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Test API route
app.get("/api/status", (req, res) => {
    res.json({
        project: "CyberShield Log Analyzer",
        status: "Running",
        message: "Security monitoring server is active"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`CyberShield server running at http://localhost:${PORT}`);
});
