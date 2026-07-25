import Story from '../models/Story.js';
import Comment from '../models/Comment.js';
import { isValidId, requiredText } from '../utils/validators.js';
const author = { path: 'author', select: 'username nombre apellido' };
const storyView = (s, commentsCount = 0) => ({ id: s._id, title: s.title, content: s.content, excerpt: s.content.slice(0, 180), author: s.author, createdAt: s.createdAt, updatedAt: s.updatedAt, likesCount: s.likes.length, commentsCount });
export async function listStories(req, res, next) { try {
  const stories = await Story.find().populate(author).sort({ createdAt: -1 }).lean();
  const counts = await Comment.aggregate([{ $group: { _id: '$story', count: { $sum: 1 } } }]); const map = new Map(counts.map(x => [String(x._id), x.count]));
  res.json({ success: true, stories: stories.map(s => storyView(s, map.get(String(s._id)) || 0)) });
} catch (e) { next(e); } }
export async function getStory(req, res, next) { try {
  if (!isValidId(req.params.id)) return res.status(400).json({ success: false, message: 'ID inválido' });
  const story = await Story.findById(req.params.id).populate(author).lean(); if (!story) return res.status(404).json({ success: false, message: 'Historia no encontrada' });
  const comments = await Comment.find({ story: story._id }).populate(author).sort({ createdAt: 1 }).lean();
  res.json({ success: true, story: { ...storyView(story, comments.length), comments: comments.map(c => ({ id: c._id, content: c.content, author: c.author, createdAt: c.createdAt })) } });
} catch (e) { next(e); } }
export async function createStory(req, res, next) { try {
  const { title, content } = req.body; if (!requiredText(title, 150) || !requiredText(content)) return res.status(400).json({ success: false, message: 'Título o contenido inválido' });
  const story = await Story.create({ title: title.trim(), content: content.trim(), author: req.user._id }); await story.populate(author); res.status(201).json({ success: true, story: storyView(story) });
} catch (e) { next(e); } }
export async function myStories(req, res, next) { try { const stories = await Story.find({ author: req.user._id }).sort({ createdAt: -1 }).populate(author); res.json({ success: true, stories: stories.map(s => storyView(s)) }); } catch (e) { next(e); } }
export async function updateStory(req, res, next) { try {
  if (!isValidId(req.params.id)) return res.status(400).json({ success: false, message: 'ID inválido' }); const story = await Story.findById(req.params.id); if (!story) return res.status(404).json({ success: false, message: 'Historia no encontrada' });
  if (!story.author.equals(req.user._id)) return res.status(403).json({ success: false, message: 'Solo el autor puede editar la historia' }); const { title, content } = req.body;
  if (!requiredText(title, 150) || !requiredText(content)) return res.status(400).json({ success: false, message: 'Título o contenido inválido' }); story.title = title.trim(); story.content = content.trim(); await story.save(); await story.populate(author); res.json({ success: true, story: storyView(story) });
} catch (e) { next(e); } }
export async function deleteStory(req, res, next) { try {
  if (!isValidId(req.params.id)) return res.status(400).json({ success: false, message: 'ID inválido' }); const story = await Story.findById(req.params.id); if (!story) return res.status(404).json({ success: false, message: 'Historia no encontrada' });
  if (!story.author.equals(req.user._id) && req.user.role !== 'superadmin') return res.status(403).json({ success: false, message: 'No puedes eliminar esta historia' }); await Comment.deleteMany({ story: story._id }); await story.deleteOne(); res.json({ success: true, message: 'Historia eliminada' });
} catch (e) { next(e); } }
export async function toggleLike(req, res, next) { try {
  if (!isValidId(req.params.id)) return res.status(400).json({ success: false, message: 'ID inválido' }); const story = await Story.findById(req.params.id); if (!story) return res.status(404).json({ success: false, message: 'Historia no encontrada' });
  const index = story.likes.findIndex(id => id.equals(req.user._id)); const liked = index === -1; if (liked) story.likes.push(req.user._id); else story.likes.splice(index, 1); await story.save(); res.json({ success: true, liked, likesCount: story.likes.length });
} catch (e) { next(e); } }
