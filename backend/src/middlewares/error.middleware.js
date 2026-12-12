// Último middleware: cualquier error que se lance en la app termina acá
// y se responde siempre con el mismo formato JSON.
export function notFound(req, res) {
  res.status(404).json({ message: 'Ruta no encontrada' });
}

export function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: 'Datos inválidos', errors: Object.values(err.errors).map((e) => e.message) });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Ese dato ya existe' });
  }

  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    message: status === 500 ? 'Error interno del servidor' : err.message,
    ...(err.errors ? { errors: err.errors } : {})
  });
}
