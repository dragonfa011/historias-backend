import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { requiredText } from '../utils/validators.js';
const publicUser = (u) => ({ id: u._id, nombre: u.nombre, apellido: u.apellido, username: u.username, role: u.role, status: u.status });
export async function register(req, res, next) { try {
  const { nombre, apellido, username, password } = req.body;
  if (!requiredText(nombre, 80) || !requiredText(apellido, 80) || !requiredText(username, 40) || !requiredText(password, 200) || password.length < 6) return res.status(400).json({ success: false, message: 'Datos de registro inválidos. La contraseña requiere 6 caracteres.' });
  const normalized = username.trim().toLowerCase();
  if (await User.exists({ username: normalized })) return res.status(409).json({ success: false, message: 'El nombre de usuario ya existe' });
  const user = await User.create({ nombre: nombre.trim(), apellido: apellido.trim(), username: normalized, password: await bcrypt.hash(password, 12), role: 'user', status: 'active' });
  return res.status(201).json({ success: true, user: publicUser(user) });
} catch (e) { next(e); } }
export async function login(req, res, next) { try {
  const username = typeof req.body.username === 'string' ? req.body.username.trim().toLowerCase() : '';
  const { password } = req.body;
  const user = await User.findOne({ username }).select('+password');
  if (!user || !password || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success: false, message: 'Usuario o contraseña incorrectos' });
  if (user.status !== 'active') return res.status(403).json({ success: false, message: 'Tu cuenta está deshabilitada' });
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  return res.json({ success: true, token, user: publicUser(user) });
} catch (e) { next(e); } }
