require("dotenv").config({ path: "./.env" });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const analyzeRouter = require("./Routes/Analyze.route");

const app = express();

// CORS configuration
app.use(
	cors({
		origin: "http://localhost:5173",
		methods: ["GET", "POST"],
		credentials: true,
	})
);

// Body parsing middleware
app.use(express.json());

// API routes
app.use("/api/analyze", analyzeRouter);

// Serve React app for /web route
app.use("/web", express.static(path.join(__dirname, "../client/build")));
app.get("/web", (req, res) => {
	res.sendFile(path.join(__dirname, "../client/build/index.html"));
});

// Connect to MongoDB
mongoose
	.connect(process.env.MONGO_URI, {
		useNewUrlParser: true,
		useUnifiedTopology: true,
	})
	.then(() => console.log("✅ MongoDB connected"))
	.catch((err) => {
		console.error("MongoDB connection error:", err);
		process.exit(1);
	});

// Health check route
app.get("/healthcheck", (req, res) => {
	res.status(200).json({
		status: "ok",
		timestamp: new Date().toISOString(),
		uptime: process.uptime(),
	});
});

// 404 handler
app.use("*", (req, res) => {
	res.status(404).json({ message: "Route not found" });
});

// Error handling middleware
app.use((err, req, res, next) => {
	const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
	console.error("Error:", {
		message: err.message,
		stack: process.env.NODE_ENV === "production" ? null : err.stack,
		url: req.url,
		method: req.method,
		timestamp: new Date().toISOString(),
	});
	res.status(statusCode).json({
		message: err.message,
		stack: process.env.NODE_ENV === "production" ? null : err.stack,
	});
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
	console.log(`✅ Server running on port ${PORT}`);
	console.log(`🔗 Health check: http://localhost:${PORT}/healthcheck`);
});
