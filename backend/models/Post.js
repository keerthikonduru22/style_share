import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  image: String,
  description: String,
  brands: [String],
  affiliateLinks: [String],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Post', postSchema);
