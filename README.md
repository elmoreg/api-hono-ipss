# IPSS API - Hono

Este repositorio contiene la API del proyecto IPSS, construida con [Hono](https://hono.dev/) y configurada con TypeScript para un desarrollo rápido y robusto.

## 🚀 Características

- **Rápida y Ligera**: Construida sobre Hono, diseñada para ofrecer el mejor rendimiento.
- **TypeScript First**: Tipado estático en todo el proyecto.
- **Recarga Automática**: Configurado con `nodemon` y `ts-node`.
- **Compilación Optimizada**: Uso de `tsup` para generar bundles ligeros en formatos CJS y ESM.

## 🛠️ Tecnologías

- [Hono](https://hono.dev/) - Framework web ultra rápido.
- [TypeScript](https://www.typescriptlang.org/) - Superconjunto de JavaScript.
- [tsup](https://tsup.egoist.dev/) - Empaquetador de TypeScript simplificado.
- [Node.js](https://nodejs.org/) con `@hono/node-server`.

## 📦 Instalación

Primero, clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/elmoreg/api-hono-ipss.git
cd api-hono-ipss
yarn install
```

## ⌨️ Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

- `yarn dev`: Inicia el servidor en modo desarrollo con recarga automática (HMR).
- `yarn build`: Compila el proyecto para producción en la carpeta `dist/`.
- `yarn start`: Ejecuta la versión compilada del servidor.
- `yarn type-check`: Ejecuta la verificación de tipos de TypeScript.

## 📁 Estructura del Proyecto

- `src/`: Contiene el código fuente de la API.
  - `index.ts`: Punto de entrada de la aplicación.
- `nodemon.json`: Configuración para el entorno de desarrollo.
- `tsconfig.json`: Configuración de TypeScript.
- `tsup.config.ts`: Configuración del empaquetador (opcional, configurado vía flags en package.json).

---
Desarrollado por [elmoreg](https://github.com/elmoreg).
