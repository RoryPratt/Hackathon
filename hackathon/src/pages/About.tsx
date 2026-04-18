import Rory from "../assets/rory.jpeg";
import Aaron from "../assets/aaron.jpeg";
import Bhavyaghnaa from "../assets/bhavyaghnaa.jpeg";
import Anthony from "../assets/anthony.jpeg";
import Aditya from "../assets/aditya.jpeg";

import AboutPerson from "../components/AboutPerson.tsx";

function About() {
	return (
		<section className="py-5 bg-trans">
			<AboutPerson img={Rory}>
				Coming from Lane Tech. I am to help work on the website.
			</AboutPerson>
			<AboutPerson img={Aaron}>
				Also from Lane Tech, I am working on the Game with Anthony.
			</AboutPerson>
			<AboutPerson img={Bhavyaghnaa}>
				I am also from Lane Tech, I am working on the sprites with Aditya.
			</AboutPerson>
			<AboutPerson img={Anthony}>
				I am also from Lane Tech, I Worked on the Game.
			</AboutPerson>
			<AboutPerson img={Aditya}>
				Also from Lane Tech, I worked on the sprites for the game.
			</AboutPerson>
		</section>
	);
}

export default About;
