# Changelog

## [3.1.1] - 2026-11-28

### Changed
- Pulido de accesibilidad, documentación y metadatos.

## [3.1.0] - 2026-11-28

### Added
- Suite de pruebas (Vitest) y smoke e2e (Playwright).
- Fuentes Inter cargadas offline via @fontsource.
- Zoom y sticky en el panel de vista previa.
- Secciones del sidebar colapsables.
- Icono de sobre en SVG en el estado vacío.
- Meta tags Open Graph, robots.txt, sitemap.xml.

### Changed
- Vite 4 → 8, SolidJS 1.9.20, Vitest 4.1.12, TypeScript 5.9.
- Eliminadas dependencias no usadas (jimp, sharp).
- Eco badge y banner por defecto en SVG de alta resolución.
- Teléfono fijo por defecto: 3134200.
- Iconos outline normalizados a `currentColor`.

### Fixed
- PWA: manifest movido a `public/`, iconos 192/512 declarados.
- `opencode.yml`: checkout v4.
- 0 vulnerabilidades tras `npm audit`.

### Accessibility
- Anillos de foco `:focus-visible`, touch targets 44px.
- `aria-live` en modal y auto-save.
- Contraste de placeholders mejorado.
