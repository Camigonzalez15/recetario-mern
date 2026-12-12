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
| POST | /api/recetas | admin |
| PUT | /api/recetas/:id | admin |
| DELETE | /api/recetas/:id | admin |
| GET | /api/colaboradores | público |
| GET | /api/colaboradores/:id | público |
| GET | /api/colaboradores/:id/recetas | público |
| POST | /api/colaboradores | admin |
| PUT | /api/colaboradores/:id | admin |
| DELETE | /api/colaboradores/:id | admin (no deja borrar si tiene recetas) |
| GET | /api/usuarios | admin |
| PATCH | /api/usuarios/:id/rol | admin |
| DELETE | /api/usuarios/:id | admin |

Las rutas protegidas piden el header `Authorization: Bearer <token>`.


## Estructura

**Backend** (`backend/src`): `models` (esquemas de Mongoose), `services` (lógica y acceso a datos), `controllers` (reciben la petición y responden), `routes` (URLs), `middlewares` (verificación del JWT, validación de datos y manejo de errores).

**Frontend** (`frontend/src`): `pages` (una por ruta), `components` (piezas reutilizables), `context` (sesión del usuario con Context API), `hooks` (`useRecetas`), `services` (todas las llamadas a la API, separadas de las vistas) y `utils` (validaciones).

## Validaciones

Se validan los datos en el frontend (mensajes por campo antes de enviar) y en el backend (middleware que devuelve 400 con la lista de errores y deja pasar solo los campos que el sistema necesita).


## Sitio desplegado

- **Frontend (FrontOffice y BackOffice):** <dirección de Vercel>
- **Backend (API):** <dirección de Render>
- **Base de datos:** MongoDB Atlas

> El backend está en un plan gratuito: si lleva un rato sin uso, la primera carga puede tardar alrededor de un minuto en responder.

## FrontOffice y BackOffice

- **FrontOffice (público):** listado de recetas con filtro por sección y nombre, página de colaboradores, registro e inicio de sesión. Es de solo lectura.
- **BackOffice (`/admin`):** solo para administradores. Panel con totales y gestión completa (CRUD) de recetas y colaboradores, y gestión de usuarios (cambiar rol y eliminar).
- **Rutas privadas:** el componente `PrivateRoute` redirige al login si no hay sesión y, con `adminOnly`, devuelve al inicio a quien no sea admin. En el backend, el middleware `soloAdmin` repite esta comprobación (401 sin sesión, 403 sin permiso).

## Usuarios de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | <admin@davinci.edu.ar> | <admin1234> |
| Usuario común | <camigonzf@gmail.com> | <cami1234> |

Cada registro nuevo nace como usuario común. Para crear otro administrador hay que cambiar su rol desde el BackOffice (con un admin) o poner `rol: "admin"` en su documento de la colección `Usuarios`.