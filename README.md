# 05 — Express + TypeScript: Tipado Avanzado de Requests

## Objetivo

Tipar correctamente los cuerpos de request, parámetros de ruta y query strings usando los generics de Express.

## Contexto

El tipo `Request` de Express es genérico: `Request<Params, ResBody, ReqBody, Query>`. La mayoría de la gente lo ignora y usa `req.body` como `any`. Aquí aprenderás a hacerlo bien.

## Tareas

### Tarea 1 — Request tipados (`src/routes/articles.ts`)
Define interfaces para los parámetros de cada ruta y úsalas:

```ts
interface ArticleParams {
  id: string  // los params siempre son string en Express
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

// Uso:
router.get(
  '/articles',
  (req: Request<{}, {}, {}, ArticleQuery>, res: Response) => {
    const page = parseInt(req.query.page ?? '1')
    // TS sabe que req.query.page es string | undefined, nunca number
  }
)
```

### Tarea 2 — Tipar la respuesta (`src/types/api.ts`)
Define tipos para las respuestas de la API:

```ts
interface ApiSuccess<T> {
  data: T
  meta?: {
    page: number
    limit: number
    total: number
  }
}

interface ApiError {
  error: string
  fields?: Record<string, string>
}

type ApiResponse<T> = ApiSuccess<T> | ApiError
```

Usa `res.json()` con estos tipos en tus rutas.

### Tarea 3 — Middleware tipado con generics
Crea un middleware de validación genérico:

```ts
function validateBody<T>(schema: {
  validate: (data: unknown) => { value: T } | { error: string }
}): RequestHandler
```

### Tarea 4 — Extender Request para auth
Cuando añades `req.user` en un middleware de auth, TypeScript no lo sabe.  
Usa **declaration merging** para extenderlo:

```ts
// src/types/express.d.ts
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number
        email: string
        role: 'admin' | 'editor' | 'author' | 'reader'
      }
    }
  }
}
```

Implementa el middleware `requireAuth` que asigna `req.user`.

## Estructura esperada

```
05-ts-express-typing/
├── src/
│   ├── types/
│   │   ├── api.ts
│   │   └── express.d.ts    ← declaration merging
│   ├── middlewares/
│   │   └── auth.ts
│   ├── routes/
│   │   └── articles.ts
│   └── app.ts
├── tests/
│   └── articles.test.ts
├── tsconfig.json
└── package.json
```

## Criterios de evaluación

- [ ] `req.body` está tipado — el compilador avisa si accedes a un campo que no existe
- [ ] `req.query.page` es `string | undefined`, no `any`
- [ ] `req.user` está disponible en rutas protegidas sin casting
- [ ] Los tests pasan
