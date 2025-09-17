import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, message } from "antd";
import axios from "axios";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

const schema = z.object({
	name: z.string().min(2, "Имя должно быть минимум 2 символа"),
	phone: z
		.string()
		.regex(
			/^(?:\+375|80)(17|25|29|33|44)\d{7}$/,
			"Неверный формат телефона ( +375... или 80...)"
		),
	message: z.string().min(2, "Сообщение должно быть минимум 2 символа"),
});

type FormData = z.infer<typeof schema>;

const FormPage: React.FC = () => {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const {
		control,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<FormData>({
		resolver: zodResolver(schema),
		defaultValues: { name: "", phone: "", message: "" },
	});

	const onSubmit = async (data: FormData) => {
		setLoading(true);
		try {
			await axios.post("http://localhost:5000/api/messages", data);
			message.success("Сообщение отправлено!");
			reset();
		} catch (error: unknown) {
			if (axios.isAxiosError(error)) {
				message.error(error.response?.data?.errors?.[0] || "Ошибка отправки");
			} else {
				message.error("Неизвестная ошибка");
			}
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="p-8 min-w-md max-w-xl mx-auto bg-white rounded-lg shadow-md">
			<Button onClick={() => navigate("/")} className="mb-4">
				Назад
			</Button>
			<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
				<div>
					<label htmlFor="name" className="block text-black mb-1 mt-10">
						Имя
					</label>
					<Controller
						name="name"
						control={control}
						render={({ field }) => (
							<Input
								id="name"
								placeholder="Введите имя"
								status={errors.name ? "error" : ""}
								value={field.value}
								onChange={field.onChange}
								onBlur={field.onBlur}
							/>
						)}
					/>
					{errors.name?.message && (
						<div className="text-red-500 text-sm mt-1">
							{errors.name.message}
						</div>
					)}
				</div>
				<div>
					<label htmlFor="phone" className=" text-black block mb-1">
						Телефон
					</label>
					<Controller
						name="phone"
						control={control}
						render={({ field }) => (
							<Input
								id="phone"
								placeholder="+375291234567"
								status={errors.phone ? "error" : ""}
								value={field.value}
								onChange={field.onChange}
								onBlur={field.onBlur}
							/>
						)}
					/>
					{errors.phone?.message && (
						<div className="text-red-500 text-sm mt-1">
							{errors.phone.message}
						</div>
					)}
				</div>
				<div>
					<label htmlFor="message" className=" text-black block mb-1">
						Сообщение
					</label>
					<Controller
						name="message"
						control={control}
						render={({ field }) => (
							<Input.TextArea
								id="message"
								rows={4}
								placeholder="Введите сообщение"
								status={errors.message ? "error" : ""}
								value={field.value}
								onChange={field.onChange}
								onBlur={field.onBlur}
							/>
						)}
					/>
					{errors.message?.message && (
						<div className="text-red-500 text-sm mt-1">
							{errors.message.message}
						</div>
					)}
				</div>
				<Button
					type="primary"
					htmlType="submit"
					loading={loading}
					block
					size="large"
				>
					Отправить
				</Button>
			</form>
		</div>
	);
};

export default FormPage;
