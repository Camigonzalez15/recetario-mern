// Muestra un mensaje de error (o varios, si vienen de la validación del backend)
export default function Alert({ message, errors = [] }) {
  if (!message) return null;
  return (
    <div className="alert" role="alert">
      <strong>{message}</strong>
      {errors.length > 0 && (
        <ul>
          {errors.map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}
    </div>
  );
}
