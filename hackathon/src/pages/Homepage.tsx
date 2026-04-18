import React from "react";
import button_start from "../assets/button-start.png";

function Homepage() {
	return (
		<>
			<div className="row space">
				<div className="col-3 offset-2">
					<a className="text-center" href="/game" type="button">
						<img className="button-sizer" src={button_start}></img>
					</a>
				</div>
			</div>
		</>
	);
}

export default Homepage;
