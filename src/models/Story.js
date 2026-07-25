import mongoose from 'mongoose';
const { Schema } = mongoose;
const storySchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  content: { type: String, required: true, trim: true },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true, collection: 'stories' });
export default mongoose.model('Story', storySchema);
