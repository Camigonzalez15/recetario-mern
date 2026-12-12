import { Schema, model } from 'mongoose';

const recetaSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    link: { type: String, default: '' },
    img: { type: String, default: 'https://picsum.photos/400/225' },
    ingredients: { type: [String], default: [] },
    section: { type: String, required: true, lowercase: true, trim: true },
    // Relación por referencia: guardamos solo el _id del colaborador
    collaboratorId: { type: Schema.Types.ObjectId, ref: 'Colaborador', default: null },
    // Usuario que creó la receta (puede faltar en las recetas viejas del parcial 1)
    creadaPor: { type: Schema.Types.ObjectId, ref: 'Usuario', default: null }
  },
  { timestamps: true }
);

// Tercer parámetro: usamos la colección "Recetas" que ya existía en Atlas
export default model('Receta', recetaSchema, 'Recetas');
