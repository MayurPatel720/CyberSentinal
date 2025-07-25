import React from "react";

const footerLinks = [
	{
		title: "Company",
		links: ["About Us", "Careers", "Blog", "Contact"],
	},
	{
		title: "Products",
		links: ["Features", "Pricing", "Integrations", "API"],
	},
	{
		title: "Resources",
		links: ["Docs", "Community", "Support", "FAQ"],
	},
	{
		title: "Legal",
		links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
	},
];

const Footer: React.FC = () => (
	<footer className="text-white mt-12">
		<div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-8">
			<div className="flex-1 min-w-[300px]">
				<h2 className="text-3xl mb-3 font-bold">CyberSentinal</h2>
				<p className="text-gray-300 text-base max-w-xs">
					Empowering your workflow with modern solutions. Join us to make your
					project shine.
				</p>
			</div>
			{footerLinks.map((section) => (
				<div key={section.title} className="flex-1 min-w-[160px]">
					<h4 className="mb-3 text-lg font-semibold text-white">
						{section.title}
					</h4>
					<ul className="list-none p-0 m-0">
						{section.links.map((link) => (
							<li key={link} className="mb-2">
								<a
									href="#"
									className="text-gray-300 text-base no-underline transition-colors hover:text-white"
								>
									{link}
								</a>
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
		<div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-sm">
			&copy; {new Date().getFullYear()} CyberSentinal. All rights reserved.
		</div>
	</footer>
);

export default Footer;
