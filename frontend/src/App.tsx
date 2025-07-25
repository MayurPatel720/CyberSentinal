import { BrowserRouter, Route } from "react-router-dom";

import { Routes } from "react-router";
import WebsiteCheck from "./WebsitePhishing/WebsiteCheck";
import Home from "./components/Home";

const App = () => {
	return (
		<>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/web" element={<WebsiteCheck />} />
				</Routes>
			</BrowserRouter>
		</>
	);
};

export default App;
