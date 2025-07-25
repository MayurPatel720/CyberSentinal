import { useState } from "react";

const WebsiteCheck = () => {
	const [url, setUrl] = useState("");
	type AnalysisResult = {
		riskScore: number;
		warning: string;
		whoisData?: Record<string, any>;
	};

	const [result, setResult] = useState<AnalysisResult | null>(null);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const handleAnalyze = async (e) => {
		e.preventDefault();
		setError("");
		setResult(null);
		setLoading(true);

		// Sanitize URL on client side
		let formattedUrl = url.trim();
		if (!formattedUrl.match(/^https?:\/\//)) {
			formattedUrl = `https://${formattedUrl}`;
		}

		try {
			const response = await fetch("http://localhost:3000/api/analyze", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ url: formattedUrl }),
			});
			const data = await response.json();
			if (response.ok) {
				setResult(data);
			} else {
				setError(data.error || "Failed to analyze URL");
			}
		} catch (err) {
			setError("An error occurred while analyzing the URL");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center font-poppins">
			<div className="max-w-lg w-full mx-4 p-6 bg-white/10 backdrop-blur-md rounded-lg shadow-lg text-white">
				<h1 className="text-2xl font-semibold text-center mb-6">
					URL and Phishing Analyzer
				</h1>
				<form onSubmit={handleAnalyze} className="space-y-4">
					<input
						type="text"
						value={url}
						onChange={(e) => setUrl(e.target.value)}
						placeholder="Enter URL to analyze (e.g., https://example.com)"
						className="w-full p-3 bg-white/20 text-white placeholder-gray-300 border border-white/50 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
						disabled={loading}
					/>
					<button
						type="submit"
						className={`w-full p-3 rounded text-white font-medium transition-colors ${
							loading
								? "bg-gray-500 cursor-not-allowed"
								: "bg-blue-600 hover:bg-blue-800"
						}`}
						disabled={loading}
					>
						{loading ? "Analyzing..." : "Analyze URL"}
					</button>
				</form>
				{error && (
					<p className="text-red-400 text-sm mt-4 text-center">{error}</p>
				)}
				{result && (
					<div className="mt-6">
						<h2 className="text-xl font-semibold mb-4">Analysis Result</h2>
						<p className="mb-2">
							<strong>Risk Score:</strong> {result.riskScore}%
						</p>
						<p className="mb-2">
							<strong>Warning:</strong> {result.warning}
						</p>
						<h3 className="text-lg font-medium mt-4 mb-2">WHOIS Data</h3>
						<pre className="bg-black/30 p-4 rounded text-sm max-h-80 overflow-y-auto">
							{result.whoisData && Object.keys(result.whoisData).length > 0
								? JSON.stringify(result.whoisData, null, 2)
								: "No WHOIS data available"}
						</pre>
					</div>
				)}
			</div>
		</div>
	);
};

export default WebsiteCheck;
