function Gamey() {
	return (
		<div
			style={{
				width: "100%",
				minHeight: "100vh",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				margin: 0,
			}}
		>
			<iframe
				src="/game/export.html"
				title="Godot Game"
				className="iframe-container"
			/>
		</div>
	);
}

export default Gamey;
