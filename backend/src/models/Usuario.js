import { Schema, model } from 'mongoose';

const usuarioSchema = new Schema(
  {
    nombre: { type: String, required: true, trim: true, minlength: 2 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // select:false -> el hash nunca viaja en las consultas, salvo que se pida explícitamente
    password: { type: String, required: true, select: false },
    // 'user' = usuario común, 'admin' = puede entrar al BackOffice y gestionar todo
    rol: { type: String, enum: ['user', 'admin'], default: 'user' }
  },
  { timestamps: true }
);

export default model('Usuario', usuarioSchema, 'Usuarios');
