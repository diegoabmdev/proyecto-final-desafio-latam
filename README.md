# Mercato — Frontend

Interfaz de usuario del marketplace Mercato. Construida con React + Vite.

## Stack

- React 19, Vite 8
- React Router 7
- Bootstrap 5 + Bootstrap Icons
- CSS Modules
- jwt-decode
- oxlint

## Requisitos

- Node.js 18+

## Instalación

```bash
npm install
```

## Variables de entorno

Crea un archivo `.env` en esta carpeta:

```env
VITE_API_URL=http://localhost:3000
```

| Variable | Descripción |
|----------|-------------|
| `VITE_API_URL` | URL base del backend |
| `VITE_USE_MOCK` | `true` para usar datos de prueba sin backend |

## Comandos

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción → dist/
npm run preview  # previsualizar el build
npm run lint     # oxlint
```

## Modo mock (sin backend)

Para navegar la app sin necesidad de levantar el backend, agrega al `.env`:

```env
VITE_USE_MOCK=true
```

El mock incluye 12 productos de prueba distribuidos entre las categorías disponibles. Login acepta cualquier credencial. Los cambios (crear, eliminar, favoritos) se mantienen en memoria durante la sesión.

Para desactivarlo: eliminar la variable o cambiarla a `false`.

## Estructura

```
src/
├── components/     # Navbar, Footer, PostCard, modales, UI reutilizable
├── context/        # AuthContext (JWT en localStorage), CreatePostContext
├── hooks/          # usePosts, useFavorites, useAsync, useDebounce
├── mocks/          # Datos y handlers para modo demo
├── pages/          # Vistas de la aplicación
├── services/       # api.js (endpoints) + client.js (fetch base con timeout)
└── styles/         # CSS Modules y estilos globales
```

## Rutas

| Ruta | Acceso | Página |
|------|--------|--------|
| `/` | Pública | Home |
| `/register` | Pública | Registro |
| `/login` | Pública | Login |
| `/gallery` | Pública | Catálogo de productos |
| `/posts/:id` | Pública | Detalle de producto |
| `/profile` | Privada | Mis publicaciones |
| `/profile/favorites` | Privada | Mis favoritos |

## Autor

Diego AM — [diegoam-dev.vercel.app](https://diegoam-dev.vercel.app)
