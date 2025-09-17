import express from 'express';
import { validateMessage } from '../middleware/validation';
import Message from '../models/Message';

const router = express.Router();

router.get('/api/messages', async (_req, res) => {
	try {
		const messages = await Message.find().sort({ createdAt: -1 }).lean();
		res.json(messages);
	} catch (error) {
		res.status(500).json({ error: 'Ошибка получения' });
	}
});

router.post('/api/messages', validateMessage, async (req, res) => {
	try {
		const { name, phone, message } = req.body;
		const newMessage = new Message({ name, phone, message });
		await newMessage.save();
		res.status(201).json({ success: true, message: 'Сообщение сохранено' });
	} catch (error) {
		res.status(500).json({ error: 'Ошибка сохранения' });
	}
});

export default router;