const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema({
	url: String,
	riskScore: Number,
	warning: String,
	whoisData: Object,
	createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Analysis", analysisSchema);
