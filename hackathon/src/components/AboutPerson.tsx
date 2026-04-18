import React from "react";

interface Props {
	children: string;
	img: string;
}

function AboutPerson({ children, img }: Props) {
	return (
		<div className="container">
			<div className="row align-items-center gx-4">
				<div className="col-md-5">
					<div className="person-image">
						<img className="img-fluid rounded-circle" src={img} />
					</div>
				</div>
				<div className="col-md-6 offset-md-1">
					<div className="ms-md-2 ms-lg-5">
						<span className="text-muted">My Story</span>
						<p className="lead mb-0">{children}</p>
					</div>
				</div>
			</div>
		</div>
	);
}

export default AboutPerson;
