import bcrypt from 'bcryptjs';
import User from '../models/User.js';
export async function ensureSuperAdmin() {
  const { SUPERADMIN_USERNAME: username, SUPERADMIN_PASSWORD: password, SUPERADMIN_NOMBRE: nombre, SUPERADMIN_APELLIDO: apellido } = process.env;
  if (!username || !password || !nombre || !apellido) { console.warn('Superadmin no configurado: faltan variables de entorno'); return; }
  const normalizedUsername = username.trim().toLowerCase();
  if (await User.exists({ username: normalizedUsername })) { console.log('Superadmin existente'); return; }
  await User.create({ nombre: nombre.trim(), apellido: apellido.trim(), username: normalizedUsername, password: await bcrypt.hash(password, 12), role: 'superadmin', status: 'active' });
  console.log('Superadmin creado correctamente');
}
