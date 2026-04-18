import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage.tsx";
import Game from "./pages/Game.tsx";
import About from "./pages/About.tsx";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";

function App() {
	return (
		<>
			<Navbar />
			<Router>
				<Routes>
					<Route path="/" element={<Homepage />}></Route>
					<Route path="/game" element={<Game />}></Route>
					<Route path="/about" element={<About />}></Route>
				</Routes>
			</Router>
			<Footer />
		</>
	);
}

export default App;
