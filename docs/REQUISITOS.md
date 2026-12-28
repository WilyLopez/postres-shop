# Desserts: requisitos por nivel

SPA de una tienda de postres. Diseño de referencia: [Product List with Cart](https://www.frontendmentor.io/challenges/product-list-with-cart-5MmqLVAp_d).

## Stack obligatorio

React + Vite + TypeScript, Tailwind CSS, React Router, TanStack Query + Axios, React Hook Form + Zod, Zustand, json-server, Git y GitHub.

| Servicio | URL local |
|---|---|
| Frontend | http://localhost:5173 |
| API | http://localhost:3000 |

## Reglas generales

- [ ] Una rama por nivel: `nivel-1`, `nivel-2`, `nivel-3`
- [ ] No eliminar las ramas anteriores
- [ ] Subir cada rama al repositorio remoto
- [ ] Commits con gitmojis
- [ ] Duración mínima sugerida: 5 días
- [ ] No consumir APIs online, solo el json-server propio

| Gitmoji | Tipo |
|---|---|
| ✨ | feat |
| 🐛 | fix |
| 💄 | style |
| ♻️ | refactor |
| 📝 | docs |
| 🚀 | deploy |
| 🧪 | test |
| ⚡ | perf |

## Nivel 1: básico

**Objetivo:** la interfaz visual, sin APIs ni lógica compleja.

- [ ] Reproducir el diseño de referencia
- [ ] Productos desde un array local
- [ ] Mostrar imagen, nombre, categoría y precio
- [ ] Componentes: `Header`, `ProductCard`, `QuantityStepper`, `CartDrawer`, `ConfirmOrderModal`
- [ ] Responsive: una columna en mobile, tres en desktop
- [ ] Estados hover
- [ ] Drawer del carrito vacío
- [ ] Modal de confirmación visual
- [ ] Tailwind CSS

**Restricciones**
- Sin `fetch`, Axios, React Query ni React Router.
- `useState` solo para abrir y cerrar el drawer o el modal.

**Se evalúa:** fidelidad al diseño, responsive, calidad visual, organización de componentes, Git y gitmojis.

## Nivel 2: intermedio

**Objetivo:** datos reales de la API local y navegación.

- [ ] Mantener todo el nivel 1
- [ ] `GET /products` con Axios y TanStack Query, query key `['products']`
- [ ] Skeletons durante la carga
- [ ] Delay artificial de unos 1.2 segundos
- [ ] Búsqueda por nombre (contra la API)
- [ ] Filtro por categoría (contra la API)
- [ ] Estados de carga, error y sin resultados
- [ ] Rutas `/` y `/producto/:id`
- [ ] Vista de detalle del producto
- [ ] Mensaje 404 para productos inexistentes

**Se evalúa:** consumo de datos, uso de TanStack Query, skeletons, búsqueda y filtros, estados de UI, navegación y detalle, calidad del código.

## Nivel 3: avanzado

**Objetivo:** tienda completa con carrito, CRUD y arquitectura escalable. Mantiene todo lo anterior.

### Carrito (Zustand)
- [ ] Agregar y quitar productos
- [ ] Aumentar y disminuir cantidades
- [ ] Calcular el total
- [ ] Persistir en `localStorage`
- [ ] Mostrarlo en un drawer
- [ ] Modal real de confirmación de orden
- [ ] Vaciar el carrito al confirmar

### CRUD de productos
- [ ] Crear, listar, ver detalle, editar y eliminar
- [ ] `POST`, `PUT`, `DELETE` con Axios y TanStack Query
- [ ] `invalidateQueries` después de cada operación exitosa

### Formularios
- [ ] React Hook Form con validación Zod
- [ ] El mismo formulario para crear y editar
- [ ] `defaultValues` al editar
- [ ] Modal para confirmar la eliminación

### Paginación
- [ ] `_page` y `_per_page=8`
- [ ] Botones para cambiar de página
- [ ] Página actual y total de páginas

### Categorías
- [ ] Relacionar productos con categorías
- [ ] Consumir `/categories`
- [ ] Mostrar la categoría de cada producto con un badge

### Errores y notificaciones
- [ ] Toasts de creación, edición, eliminación y error
- [ ] Estados de error amigables
- [ ] Confirmaciones antes de eliminar

### Arquitectura
- [ ] Organizar por: componentes, pages, hooks, services, schemas, stores, interfaces, rutas
- [ ] Hooks separados: `useProductsQueries` y `useProductsMutations`

### Documentación y deploy
- [ ] `README.md`: instalación, scripts, ejecución, arquitectura, decisiones técnicas, funcionamiento de la API
- [ ] Deploy en Netlify, Vercel u otra plataforma

Las animaciones son opcionales.

**Se evalúa:** CRUD persistente, carrito persistente, mutaciones, invalidación de caché, formularios, toasts y errores, paginación, arquitectura, README y deploy.
