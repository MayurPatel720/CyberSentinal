const Page2 = () => {
	const features = [
		{
			title: "Fast Performance",
			description: "Lightning-quick load times and smooth interactions",
			icon: "⚡",
		},
		{
			title: "Responsive Design",
			description: "Perfectly adapted for all screen sizes",
			icon: "📱",
		},
		{
			title: "Secure",
			description: "Built with security best practices in mind",
			icon: "🔒",
		},
		{
			title: "Easy Integration",
			description: "Seamlessly connects with existing systems",
			icon: "🔄",
		},
	];

	return (
		<div className="min-h-screen text-white py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-7xl mx-auto">
				<div className="text-center">
					<h2 className="text-3xl font-bold  sm:text-4xl">
						Available Features
					</h2>
					<p className="mt-4 text-lg ">
						Everything you need to know about our platform
					</p>
				</div>

				<div className="mt-16 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
					{features.map((feature, index) => (
						<div
							key={index}
							className="relative p-6  rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
						>
							<div className="text-4xl mb-4">{feature.icon}</div>
							<h3 className="text-xl font-semibold  mb-2">{feature.title}</h3>
							<p className="">{feature.description}</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default Page2;
