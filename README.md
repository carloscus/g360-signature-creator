# g360-signature-creator

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logotypes/logo-g360-light.svg">
  <img alt="G360 Signature Creator" height="64" src="logotypes/logo-g360-dark.svg">
</picture>

> Generador de firmas corporativas CIPSA con interfaz moderna. Genera firmas en 4 formatos: Completa, Media, Corta y Mínima (optimizada para Zimbra/Carbonio).

[![Version](https://img.shields.io/badge/version-3.1.0-blue)](https://github.com)
[![Skill](https://img.shields.io/badge/skill-cipsa-green)](https://github.com/carloscus/g360-cli)
[![SolidJS](https://img.shields.io/badge/SolidJS-1.7-2e4c89?logo=solid)](https://www.solidjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)

## ¿Cómo está organizado el proyecto?

```mermaid
flowchart TD
    A["Usuario<br/>Completa formulario"] --> B["App SolidJS<br/>src/components/"]
    B --> C["Preview en vivo<br/>debounce 400ms"]
    C --> D["Generacion HTML<br/>signatureGenerator.ts"]
    D --> E["Copiar firma<br/>clipboard.ts"]
    D --> F["Firma Zimbra<br/>minima optimizada"]
    B --> G["Banner personalizado<br/>upload + recorte 5:1"]
    B --> H["Logos SVG<br/>logo1/logo2 + upload"]
    B --> I["5 Redes Sociales<br/>toggle visibilidad"]
    B --> J["6 Paletas<br/>Original/Mono/Azul/Rojo/Verde/Outline"]
```

## Tabla de Contenidos

- [Descripción](#descripción)
- [Características](#características)
- [Tipos de Firma](#tipos-de-firma)
- [Tecnologías](#tecnologías)
- [Instalación](#instalación)
- [Desarrollo](#desarrollo)
- [Build y Deploy](#build-y-deploy)
- [Personalización](#personalización)
- [Zimbra / Carbonio](#zimbra--carbonio)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Ecosistema G360](#ecosistema-g360)

---

## Descripción

Generador web de firmas corporativas para CIPSA. Permite crear firmas de correo electrónico en 4 formatos diferentes según la necesidad del usuario. Diseñado para funcionar en Zimbra/Carbonio mediante el modo "Firma Mínima".

**Tipo**: Aplicación Web (SPA)  
**Framework**: SolidJS + TypeScript + Vite  
**Marca**: CIPSA (skill `cipsa`)  
**Deploy**: GitHub Pages

---

## Características

- **Tema Claro / Oscuro**: Toggle persistente en `localStorage`, detecta preferencia del sistema
- **5 Redes Sociales**: Facebook, Instagram, YouTube, TikTok, LinkedIn con toggles de visibilidad
- **6 Paletas de Colores**: Original (multicolor), Mono, Azul, Rojo, Verde, Outline
- **Mensaje Eco**: Banner "Antes de imprimir, piensa en el medio ambiente" con bandera de Perú
- **Logos SVG**: Logos vectoriales pre-cargados, conversión SVG → PNG bajo demanda
- **Logo Personalizado**: Subir imagen propia, ajustada proporcionalmente
- **Banner Personalizado**: Subir imagen, arrastrar dentro de recorte 5:1, ajustar zoom
- **Enlace de Catálogos CIPSA**: Acción rápida para usar `https://kutt.to/Catalogos_Cip`
- **Preview en Vivo**: Generación automática con debounce de 400ms
- **Validación de Campos**: Nombre y cargo obligatorios, validación de URLs y emails
- **Firma Digital**: Enlace discreto detrás del logo para identidad digital
- **Persistencia**: Borrador auto-guardado en `localStorage`
- **Accesibilidad**: `role`, `aria-*`, focus trap, tooltips con soporte de teclado

---

## Tipos de Firma

| Tipo | Logo | Contacto | Redes | Banner | Eco Badge |
|------|------|----------|-------|--------|-----------|
| **Completa** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Media** | ✅ | ✅ | ❌ | ❌ | ✅ |
| **Corta** | ❌ | ✅ | ❌ | ❌ | ✅ |
| **Mínima (Zimbra)** | ❌ | ✅ | ❌ | ❌ | ✅ |

- **Completa**: Logo, datos de contacto, redes sociales, banner institucional y eco badge
- **Media**: Logo y datos de contacto, sin banner ni eco badge
- **Corta**: Solo datos esenciales para respuestas rápidas
- **Mínima**: Sin logo ni redes sociales, solo contacto y eco badge. Optimizada para Zimbra/Carbonio

---

## Tecnologías

- **SolidJS 1.9** — Framework reactivo (reemplaza React con mejor rendimiento)
- **TypeScript 5.9** — Tipado estático estricto
- **Vite 8** — Build tool y dev server con HMR
- **CSS Puro** — Estilos con variables CSS para temas claro/oscuro

---

## Instalación

```bash
git clone https://github.com/carloscus/g360-signature-creator.git
cd g360-signature-creator
npm install
```

---

## Desarrollo

```bash
npm run dev
```

Abrir http://localhost:3000

---


## Pruebas

```bash
npm run test        # Vitest (unitarios)
npm run test:e2e    # Playwright (requiere: npx playwright install)
```

## Build y Deploy

### Build

```bash
npm run build    # Genera archivos en dist/
npm run preview  # Preview producción
```

### Deploy (GitHub Actions)

Cada push a `main` dispara el workflow `.github/workflows/deploy.yml`:

1. Instala Node.js 22 y dependencias con `npm ci`
2. Ejecuta `npm run typecheck`
3. Ejecuta `npm run build` y genera `dist/`
4. Publica `dist/` como artefacto de GitHub Pages

URL pública: https://carloscus.github.io/g360-signature-creator/

---

## Personalización

### Banner Corporativo

1. Seleccionar imagen PNG, JPG o WebP (hasta 2 MB)
2. Arrastrar dentro del recuadro de proporción 5:1
3. Ajustar zoom → Aplicar recorte
4. Definir enlace y texto alternativo

La imagen se convierte a PNG de `450×90px` para consistencia en clientes de correo.

### Colores y Paletas

| Paleta | Descripción |
|--------|-------------|
| Original | Multicolor corporativo |
| Mono | Tono uniforme |
| Azul | Corportivo azul |
| Rojo | CIPSA rojo |
| Verde | G360 verde |
| Outline | Solo contornos |

---

## Zimbra / Carbonio

### Flujo Recomendado

```
1. Completar formulario → Seleccionar "Firma Mínima"
2. Copiar HTML (botón "Copiar Firma (HTML)")
3. En Zimbra/Carbonio → Configurar firma → Editor HTML → Pegar
```

### ¿Por qué Firma Mínima?

- **Sin logo**: Zimbra/Carbonio puede tener conflictos con imágenes embebidas
- **Sin redes sociales**: Los iconos SVG embebidos pueden no renderizar correctamente
- **Solo contacto + eco badge**: Información esencial sin elementos problemáticos

### Características Técnicas

- Tabla con `width="auto"` y `max-width="320px"`
- Iconos SVG como data URI (no PNG canvas)
- Sin JavaScript — HTML estático puro
- Compatible con: Zimbra 8.x/9.x, Carbonio, Outlook Web, Gmail

---

## Estructura del Proyecto

```
g360-signature-creator/
├── index.html
├── package.json
├── vite.config.js
├── .github/workflows/
│   └── deploy.yml              # Deploy automático a GitHub Pages
├── public/images/
│   ├── logo1.svg               # Logo CIPSA (relleno)
│   ├── logo2.svg               # Logo CIPSA (contorno)
│   ├── *.svg                   # Iconos sociales
│   ├── eco.png                 # Badge eco-friendly
│   └── baner_lineas.png        # Banner institucional
└── src/
    ├── index.jsx               # Entry point
    ├── index.css               # Estilos globales (temas)
    ├── types/index.ts          # Tipos TypeScript
    ├── hooks/useLocalStorage.ts
    ├── utils/
    │   ├── signatureGenerator.ts
    │   ├── clipboard.ts
    │   └── validation.ts
    └── components/
        ├── App.tsx
        ├── PersonalDataSection.tsx
        ├── ContactSection.tsx
        ├── VisualCustomizationSection.tsx
        ├── BannerSection.tsx
        ├── SocialSection.tsx
        ├── AdvancedConfigSection.tsx
        ├── PreviewPanel.tsx
        ├── ActionButtons.tsx
        └── Modal.tsx
```

---

## Ecosistema G360

Este proyecto forma parte del ecosistema **G360** para apoyo CRM y gestión de datos en CIPSA.

### Herramientas Relacionadas

- **[g360-cli](https://github.com/carloscus/g360-cli)** — CLI para bootstrap de proyectos G360
- **[g360-signature](https://github.com/carloscus/g360-signature)** — Web component de branding G360
- **[g360-order-form](https://github.com/carloscus/g360-order-form)** — Gestión de hojas de pedido
- **[g360-order-xlsx](https://github.com/carloscus/g360-order-xlsx)** — Generador de cotizaciones Excel
- **[g360-day-calculator](https://github.com/carloscus/g360-day-calculator)** — Calculadora de días laborables

---


## Verificación

```powershell
npm ci
npm run build && npm run typecheck && npm run test
```

- Stack: Node.js >= 20.19, npm.
- Tests: Vitest (unitarios) + Playwright (e2e, opcional).

## Licencia

MIT License — ver [LICENSE](LICENSE) para más detalles.

---

**Marca**: G360 · Isotipo: 3 puntos verticales (gris-verde-gris) + chevron `>`  
**Signature**: G360 by ccusi · **Powered by**: [g360-signature](https://github.com/carloscus/g360-signature)

