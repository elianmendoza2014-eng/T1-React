# 🎮 Game Center | T1-React con Bootstrap 5

Aplicación web desarrollada con **React 19**, **Vite 8**, **Bootstrap 5** y **Bootstrap Icons**, replicando la arquitectura modular por funcionalidades (*Feature-Based Architecture*) de `T1_React-main` y preparada para despliegue directo en **Vercel**.

## 🛠️ Tecnologías utilizadas

- **React 19** — Biblioteca principal para construir interfaces mediante componentes funcionales.
- **Vite 8** — Entorno de desarrollo rápido y empaquetado optimizado.
- **Bootstrap 5 + Bootstrap Icons** — Sistema de grillas responsivo, componentes, utilidades CSS/JS e íconos.
- **React Router DOM** — Navegación SPA con carga diferida (`lazy` / `Suspense`).
- **Vite PWA** — Soporte para Progressive Web App.
- **Oxlint** — Análisis estático del código.

## 📁 Estructura del proyecto

```text
T1-React/
├── public/
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── features/
│   │   ├── auth/
│   │   │   └── components/
│   │   │       ├── Contrasena.jsx
│   │   │       ├── Login.jsx
│   │   │       └── Registrer.jsx
│   │   └── landing/
│   │       └── components/
│   │           ├── Footer.jsx
│   │           ├── Header.jsx
│   │           ├── Main.jsx
│   │           ├── Props.jsx
│   │           └── Rickandmorty.jsx
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── README.md
```

## 🚀 Scripts disponibles

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

## ▲ Despliegue en Vercel

El proyecto incluye `vercel.json` con `rewrites` hacia `/index.html` para que las rutas de `react-router-dom` funcionen correctamente al recargar cualquier vista en producción.
