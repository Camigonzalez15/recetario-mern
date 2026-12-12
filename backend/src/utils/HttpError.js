// Error con código de estado HTTP, para que services y controllers puedan
// avisar "esto es un 404", "esto es un 409", etc.
export class HttpError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}
