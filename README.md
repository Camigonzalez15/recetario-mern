# Recetario MERN

Aplicación fullstack para compartir recetas de cocina. Los usuarios se registran e inician sesión; cualquiera puede ver las recetas y los colaboradores, pero solo los usuarios logueados pueden crear, editar y borrar.

**Stack:** MongoDB (Atlas) + Express + React (Vite) + Node.js. Autenticación con JWT y contraseñas encriptadas con bcrypt.

## Entidades

- **Usuario**: nombre, email (único), contraseña (hash).
- **Colaborador**: nombre, foto, descripción.
- **Receta**: nombre, descripción, link, imagen, ingredientes, sección, `collaboratorId` (referencia al colaborador) y `creadaPor` (referencia al usuario que la creó).

Un colaborador puede tener 0 o muchas recetas. Una receta puede no tener colaborador.

## Cómo levantar el proyecto

Necesitás Node.js y una base MongoDB (se usó MongoDB Atlas).

### 1. Backend (puerto 3333)

```bash
cd backend
npm install
```

Creá un archivo `.env` (hay un modelo en `.env.example`):

```
PORT=3333
MONGO_URI=mongodb+srv://camirecetas:recetas12345@cluster0.hnnwdxj.mongodb.net/?appName=Cluster0
DB_NAME=AH20232DP1
JWT_SECRET=camilalalala12345_6789
CLIENT_URL=http://localhost:5173
```

```bash
npm run dev
```

### 2. Frontend (puerto 5173)

```bash
cd frontend
npm install
```

Creá un archivo `.env` (modelo en `.env.example`):

```
VITE_API_URL=http://localhost:3333/api
```

```bash
npm run dev
```

Abrí http://localhost:5173

## API REST

| Método | Ruta | Acceso |
|---|---|---|
| POST | /api/auth/register | público |
| POST | /api/auth/login | público |
| GET | /api/auth/me | token |
| GET | /api/recetas?section=&name= | público (filtra por sección y nombre) |
| GET | /api/recetas/:id | público |
| POST | /api/recetas | token |
| PUT | /api/recetas/:id | token (solo el dueño) |
| DELETE | /api/recetas/:id | token (solo el dueño) |
| GET | /api/colaboradores | público |
| GET | /api/colaboradores/:id | público |
| GET | /api/colaboradores/:id/recetas | público |
| POST | /api/colaboradores | token |
| PUT | /api/colaboradores/:id | token |
| DELETE | /api/colaboradores/:id | token (no deja borrar si tiene recetas) |

Las rutas protegidas piden el header `Authorization: Bearer <token>`.

## Estructura

**Backend** (`backend/src`): `models` (esquemas de Mongoose), `services` (lógica y acceso a datos), `controllers` (reciben la petición y responden), `routes` (URLs), `middlewares` (verificación del JWT, validación de datos y manejo de errores).

**Frontend** (`frontend/src`): `pages` (una por ruta), `components` (piezas reutilizables), `context` (sesión del usuario con Context API), `hooks` (`useRecetas`), `services` (todas las llamadas a la API, separadas de las vistas) y `utils` (validaciones).

## Validaciones

Se validan los datos en el frontend (mensajes por campo antes de enviar) y en el backend (middleware que devuelve 400 con la lista de errores y deja pasar solo los campos que el sistema necesita).
