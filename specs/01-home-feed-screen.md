# SPEC 01 — Pantalla home de feed

> **Estado:** Implemented
> **Depende de:** —
> **Fecha:** 2026-12-18
> **Objetivo:** Implementar la pantalla de feed como home (`/`) de OpenDayCare, con estilo idéntico a `references/pantallas/feed.dc.html` y datos mock reemplazables por servicios reales.

## Alcance

**Entra:**

- La ruta `/` (`app/page.tsx`) renderiza el feed completo, con apariencia idéntica a `references/pantallas/feed.dc.html`.
- Shell compartido en `app/layout.tsx`: sidebar (marca OpenDayCare / Sala Soles, CTA “Nueva publicación”, navegación Feed/Niños/Avisos/Mi cuenta, bloque de usuario con acción de cerrar sesión) + área principal.
- “Feed” es el ítem activo y apunta a `/`. Los demás ítems/acciones visibles en la referencia (Niños, Avisos, Mi cuenta, Nueva publicación, cerrar sesión, Editar, enlace de comentarios/detalle, enlace del placeholder de foto) se renderizan con el mismo estilo pero **sin URL de navegación** por ahora (sin `href` a rutas inexistentes).
- Estilos con Tailwind v4 y tokens/variables en `app/globals.css` que reproduzcan los valores visuales de la referencia (colores, tipografías, radios, sombras, espaciados). Sin dark mode.
- Fuentes `Fredoka` y `Nunito` cargadas con `next/font/google` y aplicadas según la referencia.
- Modelo de datos tipado (interfaces TypeScript, nombres en inglés) para feed, sala, usuario actual y publicaciones.
- Contrato de servicio de feed (interfaz/función tipada) + implementación mock con los datos visibles en la referencia. La UI consume el contrato, no el mock directamente.
- Componentes de UI organizados por sección (sin archivos sueltos en carpetas principales): componentes de layout y componentes de feed en sus propias subcarpetas.
- Render estático/SSR estándar de Next.js (sin cliente interactivo), desktop-first, fiel a la referencia.

**Fuera de alcance (para specs futuras):**

- Autenticación, sesión real, permisos o cierre de sesión funcional.
- Base de datos, API real o persistencia.
- Rutas/pantallas destino: niños, avisos, mi cuenta, crear publicación, detalle de publicación, foto, login (no se crean páginas placeholder en esta spec).
- Interactividad (likes, comentarios, editar, publicar, subir foto, logout).
- Comportamiento responsive/mobile, menú colapsable o adaptación a pantallas pequeñas.
- Carga de imágenes reales, lightbox o galería.
- Tests automatizados y pipeline CI.

## Modelo de datos

Archivo: `lib/types/feed/feed.types.ts`. Nombres en inglés.

```ts
export type PostType = "achievement" | "activity" | "announcement";

export interface Room {
  id: string;
  name: string; // "Sala Soles"
  childrenCount: number;
}

export interface CurrentUser {
  id: string;
  firstName: string; // "Caro"
  fullName: string; // "Caro Giménez"
  roleLabel: string; // "Maestra · Soles"
  initials: string; // "C"
}

export interface PostAuthor {
  id: string;
  name: string; // "Mateo" | "Anuncio general"
  initials: string; // "M" | ""
  avatarKind: "child" | "announcement";
}

export interface PostPhoto {
  caption: string; // "Foto · pintando con témperas"
  kind: "placeholder";
}

export interface Post {
  id: string;
  type: PostType;
  author: PostAuthor;
  publishedAtLabel: string; // "14:20"
  publishedByCurrentUser: boolean;
  audienceLabel: string; // "familia de Mateo" | "toda la sala"
  body: string;
  photo?: PostPhoto;
  likesCount: number;
  commentsCount: number;
}

export interface FeedData {
  room: Room;
  currentUser: CurrentUser;
  dateLabel: string; // "martes 17 jun"
  sectionLabel: string; // "PUBLICADO HOY"
  posts: Post[];
}
```

Convenciones:

- Los textos visibles (copy en español) viven en el mock, no hardcodeados en componentes de presentación cuando representen datos del dominio.
- Los tipos/IDs/props usan inglés; el copy de UI se mantiene en español.
- `PostPhoto.kind = "placeholder"` indica el bloque visual punteado de la referencia (sin imagen real).
- Organización por sección/dominio: no se dejan archivos sueltos directamente en carpetas principales (`components/`, `lib/types/`, `lib/services/`, etc.); cada parte principal usa su subcarpeta (por ejemplo `feed/`, `layout/`).

## Plan de implementación

1. **Base visual y fuentes.** Actualizar `app/globals.css` con la paleta/tokens de la referencia (fondo `#F6ECDF`, superficies, textos, acentos, scrollbar) usando `@theme inline`/CSS vars de Tailwind v4; eliminar dark mode y estilos del scaffold. Actualizar `app/layout.tsx` para cargar `Fredoka` y `Nunito` con `next/font/google`, exponer sus variables CSS, ajustar `metadata` (`title`/`description` de OpenDayCare) y definir el `body` base (fondo, color, tipografía).
2. **Contrato de datos y mock (dominio feed).** Crear `lib/types/feed/feed.types.ts` con las interfaces del modelo. Crear `lib/services/feed/feed.service.ts` con el contrato (`getFeedData(): Promise<FeedData>` o equivalente tipado). Crear `lib/services/feed/feed.mock.service.ts` con la implementación mock que devuelve exactamente los datos de la referencia (Caro, Sala Soles, 12 niños, martes 17 jun, 3 posts: logro de Mateo, actividad con placeholder de foto, anuncio general).
3. **Shell compartido.** Crear `app/components/layout/sidebar.tsx` con el sidebar idéntico a la referencia (marca, CTA “Nueva publicación”, nav con Feed activo en `/` y Niños/Avisos/Mi cuenta sin URL, bloque de usuario actual y acción de cerrar sesión sin URL). Integrarlo en `app/layout.tsx` como layout compartido (sidebar + contenedor de contenido).
4. **Componentes del feed.** Crear los componentes de UI del feed en `app/components/feed/` (por ejemplo `feed-header.tsx`, `post-composer.tsx`, `post-card.tsx`, `feed-page.tsx`), reproduciendo la estructura y estilos de la referencia: saludo/contexto, composer, separador “PUBLICADO HOY”, tarjetas de post (badge por tipo, audiencia, cuerpo, placeholder de foto cuando aplique, métricas likes/comentarios y acción “Editar” sin URL).
5. **Composición de la home.** Reemplazar `app/page.tsx` (scaffold) por la home que obtiene datos desde `lib/services/feed/feed.mock.service.ts` (a través del contrato) y renderiza el feed. Verificación manual: `npm run dev` muestra `/` visualmente idéntica a la referencia; `npm run lint` y `npm run build` pasan.

## Estructura de archivos

```text
app/
  layout.tsx
  globals.css
  page.tsx
  components/
    layout/
      sidebar.tsx
    feed/
      feed-page.tsx
      feed-header.tsx
      post-composer.tsx
      post-card.tsx
lib/
  types/
    feed/
      feed.types.ts
  services/
    feed/
      feed.service.ts
      feed.mock.service.ts
```

Regla: no dejar archivos de implementación sueltos directamente en `app/components/`, `lib/types/` o `lib/services/`; cada sección/dominio vive en su subcarpeta.

## Criterios de aceptación

- [x] Al abrir `/` se muestra el shell completo (sidebar + feed) con apariencia visual idéntica a `references/pantallas/feed.dc.html` (paleta, tipografías, tamaños, espaciados, radios, sombras, bordes).
- [x] El sidebar muestra la marca "OpenDayCare / Sala Soles", el CTA "Nueva publicación", los ítems Feed/Niños/Avisos/Mi cuenta y el bloque de "Caro Giménez / Maestra · Soles".
- [x] "Feed" aparece como ítem activo y es el único enlace de navegación funcional (apunta a `/`). Los demás ítems/acciones no navegan a URLs inexistentes.
- [x] El feed muestra el encabezado ("GUARDERÍA · SALA SOLES", "Buenas, Caro", "12 niños · martes 17 jun"), el composer, el separador "PUBLICADO HOY" y las 3 publicaciones de la referencia.
- [x] La publicación de actividad muestra el placeholder de foto punteado con icono y texto "Foto · pintando con témperas" (sin imagen real).
- [x] Los datos visibles provienen de una implementación mock detrás de un contrato tipado (`lib/types/feed/feed.types.ts` + `lib/services/feed/feed.service.ts`), de modo que reemplazar el mock por un servicio real no requiera cambiar la UI.
- [x] Los archivos de componentes/tipos/servicios quedan organizados en subcarpetas por sección/dominio (sin archivos sueltos en `app/components/`, `lib/types/` ni `lib/services/`).
- [x] No hay dark mode activo ni restos visuales del scaffold de create-next-app en `/`.
- [x] `npm run lint` y `npm run build` terminan sin errores.

## Decisiones

- **Sí:** Shell completo (sidebar + feed) en esta spec, con sidebar compartido en `app/layout.tsx`. Razón: la referencia lo muestra como layout de app y sienta la base para rutas futuras.
- **Sí:** “Feed” navega a `/`; el resto de ítems/acciones se renderiza sin URL. Razón: evita 404 y respeta la decisión del usuario de no apuntar botones (excepto Feed) por ahora.
- **Sí:** Reproducir fidelidad visual con Tailwind v4 + tokens en `globals.css` (no inline styles literales). Razón: mantiene el look idéntico con código idiomático para este proyecto.
- **Sí:** Reemplazar Geist/dark mode por Fredoka+Nunito y paleta light-only de la referencia. Razón: la referencia es light-only y el objetivo es “idéntico”.
- **Sí:** Interfaces en `lib/types/feed/` + contrato en `lib/services/feed/` + mock en `lib/services/feed/`. Razón: separa dominio/contrato/mock y permite swap al backend real.
- **Sí:** Organización por subcarpetas de sección/dominio (`components/feed/`, `components/layout/`, `types/feed/`, `services/feed/`). Razón: evita archivos sueltos en carpetas principales y mantiene el código agrupado por contexto.
- **Sí:** Placeholder de foto como bloque punteado (sin `<img>` real), idéntico a la referencia. Razón: la referencia no usa imagen real.
- **No:** Crear rutas placeholder, auth, DB, responsive o interactividad. Razón: fuera del alcance pedido; cada tema irá en su propia spec.
- **No:** Copiar inline styles del HTML tal cual. Razón: menos mantenible y no aprovecha Tailwind v4 ya configurado.

## Riesgos

| Riesgo                                                                      | Mitigación                                                                                                                                   |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Diferencias menores de render (fuente/espaciado) frente al HTML estático    | Usar los mismos valores CSS de la referencia (px, colores, sombras, radios) y verificar visualmente con Playwright MCP contra la referencia. |
| `next/font/google` genera nombres de variable distintos a los usados en CSS | Exponer variables CSS explícitas (`--font-fredoka`, `--font-nunito`) y mapearlas en `@theme inline`/`globals.css`.                           |
| Confusión futura sobre enlaces sin URL                                      | Dejar la regla documentada en esta spec y centralizar los ítems de navegación en `app/components/layout/sidebar.tsx`.                        |

## Qué **no** hay en esta spec

- Autenticación/login/logout real.
- Base de datos ni integración con backend.
- Páginas de niños, avisos, mi cuenta, crear publicación, detalle o foto.
- Likes/comentarios/editar funcionales.
- Versión responsive/mobile.
- Imágenes reales o carga de archivos.

Cada uno de esos puntos, si se implementa, va en su propia spec.
