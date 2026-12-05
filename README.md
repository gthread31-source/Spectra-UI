# spectra-ui

Librería de componentes de interfaz de usuario construida con **React 19**, **TypeScript** y **Vite**. Diseñada para ser ligera, accesible y fácil de integrar en cualquier aplicación React.

![hero](src/assets/hero.png)

## ✨ Características

- ⚡ **React 19** + **TypeScript** estricto
- 🛠️ Construido con **Vite** (HMR en desarrollo)
- 🧩 Componentes tipados y reutilizables (`BeamButton`, y más por venir)
- 🎨 Tokens de diseño centralizados en `src/tokens/tokens.css`
- 🧪 Tests con **Vitest** + **Testing Library**
- 📖 Historias de componentes con **Storybook**
- 🔎 Linting con **Oxlint** y reglas de React/TypeScript
- 📦 Listo para publicar como paquete (`vite-plugin-dts` para generar declaraciones `.d.ts`)

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/spectra-ui.git
cd spectra-ui

# Instalar dependencias (recomendado con bun)
bun install

# O con npm / pnpm / yarn
npm install
# pnpm install
# yarn install
```

## 📜 Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `bun dev` | Inicia el servidor de desarrollo con Vite |
| `bun build` | Compila TypeScript y genera el build para producción |
| `bun lint` | Ejecuta Oxlint para analizar el código |
| `bun preview` | Previsualiza el build de producción localmente |
| `bun test` | Ejecuta los tests con Vitest |

## 🧩 Componentes

### BeamButton

Botón base con variantes y tamaños configurables.

```tsx
import { BeamButton } from './src/components/BeamButton'

function Example() {
  return (
    <>
      <BeamButton variant="primary" size="md">
        Botón primario
      </BeamButton>
      <BeamButton variant="secondary" size="sm">
        Botón secundario
      </BeamButton>
    </>
  )
}
```

**Props:**

| Prop | Tipo | Por defecto | Descripción |
|------|------|-------------|-------------|
| `variant` | `"primary" \| "secondary"` | `"primary"` | Variante visual del botón |
| `size` | `"sm" \| "md"` | `"md"` | Tamaño del botón |
| `className` | `string` | `undefined` | Clases CSS adicionales |
| `type` | `string` | `"button"` | Tipo del elemento `<button>` |

Acepta cualquier atributo estándar de un botón HTML (`onClick`, `disabled`, `aria-label`, etc.).

## 🎨 Tokens de diseño

Las variables de CSS globales viven en `src/tokens/tokens.css` y `src/index.css`. Colores, tipografía, bordes y sombras están definidos como variables CSS (`--accent`, `--border`, `--text`, etc.) con soporte para modo claro y oscuro.

Ejemplo:

```css
:root {
  --accent: #aa3bff;
  --border: #e5e4e7;
  --text: #6b6375;
}

@media (prefers-color-scheme: dark) {
  :root {
    --accent: #c084fc;
    --border: #2e303a;
    --text: #9ca3af;
  }
}
```

## 📁 Estructura del proyecto

```
spectra-ui/
├── public/
├── src/
│   ├── assets/          # Imágenes y recursos estáticos
│   ├── components/      # Componentes de UI (BeamButton, ...)
│   ├── tokens/          # Tokens de diseño (variables CSS)
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── .oxlintrc.json
├── .gitignore
├── bun.lock
└── package.json
```

## 🤝 Contribuir

Las contribuciones son bienvenidas. Para empezar:

1. Haz un fork del repositorio
2. Crea una rama (`git checkout -b feature/nombre`)
3. Haz tus cambios y confirma (`git commit -m 'feat: agregar algo'`)
4. Sube la rama (`git push origin feature/nombre`)
5. Abre un Pull Request

Antes de enviar un PR, asegúrate de pasar el linter y los tests:

```bash
bun lint
bun test
```

## 📄 Licencia

Este proyecto es de uso privado y no tiene una licencia pública definida.

---

Hecho con ⚡ React, TypeScript y Vite.