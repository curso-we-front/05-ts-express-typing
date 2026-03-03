import { Router, Request, Response, NextFunction } from 'express'
import { ApiSuccess } from '../types/api'

const router = Router()

// Tarea 1: Define estas interfaces antes de usarlas en las rutas

interface ArticleParams {
  id: string
}

interface CreateArticleBody {
  title: string
  content: string
  author: string
  tags?: string[]
}

interface ArticleQuery {
  page?: string
  limit?: string
  search?: string
}

// Datos en memoria para este ejercicio
interface Article {
  id: number
  title: string
  content: string
  author: string
  tags: string[]
  published: boolean
}

let articles: Article[] = [
  { id: 1, title: 'Intro a TypeScript', content: 'Contenido...', author: 'Ana', tags: ['ts'], published: true },
  { id: 2, title: 'Express tipado', content: 'Contenido...', author: 'Carlos', tags: ['ts', 'express'], published: true },
]

/**
 * GET /articles
 * Soporta ?search=texto&page=1&limit=10
 * TODO: tipa req con Request<{}, {}, {}, ArticleQuery>
 */
router.get('/articles', (req, res) => {
  // TODO: extrae y usa page, limit, search del query tipado
  const response: ApiSuccess<Article[]> = { data: articles }
  res.json(response)
})

/**
 * GET /articles/:id
 * TODO: tipa req con Request<ArticleParams>
 */
router.get('/articles/:id', (req, res, next) => {
  // TODO: req.params.id es string — conviértelo a number
})

/**
 * POST /articles
 * TODO: tipa req con Request<{}, {}, CreateArticleBody>
 */
router.post('/articles', (req, res) => {
  // TODO: req.body debe estar tipado como CreateArticleBody
})

export default router
