import React from "react";
import SwyingApp from "./components/SwyingApp";

function App() {
	// This is the main container for the app.
	// It's a good place to put context providers or other global components.
	return (
		<div
			className="max-w-md mx-auto bg-black shadow-2xl"
			style={{ minHeight: "100vh" }}
		>
			<SwyingApp />
		</div>
	);
}

export default App;
