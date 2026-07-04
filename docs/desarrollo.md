# Desarrollo y Buenas Prácticas

## Guía de Estilos y Tecnologías

El proyecto mantiene un enfoque moderno y tipado en las siguientes tecnologías:

- **Componentes React:** Se emplean en su mayoría componentes funcionales y *Hooks* (`useContext`, `useEffect`, `useState`).
- **Gestión de Estado:** Arquitectura mixta utilizando **Redux** y **Zustand** para los estados globales complejos (como mapas y capas), y `@tanstack/react-query` para la caché y obtención de datos asíncronos.
- **Estilos Visuales:** Se utiliza **TailwindCSS** (`tailwind.config.js`) para una maquetación rápida y utilitaria en los componentes. Además, existen animaciones micro-interactivas usando **Framer Motion**.
- **Tipado y Código Limpio:** Integración con **ESLint** (con formateador estándar y plugin de perfectionist/react) para asegurar la consistencia del código.

---

## Documentación de Servicios y Seguridad

El frontend interactúa fuertemente con una infraestructura de servicios backend para proveer las capas de mapas (WMS/WFS) y gestionar las operaciones CRUD de los reportes.

**Manejo de Seguridad y Sesión:**
- No existe un token JWT explícito gestionado enteramente en el frontend (ej. `localStorage`); la seguridad se apoya en un mecanismo de **Tokens CSRF** (Cross-Site Request Forgery) proveídos por el servidor base (backend).
- El token es extraído a través de `MiscUtils.getCsrfToken()` al leer la etiqueta `<meta name="csrf-token">` generada en el `index.html` original de la sesión.
- Las peticiones hacia la API (gestionadas mayoritariamente por `axios`) inyectan este token de seguridad mediante las cabeceras HTTP `X-CSRF-TOKEN` o mediante variables ocultas en formularios estáticos embebidos en el DOM de los Plugins.

---

## GitFlow y Colaboración

El repositorio adopta un flujo de ramas para mantener ordenado el desarrollo y gestionar eficientemente las versiones y los despliegues.

**Convención de Ramas:**

- `main`: Rama de producción. Contiene únicamente código estable y probado que está desplegado en el ambiente principal.
- `develop`: Rama principal de integración y desarrollo. Todas las nuevas características se ramifican a partir de aquí y deben regresar (fusionarse) hacia acá.
- `feat/*` (ej. `feat/re-landing-design`, `feat/modal-reportes`): Ramas efímeras utilizadas para desarrollar nuevas funcionalidades o características específicas.
- `fix/*`: Ramas designadas para la corrección de errores específicos encontrados en `develop` o `main`.

**Flujo de Trabajo Sugerido:**

1. Actualizar el entorno local y crear rama desde `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feat/nombre-funcionalidad
   ```
2. Realizar *commits* atómicos y descriptivos de la característica desarrollada.
3. Al finalizar la codificación, abrir un *Pull Request* hacia la rama `develop` para revisión de pares.
4. Tras validaciones y pruebas en el ambiente staging, se programa una integración a `main` para el despliegue a producción.
