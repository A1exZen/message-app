import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

const messageSchema = z.object({
	name: z.string().min(2, 'Имя должно быть минимум 2 символа'),
	phone: z.string().regex(/^(?:\+375|80)(17|25|29|33|44)\d{7}$/, 'Неверный формат телефона ( +375... или 80...)'),
	message: z.string().min(2, 'Сообщение должно быть минимум 2 символа')
});

export const validateMessage = (req: Request, res: Response, next: NextFunction) => {
	try {
		messageSchema.parse(req.body);
		next();
	} catch (error) {
		if (error instanceof z.ZodError) {
			return res.status(400).json({ errors: error.errors.map(e => e.message) });
		}
		res.status(500).json({ error: 'Валидация не удалась' });
	}
};