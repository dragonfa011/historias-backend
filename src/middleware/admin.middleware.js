export function superAdminMiddleware(req, res, next) {
  if (req.user?.role !== 'superadmin') return res.status(403).json({ success: false, message: 'No tienes permisos para realizar esta acción' });
  next();
}
