import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import recetasRoutes from './routes/recetas.routes.js';
import colaboradoresRoutes from './routes/colaboradores.routes.js';
import usuariosRoutes from './routes/usuarios.routes.js';
import { notFound, errorHandler } from './middlewares/error.middleware.js';

const app = express();
const PORT = process.env.PORT || 3333;


const origenes = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((o) => o.trim());
app.use(cors({ origin: origenes }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/recetas', recetasRoutes);
app.use('/api/colaboradores', colaboradoresRoutes);
app.use('/api/usuarios', usuariosRoutes);

app.use(notFound);
app.use(errorHandler);

connectDB()
  .then(() => app.listen(PORT, () => console.log(`API corriendo en http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('No se pudo conectar a MongoDB:', err.message);
    process.exit(1);
  });
