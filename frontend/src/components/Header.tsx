import logo from "../assets/logo.png";

const Header = () => {
	return (
		<>
			<div className="container flex justify-between items-center">
				<div className="flex items-center">
					<img className="h-10 w-10" src={logo} alt="logo" />
					<h1 className="text-2xl text-white font-bold">CyberSentinal</h1>
				</div>
				<div className="second flex items-center gap-6 mr-4">
					<div className="flex text-white text-lg font-bold items-center gap-6">
						<a href="/" className=" hover:underline">
							Home
						</a>
						<a href="/about" className=" hover:underline">
							About
						</a>
						<a href="/about" className=" hover:underline">
							FAQ
						</a>
						<a href="/contact" className=" hover:underline">
							Contact
						</a>
					</div>
					<div className="">
						<img
							className="h-8 rounded-full"
							src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH6gP2cXHCBfE3Q4snVK7RZuquprmqEBFHkg&s"
							alt="profile"
						/>
					</div>
				</div>
			</div>
		</>
	);
};

export default Header;
