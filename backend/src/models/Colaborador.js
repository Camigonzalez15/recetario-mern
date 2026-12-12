import { Schema, model } from 'mongoose';

const colaboradorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    photo: { type: String, default: '' },
    description: { type: String, default: '' }
  },
  { timestamps: true }
);

export default model('Colaborador', colaboradorSchema, 'Colaboradores');
