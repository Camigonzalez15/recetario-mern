// Campo de formulario reutilizable: label + input/select/textarea + mensaje de error
export default function FormField({ label, name, error, as = 'input', children, ...props }) {
  const Control = as;
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <Control id={name} name={name} className={error ? 'has-error' : ''} {...props}>
        {children}
      </Control>
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
