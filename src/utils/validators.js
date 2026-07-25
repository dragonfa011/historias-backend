import mongoose from 'mongoose';
export const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);
export const requiredText = (value, max = 10000) => typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max;
