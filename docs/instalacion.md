# Guía de Configuración

El proyecto emplea `pnpm` como gestor de paquetes principal (según su `pnpm-lock.yaml`), junto con la configuración de Webpack y Babel para el empaquetado.

## Prerrequisitos

Asegúrate de contar con las siguientes herramientas en tu entorno local antes de continuar:

- **Node.js** (v18 o superior recomendado)
- **pnpm** instalado globalmente. Si no lo tienes, instálalo vía npm:
  ```bash
  npm install -g pnpm
  ```
- **Git**

## Instalación y Ejecución

Sigue estos pasos para desplegar el entorno de desarrollo en tu máquina:

1. **Clonar el repositorio:**
   ```bash
   git clone https://codeberg.org/aalvarado/Terra-QGIS.git
   ```

2. **Acceder a la carpeta frontend:**
   ```bash
   cd Terra-QGIS/Terra-App
   ```

3. **Instalar dependencias:**
   ```bash
   pnpm install
   ```
   *(Nota: También es compatible con `yarn` o `npm` si se prefiere).*

4. **Levantar el entorno de desarrollo:**
   ```bash
   pnpm start
   ```
   Esto ejecutará en paralelo la actualización de traducciones, íconos, temas y lanzará `webpack serve`. 
   Una vez completado el compilado inicial, la aplicación estará disponible y observando cambios en:
   **http://localhost:8081**

5. **Construir para Producción:**
   Para generar la carpeta final (bundle) con los archivos minificados y optimizados listos para su despliegue web:
   ```bash
   pnpm run build
   ```
   Esto generará los recursos compilados dentro del directorio de distrubición (generalmente configurado en webpack).
