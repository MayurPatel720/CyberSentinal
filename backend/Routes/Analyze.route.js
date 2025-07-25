const express = require("express");
const whois = require("whois");
const { LogisticRegression } = require("ml-logistic-regression");
const Analysis = require("../Model/Analyze"); // Import schema
const router = express.Router();

router.post("/", async (req, res, next) => {
	let { url } = req.body;
	if (!url) return res.status(400).json({ error: "URL is required" });

	// Sanitize URL: Add protocol if missing
	try {
		if (!url.match(/^https?:\/\//)) {
			url = `https://${url}`;
		}
		new URL(url); // Validate URL format
	} catch (err) {
		return res.status(400).json({ error: "Invalid URL format" });
	}

	try {
		// Heuristic checks
		const isIP = (url) => {
			try {
				const hostname = new URL(url).hostname;
				return /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(hostname);
			} catch {
				return false;
			}
		};
		const hasSuspiciousChars = (url) => /[-_]{2,}|@|\.\./.test(url);
		const getUrlFeatures = (url) => ({
			length: url.length,
			specialChars: hasSuspiciousChars(url) ? 1 : 0,
			isIP: isIP(url) ? 1 : 0,
		});

		const features = getUrlFeatures(url);
		const riskScore = Math.min(
			100,
			features.length * 0.5 + features.specialChars * 30 + features.isIP * 40
		);

		// Simulated ML model (Logistic Regression)
		const mockModel = new LogisticRegression({
			numSteps: 100,
			learningRate: 0.1,
		});
		const X = [
			[50, 0, 0],
			[100, 1, 1],
			[30, 0, 0],
			[150, 1, 1],
		];
		const y = [0, 1, 0, 1]; // 0: legit, 1: phishing
		mockModel.train(X, y);
		const prediction = mockModel.predict([Object.values(features)])[0];
		const warning = prediction === 1 ? "High risk of phishing" : "Low risk";

		// WHOIS lookup
		let whoisData = null;
		try {
			const whoisResult = await new Promise((resolve, reject) => {
				whois.lookup(new URL(url).hostname, (err, data) => {
					if (err) reject(err);
					resolve(data);
				});
			});
			whoisData = whoisResult.split("\n").reduce((acc, line) => {
				const [key, value] = line.split(":").map((s) => s.trim());
				if (key && value) acc[key] = value;
				return acc;
			}, {});
		} catch (err) {
			console.error("WHOIS error:", err);
		}

		// Save to MongoDB
		const analysis = new Analysis({
			url,
			riskScore,
			warning,
			whoisData: whoisData || {},
		});
		await analysis.save();

		res.json({ riskScore, warning, whoisData });
	} catch (err) {
		next(err);
	}
});

module.exports = router;
