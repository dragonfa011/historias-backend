# Relata · Backend

API Express para publicar, leer, comentar y dar likes a historias. Usa MongoDB Atlas, JWT y bcrypt.

## Instalación

```bash
cd historias-backend
npm install
cp .env.example .env
npm run dev
```

Configura las variables de `.env`, especialmente `MONGODB_URI` y `JWT_SECRET`. Al conectar, `ensureSuperAdmin()` crea una sola vez el usuario configurado por `SUPERADMIN_*`; nunca imprime ni reemplaza su contraseña.

## Endpoints

| Área | Endpoints |
| --- | --- |
| Salud | `GET /api/health` |
| Auth | `POST /api/auth/register`, `POST /api/auth/login` |
| Historias | `GET /api/stories`, `GET /api/stories/:id`, `POST /api/stories`, `PUT /api/stories/:id`, `DELETE /api/stories/:id`, `POST /api/stories/:id/like`, `GET /api/stories/me` |
| Comentarios | `GET/POST /api/stories/:id/comments`, `DELETE /api/comments/:id` |
| Administración | `GET /api/admin/users`, `GET /api/admin/users/:id`, `PATCH /api/admin/users/:id/disable`, `/enable`, `/role` |

Las rutas privadas validan el JWT y vuelven a buscar al usuario en MongoDB para comprobar que sigue activo. Las rutas de administración requieren rol `superadmin`.

## Datos

El modelo `User` usa explícitamente la colección existente `Users`; `Story` usa `stories` y `Comment` usa `comments`. Las referencias se almacenan por ObjectId.

## Render

Usa el comando `npm start`, configura todas las variables de `.env.example` y añade la URL pública de Netlify a `FRONTEND_URL`.
