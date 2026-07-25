import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true, maxlength: 80 },
  apellido: { type: String, required: true, trim: true, maxlength: 80 },
  username: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 40 },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ['user', 'superadmin'], default: 'user' },
  status: { type: String, enum: ['active', 'disabled'], default: 'active' }
}, { timestamps: true, collection: 'Users' });

export default mongoose.model('User', userSchema, 'Users');
