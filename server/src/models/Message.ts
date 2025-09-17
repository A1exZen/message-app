import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
	name: { type: String, required: true, minlength: 2 },
	phone: { type: String, required: true },
	message: { type: String, required: true, minlength: 2 }
}, { timestamps: true });

export default mongoose.model('Message', messageSchema);