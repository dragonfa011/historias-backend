import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function authMiddleware(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) return res.status(401).json({ success: false, message: 'Autenticación requerida' });
    const decoded = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) return res.status(401).json({ success: false, message: 'Usuario no encontrado' });
    if (user.status !== 'active') return res.status(403).json({ success: false, message: 'Tu cuenta está deshabilitada' });
    req.user = user; next();
  } catch { return res.status(401).json({ success: false, message: 'Token inválido o expirado' }); }
}
