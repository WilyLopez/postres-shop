# Restricciones y estándares de desarrollo — Tienda de Postres

Este documento define las convenciones que se deben respetar durante el desarrollo de **Tienda de Postres** en todos sus niveles.

## 1. Idioma y nomenclatura

- Utilizar español para los nombres de carpetas, archivos, componentes, funciones, métodos, variables, propiedades e interfaces creados por el proyecto.
- Mantener en inglés los nombres que ya forman parte de convenciones, APIs o herramientas del ecosistema, por ejemplo:
  - Métodos y propiedades de React: `useState`, `useEffect`, `defaultValues`, `onSubmit`.
  - Métodos y propiedades de JavaScript/TypeScript: `map`, `filter`, `reduce`, `length`, `toString`.
  - APIs y opciones de librerías: `queryKey`, `queryFn`, `invalidateQueries`, `mutationFn`.
  - Archivos de configuración y convenciones del ecosistema: `package.json`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js`.
  - Componentes o tipos propios de librerías: `QueryClient`, `QueryClientProvider`, `AxiosError`.
- No traducir nombres obligatorios de APIs, métodos, propiedades, hooks ni componentes de terceros.
- Mantener consistencia: no mezclar español e inglés en nombres propios del proyecto sin una razón técnica.

### Convenciones de nombres

| Elemento | Convención | Ejemplo |
|---|---|---|
| Carpetas propias | `kebab-case` en español | `componentes/`, `carrito/` |
| Archivos de componentes | `PascalCase` en español | `TarjetaProducto.tsx` |
| Componentes React | `PascalCase` en español | `ListaProductos` |
| Funciones y métodos propios | `camelCase` en español | `calcularTotal()` |
| Variables y propiedades propias | `camelCase` en español | `precioUnitario` |
| Interfaces y tipos propios | `PascalCase` en español | `Producto`, `RespuestaPaginada` |
| Constantes propias | `UPPER_SNAKE_CASE` en español | `MAXIMO_PRODUCTOS` |
| Rutas | Nombres claros en español | `/producto/:id` |

## 2. Calidad del código

- Escribir código limpio, legible y fácil de mantener.
- No utilizar emojis en el código, nombres, mensajes de consola ni commits.
- No agregar comentarios al código. El código debe expresar su intención mediante nombres claros y una estructura comprensible.
- Evitar código duplicado; extraer lógica compartida cuando realmente aporte claridad o reutilización.
- Evitar funciones extensas que mezclen responsabilidades.
- Utilizar nombres descriptivos; evitar abreviaturas ambiguas y nombres genéricos como `data`, `info` o `temp` cuando exista una alternativa más precisa.
- Eliminar código muerto, imports sin utilizar, variables innecesarias y archivos que no aporten al proyecto.
- No ocultar errores con `any`, conversiones de tipo injustificadas o bloques `catch` vacíos.
- Preferir `const` y utilizar `let` únicamente cuando sea necesario reasignar una variable.

## 3. Arquitectura y escalabilidad

- Mantener una arquitectura modular, organizada por responsabilidades.
- Separar presentación, lógica de negocio, acceso a datos, validaciones y estado global.
- Mantener los componentes pequeños y enfocados en una responsabilidad.
- Evitar el acoplamiento innecesario entre componentes, páginas, servicios y stores.
- No colocar toda la lógica de la aplicación en `App.tsx`.
- Centralizar las llamadas HTTP en servicios; no repetir configuraciones de Axios en los componentes.
- Extraer la lógica reutilizable a hooks cuando corresponda.
- Definir interfaces y tipos para los datos que utiliza la aplicación.
- Evitar crear abstracciones, carpetas o capas que no tengan una necesidad real.
- La estructura debe permitir incorporar nuevas funcionalidades sin tener que reescribir módulos existentes.

## 4. React y TypeScript

- Utilizar componentes funcionales y hooks de React.
- Respetar las reglas de los hooks.
- Definir tipos explícitos para props, estados, respuestas y parámetros relevantes.
- Evitar `any`; preferir tipos concretos, `unknown` cuando corresponda y validaciones antes de utilizar datos desconocidos.
- No modificar directamente el estado.
- Utilizar claves estables al renderizar listas.
- Evitar componentes innecesariamente grandes o con demasiadas responsabilidades.
- No utilizar `useEffect` para resolver cálculos que pueden derivarse directamente de props o estado.
- Mantener separada la lógica de presentación de la lógica de negocio.

## 5. Estilos e interfaz

- Utilizar Tailwind CSS para los estilos.
- Reproducir el diseño de referencia y respetar los requisitos responsive.
- Mantener consistencia en colores, espaciados, tipografía, bordes y estados interactivos.
- Considerar estados `hover`, `focus`, `active`, `disabled`, `loading` y `error` cuando correspondan.
- Garantizar una interfaz utilizable con teclado y etiquetas accesibles.
- Evitar estilos duplicados y clases innecesarias.

## 6. Gestión del estado y datos

- En el nivel 1, utilizar el array local indicado por los requisitos y respetar la restricción de uso de `useState`.
- En el nivel 2, consumir exclusivamente el `json-server` local mediante Axios y TanStack Query.
- Utilizar la query key `['products']` para la consulta de productos, según el requisito.
- En el nivel 3, utilizar Zustand para el carrito y persistirlo en `localStorage`.
- No duplicar en el estado información que pueda derivarse de otros datos.
- Manejar explícitamente los estados de carga, error, éxito y ausencia de resultados.
- Después de mutaciones exitosas, invalidar las consultas relacionadas cuando corresponda.
- No consumir APIs externas.

## 7. Formularios y validaciones

- En el nivel 3, utilizar React Hook Form para gestionar formularios y Zod para validar los datos.
- Mantener los esquemas de validación separados de los componentes cuando corresponda.
- Mostrar mensajes de validación claros y asociados al campo correspondiente.
- Reutilizar el formulario de productos para las operaciones de creación y edición, tal como solicita el reto.
- No confiar únicamente en las validaciones del frontend.

## 8. Git y GitHub

- Mantener una rama por nivel: `nivel-1`, `nivel-2` y `nivel-3`.
- No eliminar las ramas de niveles anteriores.
- Subir cada rama al repositorio remoto.
- Realizar commits pequeños, descriptivos y relacionados con un único cambio lógico.
- Utilizar los gitmojis y tipos definidos en los requisitos del reto.

Ejemplos de mensajes de commit:

- `✨ feat: agregar tarjeta de producto`
- `🐛 fix: corregir cálculo del total`
- `💄 style: ajustar diseño responsive`
- `♻️ refactor: separar lógica del carrito`
- `📝 docs: actualizar documentación`
- `🧪 test: agregar pruebas del carrito`

Los gitmojis se utilizan únicamente en los mensajes de commit; no deben agregarse al código fuente.

## 9. Restricciones específicas del reto

- Respetar el alcance y las restricciones de cada nivel.
- No adelantar dependencias o funcionalidades prohibidas en un nivel.
- Mantener las funcionalidades de los niveles anteriores al avanzar.
- Utilizar `http://localhost:5173` para el frontend y `http://localhost:3000` para la API local.
- Utilizar únicamente el `json-server` propio como fuente de datos.
- Completar el README con instalación, scripts, ejecución, arquitectura, decisiones técnicas y funcionamiento de la API.
- Verificar el funcionamiento responsive y los principales flujos antes de entregar.

## 10. Principio general

Toda decisión técnica debe priorizar, en este orden:

1. Cumplir los requisitos del nivel actual.
2. Mantener el código claro y fácil de entender.
3. Evitar acoplamiento y duplicación innecesarios.
4. Facilitar el mantenimiento y la ampliación del proyecto.
5. Evitar complejidad que no aporte valor.

**Regla final:** no introducir una librería, abstracción o patrón únicamente porque exista. Utilizarlo cuando resuelva una necesidad concreta del proyecto y no contradiga las restricciones del nivel.
