import { Route, Routes } from "react-router-dom";
import FormPage from "./pages/FormPage";
import WelcomePage from "./pages/WelcomePage";

const App: React.FC = () => {
	return (
		<div className="min-h-screen min-w-screen bg-gray-50 flex items-center justify-center">
			<Routes>
				<Route path="/" element={<WelcomePage />} />
				<Route path="/form" element={<FormPage />} />
			</Routes>
		</div>
	);
};

export default App;
