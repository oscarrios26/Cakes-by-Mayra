import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./screens/Home/Home";
import Form from "./screens/Form/Form";
import CookieForm from "./screens/CookieForm/CookieForm";

function App() {
	return (
		<div className="app">
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/cake-inquiry" element={<Form />} />
				<Route path="/cookie-inquiry" element={<CookieForm />} />
			</Routes>
		</div>
	);
}

export default App;
