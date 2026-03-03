/**
 * Tarea 5: Error HTTP tipado.
 *
 * Extiende Error para que instanceof HttpError funcione.
 * El campo status es public y readonly para acceder desde el error handler.
 */
export class HttpError extends Error {
  // TODO: implementar constructor(public readonly status: number, message: string)
  // No olvides llamar a super(message) y establecer this.name = 'HttpError'
}
