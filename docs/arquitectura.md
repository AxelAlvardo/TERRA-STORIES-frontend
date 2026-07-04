# Estructura del Proyecto

El proyecto está diseñado bajo una arquitectura modular y basada en componentes de React, utilizando la estructura estándar extendida de QWC2. 

A continuación se detalla la función de los directorios más importantes dentro de la carpeta frontend `Terra-App`:

```text
Terra-App/
├── actions/       # Acciones de Redux para la manipulación y el despacho del estado global.
├── components/    # Componentes base y de UI de React reutilizables a lo largo de la aplicación.
├── plugins/       # Módulos funcionales acoplables al cliente web, como herramientas de medición, mapas 3D y formularios de reportes.
├── reducers/      # Funciones puras para manejar las mutaciones de estado de Redux en base a las acciones.
├── selectors/     # Funciones de memoización mediante Reselect para consultar datos específicos del store global.
├── stores/        # Configuración del Store global de Redux y middlewares (ej. thunk o logger).
├── utils/         # Utilidades generales, incluyendo funciones para el manejo de CSRF, peticiones de red y conversores de coordenadas.
├── static/        # Archivos estáticos y de configuración pública (imágenes, temas, traducciones).
└── scripts/       # Scripts internos para el proceso de build, actualización de traducciones e iconografía.
```

## Arquitectura de Aplicación

Terra App hace uso intensivo de **React** y de un store centralizado de **Redux** para gestionar el estado de los componentes del mapa y de la sesión del cliente. Gran parte de la lógica de interfaz de usuario más compleja (como la ventana de reportes y las leyendas del mapa) está contenida dentro de la carpeta `plugins/`, lo que permite habilitarlos o deshabilitarlos mediante configuraciones (`appConfig.js` o configuraciones del servidor) sin alterar la base (core) de QWC2.
