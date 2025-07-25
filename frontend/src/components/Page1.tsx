import illustration from "../assets/illust.png";

const Page1 = () => {
	return (
		<div className="min-h-screen  text-white">
			<div className="container mx-auto flex flex-wrap items-center justify-between px-8 py-16">
				{/* Left section */}
				<div className="w-full lg:w-1/2 space-y-6">
					<p className="text-blue-400 uppercase tracking-widest text-sm font-semibold">
						Join the revolution
					</p>
					<h1 className="text-6xl font-extrabold leading-tight text-white drop-shadow-md">
						CyberSentinal
					</h1>
					<p className="text-gray-300 text-lg max-w-md leading-relaxed">
						The ultimate cyber-security suite for the remote era. <br />
						Simple, effective, and powered by cutting-edge AI.
					</p>
					<div className="flex flex-wrap gap-4 mt-6">
						<button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl font-semibold shadow-lg text-white">
							Sign Up Now
						</button>
						<button className="border border-blue-400 text-blue-400 hover:bg-blue-800 hover:text-white px-6 py-3 rounded-xl font-semibold transition">
							Read More
						</button>
					</div>
				</div>

				{/* Right section */}
				<div className="w-full lg:w-1/2 mt-12 lg:mt-0 flex justify-center">
					<img
						src={illustration}
						alt="Cyber security illustration"
						className="max-w-[520px] w-full h-auto drop-shadow-[0_15px_40px_rgba(0,0,0,0.35)]"
					/>
				</div>
			</div>
		</div>
	);
};

export default Page1;
