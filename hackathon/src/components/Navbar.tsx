import house from "../assets/house.svg";
import Game from "../assets/controller.svg";
import person from "../assets/person.svg";
import "../App.css";

function NavBar() {
	return (
		<nav className="navbar">
			<div className="container-fluid navbar-expand light-grey">
				<a className="navbar-brand" href="#">
					Clock Out
				</a>
				<div className="collapse navbar-collapse d-flex justify-content-end">
					<ul className="navbar-nav">
						<li className="nav-item">
							<a className="nav-link vstack" href="/">
								<img className="icon" src={house}></img>
								Home
							</a>
						</li>
						<li className="nav-item">
							<a className="nav-link vstack" href="/game">
								<img className="icon" src={Game}></img>
								Game
							</a>
						</li>
						<li className="nav-item">
							<a className="nav-link vstack" href="/about">
								<img className="icon" src={person}></img>
								About Us
							</a>
						</li>
					</ul>
				</div>
			</div>
		</nav>
	);
}

export default NavBar;
