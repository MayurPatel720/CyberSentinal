import Header from "./Header";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Footer from "./Footer";

const Home = () => {
	return (
		<>
			<div className="p-6">
				<Header />
				<Page1 />
				<Page2 />
				<Footer />
			</div>
		</>
	);
};

export default Home;
