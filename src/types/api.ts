/**
 * Tarea 2: Tipos para las respuestas de la API.
 * Usar estos tipos hace que todas las rutas tengan una estructura consistente.
 */

export interface ApiSuccess<T> {
  data: T
  meta?: {
    page: number
    limit: number
    total: number
  }
}

export interface ApiError {
  error: string
  fields?: Record<string, string>
}

// TODO: define ApiResponse como union de ApiSuccess<T> y ApiError
export type ApiResponse<T> = unknown // reemplaza unknown
