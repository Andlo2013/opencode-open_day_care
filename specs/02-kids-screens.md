# SPEC 02 — Pantallas de niños y perfil de niño

> **Estado:** Approved
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-28
> **Objetivo:** Implementar la lista de niños (`/kids`) y el perfil de niño (`/kids/{id}`) con apariencia idéntica a las referencias, usando datos mock tipados reemplazables por servicios reales.

## Alcance

**Entra:**

- La ruta `/kids` (`app/kids/page.tsx`) renderiza la pantalla de niños con apariencia idéntica a `references/pantallas/ninos.dc.html`.
- La ruta `/kids/{id}` (`app/kids/[id]/page.tsx`) renderiza el perfil de un niño con apariencia idéntica a `references/pantallas/perfil-nino.dc.html`.
- Actualización de navegación en `app/components/layout/sidebar.tsx`: “Niños” pasa a ser un enlace real a `/kids`; “Niños” se muestra activo cuando la ruta actual es `/kids` o `/kids/{id}`; “Feed” se mantiene activo solo en `/`.
- Las tarjetas de niños en `/kids` enlazan a su perfil real en `/kids/{id}`.
- El enlace “Volver a Niños” del perfil apunta a `/kids`.
- Acciones visibles sin ruta destino en esta spec se renderizan con el mismo estilo pero **sin URL navegable** (sin `href` a rutas inexistentes): “Agregar niño”, “Editar”, “Resumen del día”, “Vincular otro padre”. “Nueva publicación”, “Avisos”, “Mi cuenta” y cerrar sesión mantienen el criterio de SPEC 01.
- Modelo de datos tipado (interfaces TypeScript, nombres en inglés) para niño, alerta/notas, familiar vinculado y detalle de perfil.
- Contrato de servicio de niños (interfaz tipada) + implementación mock con los 8 niños visibles en la referencia. La UI consume el contrato, no el mock directamente.
- Los IDs de niños son GUIDs (string con formato UUID). El mock define GUIDs fijos y distintos para los 8 niños.
- `/kids/{id}` resuelve el detalle por `id` a través del contrato; si el `id` no existe, la página responde con `notFound()` de Next.js.
- Componentes de UI organizados por dominio en subcarpetas (sin archivos sueltos en carpetas principales).
- Render con App Router de Next.js (server components por defecto), desktop-first, fiel a la referencia.

**Fuera de alcance (para specs futuras):**

- Crear/editar niño, vincular padre, resumen del día, avisos, mi cuenta, crear publicación (no se crean páginas placeholder).
- Búsqueda/filtrado real del campo “Buscar niño…” (se renderiza solo visualmente).
- Base de datos, API real o persistencia.
- Autenticación, sesión real, permisos o cierre de sesión funcional.
- Interactividad (formularios, modales, edición, acciones de vinculación).
- Comportamiento responsive/mobile.
- Carga de imágenes reales o avatars con foto.
- Tests automatizados y pipeline CI.

## Modelo de datos

Archivo: `lib/types/kids/kids.types.ts`. Nombres en inglés.

```ts
export type KidBadgeTone = "danger" | "pink";

export interface KidBadge {
  label: string; // "MANÍ" | "VINCULAR" | "LACTOSA"
  tone: KidBadgeTone;
}

export interface KidListItem {
  id: string; // GUID
  fullName: string; // "Mateo Fernández"
  ageLabel: string; // "3 años"
  guardiansLabel: string; // "2 padres vinculados" | "1 padre vinculado" | "sin padres vinculados"
  initials: string; // "M"
  avatarBackgroundColor: string; // "#A9D9E8"
  avatarTextColor: string; // "#1F7A93"
  badge?: KidBadge; // ausente => mostrar chevron
}

export interface KidsListData {
  roomName: string; // "Sala Soles"
  roomLabel: string; // "SALA SOLES"
  kidsCountLabel: string; // "8 niños"
  kids: KidListItem[];
}

export interface KidAlert {
  title: string; // "Alergias y notas"
  description: string;
}

export interface KidInfoField {
  label: string; // "Fecha de nacimiento" | "Sala" | "Ingreso"
  value: string;
}

export type GuardianStatus = "active" | "pending";

export interface KidGuardian {
  id: string;
  fullName: string;
  relationLabel: string; // "Mamá · activa" | "Papá · invitación enviada"
  initials: string;
  avatarBackgroundColor: string;
  status: GuardianStatus;
  statusLabel: string; // "ACTIVA" | "PENDIENTE"
}

export interface KidProfile {
  id: string; // GUID
  fullName: string;
  ageLabel: string; // "3 años"
  roomName: string; // "Sala Soles"
  initials: string;
  avatarBackgroundColor: string;
  avatarTextColor: string;
  alert?: KidAlert;
  infoFields: KidInfoField[];
  guardians: KidGuardian[];
}
```

Convenciones:

- Los textos visibles (copy en español) viven en el mock, no hardcodeados en componentes de presentación cuando representen datos del dominio.
- Los tipos/IDs/props usan inglés; el copy de UI se mantiene en español.
- Los IDs son GUIDs fijos definidos en el mock; el GUID `26fa94fa-d7b3-4b9d-b65c-b8c879a910cf` queda reservado para pruebas de “no encontrado” y **no debe aparecer** en ningún mock.
- Organización por dominio: no dejar archivos sueltos directamente en `app/components/`, `lib/types/` o `lib/services/`.

## Plan de implementación

1. **Contrato y mock de niños.** Crear `lib/types/kids/kids.types.ts` con las interfaces del modelo. Crear `lib/services/kids/kids.service.ts` con el contrato (`getKidsListData(): Promise<KidsListData>` y `getKidProfileById(id: string): Promise<KidProfile | null>` o equivalente tipado). Crear `lib/services/kids/kids.mock.service.ts` con los 8 niños de la referencia (Mateo, Sofía, Benjamín, Valentina, Tomás, Emma, Lucas, Olivia), cada uno con GUID fijo distinto y perfil navegable; incluir el detalle completo de Mateo según la referencia. No incluir el GUID `26fa94fa-d7b3-4b9d-b65c-b8c879a910cf`.
2. **Navegación del sidebar.** Actualizar `app/components/layout/sidebar.tsx` para que “Niños” sea un `Link` a `/kids` y para que el estado activo se calcule por ruta actual: Feed activo en `/`; Niños activo en `/kids` y en rutas que empiecen por `/kids/`; Avisos/Mi cuenta siguen sin URL. Mantener el estilo idéntico a la referencia.
3. **Pantalla `/kids`.** Crear `app/kids/page.tsx` y componentes en `app/components/kids/` (por ejemplo `kids-page.tsx`, `kids-header.tsx`, `kids-search.tsx`, `kid-card.tsx`) que rendericen: encabezado “GESTIÓN / Niños”, acción “Agregar niño” sin URL, buscador visual “Buscar niño…” sin filtrado, separador “SALA SOLES / 8 niños”, grid de 2 columnas con las 8 tarjetas enlazadas a `/kids/{id}`.
4. **Pantalla `/kids/{id}`.** Crear `app/kids/[id]/page.tsx` y componentes en `app/components/kids/` (por ejemplo `kid-profile-page.tsx`, `kid-profile-header.tsx`, `kid-alert-card.tsx`, `kid-info-card.tsx`, `kid-guardians-card.tsx`) que rendericen el perfil idéntico a la referencia. La página obtiene el perfil por `id` desde el contrato mock y ejecuta `notFound()` cuando no existe. “Volver a Niños” enlaza a `/kids`; “Editar”, “Resumen del día” y “Vincular otro padre” se renderizan sin URL.
5. **Verificación manual.** Comprobar `/kids` y `/kids/{id}` de un niño mock: layout idéntico, navegación activa correcta, links requeridos funcionales, acciones sin ruta no navegables. Comprobar `/kids/26fa94fa-d7b3-4b9d-b65c-b8c879a910cf` muestra not found. Ejecutar `npm run lint` y `npm run build`.

## Estructura de archivos

```text
app/
  kids/
    page.tsx
    [id]/
      page.tsx
  components/
    layout/
      sidebar.tsx                  (modificar)
    kids/
      kids-page.tsx
      kids-header.tsx
      kids-search.tsx
      kid-card.tsx
      kid-profile-page.tsx
      kid-profile-header.tsx
      kid-alert-card.tsx
      kid-info-card.tsx
      kid-guardians-card.tsx
lib/
  types/
    kids/
      kids.types.ts
  services/
    kids/
      kids.service.ts
      kids.mock.service.ts
```

Regla: no dejar archivos de implementación sueltos directamente en `app/components/`, `lib/types/` o `lib/services/`; cada dominio vive en su subcarpeta.

## Criterios de aceptación

- [ ] Al abrir `/kids` se muestra la pantalla con apariencia visual idéntica a `references/pantallas/ninos.dc.html` (sidebar, encabezado, buscador, separador, grid de tarjetas, colores, tipografías, espaciados, radios y sombras).
- [ ] Al abrir `/kids/{id}` (con un GUID existente del mock) se muestra el perfil con apariencia visual idéntica a `references/pantallas/perfil-nino.dc.html` (cabecera, alerta, ficha de datos, bloque de padres vinculados y botón “Resumen del día”).
- [ ] El ítem “Niños” del sidebar es un enlace real a `/kids` y aparece activo en `/kids` y en `/kids/{id}`; “Feed” aparece activo solo en `/`.
- [ ] Cada tarjeta de la lista navega a `/kids/{id}` usando el GUID del niño; el enlace “Volver a Niños” del perfil navega a `/kids`.
- [ ] “Agregar niño”, “Editar”, “Resumen del día” y “Vincular otro padre” se muestran con el mismo estilo de la referencia pero no navegan a rutas inexistentes.
- [ ] El campo “Buscar niño…” se renderiza visualmente como en la referencia y no implementa filtrado ni estado de búsqueda.
- [ ] Los datos visibles provienen de una implementación mock detrás de un contrato tipado (`lib/types/kids/kids.types.ts` + `lib/services/kids/kids.service.ts`), de modo que reemplazar el mock por un servicio real no requiera cambiar la UI.
- [ ] El mock incluye los 8 niños de la referencia con GUIDs fijos y perfiles navegables; el GUID `26fa94fa-d7b3-4b9d-b65c-b8c879a910cf` no existe en ningún mock.
- [ ] Al abrir `/kids/26fa94fa-d7b3-4b9d-b65c-b8c879a910cf` la app responde con la página not found de Next.js (`notFound()`).
- [ ] Los archivos de componentes/tipos/servicios quedan organizados en subcarpetas por dominio (sin archivos sueltos en `app/components/`, `lib/types/` ni `lib/services/`).
- [ ] `npm run lint` y `npm run build` terminan sin errores.

## Decisiones

- **Sí:** `/kids` y `/kids/{id}` como rutas en inglés; textos de UI en español. Razón: cumple la regla explícita del usuario.
- **Sí:** “Niños” es link real a `/kids` y se marca activo en `/kids` y `/kids/*`; “Feed” solo en `/`. Razón: requerido para fidelidad visual y navegación pedida.
- **Sí:** IDs de niños como GUIDs fijos en mock. Razón: pedido explícito del usuario y facilita reemplazo por IDs reales de backend.
- **Sí:** Resolver perfil por `id` y usar `notFound()` cuando no exista. Razón: comportamiento correcto para rutas dinámicas y pedido explícito.
- **Sí:** Mockear los 8 niños con perfil navegable. Razón: todas las tarjetas de la referencia deben llevar a una pantalla funcional.
- **Sí:** Acciones sin ruta destino (`agregar-nino`, `resumen-dia`, `vincular-padre`, etc.) se renderizan sin `href`. Razón: evita 404 y mantiene el alcance en “solo crear pantallas + actualizar links”.
- **Sí:** Buscador solo visual. Razón: no hay interactividad/DB en esta spec.
- **Sí:** Contrato + mock por inyección de dependencia ligera (la UI importa el contrato/servicio mock intercambiable). Razón: pedido explícito y consistente con SPEC 01.
- **No:** Crear rutas de agregar/editar/vincular/resumen. Razón: fuera de alcance.
- **No:** Implementar filtrado, estado cliente o fetch real. Razón: fuera de alcance.

## Riesgos

| Riesgo                                                                   | Mitigación                                                                                                                                                    |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| El sidebar hoy está hardcodeado a Feed activo y es server component puro | Ajustar `sidebar.tsx` para calcular el activo por ruta (p. ej. `usePathname()` en componente cliente) manteniendo estilos/markup idénticos.                   |
| Diferencias visuales menores frente al HTML estático                     | Copiar valores CSS de la referencia (px, colores, sombras, radios) y verificar visualmente con Playwright MCP contra `ninos.dc.html` y `perfil-nino.dc.html`. |
| El GUID reservado para NotFound se filtra por accidente al mock          | Incluir criterio de aceptación explícito y revisar el mock para garantizar que `26fa94fa-d7b3-4b9d-b65c-b8c879a910cf` no exista.                              |
| Next.js 16 usa App Router con `cacheComponents` habilitado               | Implementar la ruta dinámica siguiendo las convenciones de Next 16 para params y `notFound()`; validar con `npm run build`.                                   |

## Qué **no** hay en esta spec

- Pantallas/rutas de agregar niño, editar niño, resumen del día, vincular padre, avisos, mi cuenta, crear publicación o login.
- Búsqueda funcional, filtros, paginación u ordenamiento.
- Base de datos, API real, autenticación o permisos.
- Edición de datos, acciones de vinculación o formularios.
- Versión responsive/mobile.

Cada uno de esos puntos, si se implementa, va en su propia spec.
