import mongoose from 'mongoose';
const { Schema } = mongoose;
const commentSchema = new Schema({
  story: { type: Schema.Types.ObjectId, ref: 'Story', required: true, index: true },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true, trim: true, maxlength: 2000 }
}, { timestamps: true, collection: 'comments' });
export default mongoose.model('Comment', commentSchema);
