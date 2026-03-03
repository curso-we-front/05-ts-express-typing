/**
 * Tarea 4: Extensión del tipo Request de Express.
 *
 * Con declaration merging le decimos a TypeScript que Request
 * tiene un campo user opcional. Sin esto, req.user lanzaría error de compilación.
 *
 * Este fichero se carga automáticamente por TypeScript gracias a tsconfig.
 */

export interface AuthUser {
  id: number
  email: string
  role: 'admin' | 'editor' | 'author' | 'reader'
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser
    }
  }
}
