import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const WelcomePage: React.FC = () => {
	const navigate = useNavigate();

	return (
		<div className="text-center p-8 max-w-md mx-auto">
			<h1 className="text-3xl font-bold text-gray-800 mb-4">
				Добро пожаловать!
			</h1>
			<p className="text-gray-600 mb-8">
				Отправьте нам сообщение, и мы свяжемся с вами.
			</p>
			<Button
				type="primary"
				size="large"
				onClick={() => navigate("/form")}
				className="w-full"
			>
				Далее
			</Button>
		</div>
	);
};

export default WelcomePage;
