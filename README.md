Markdown
# 🕹️ Game Center | T1-React con Bootstrap 5

Interfaz web construida con **React 19**, **Vite 8**, **Bootstrap 5** y **Bootstrap Icons**, estructurada bajo una arquitectura modular organizada por funcionalidades (*Feature-Based Architecture*) tomando como referencia `T1_React-main` y configurada para desplegarse sin fricciones en **Vercel**.

## ⚙️ Stack tecnológico

- **React 19** — Desarrollo de la interfaz de usuario basada en componentes funcionales y reutilizables.
- **Vite 8** — Servidor de desarrollo ultrarrápido y empaquetador optimizado para producción.
- **Bootstrap 5 + Bootstrap Icons** — Sistema de rejilla responsivo, componentes interactivos, utilidades de estilo e iconografía.
- **React Router DOM** — Enrutamiento tipo SPA con importación dinámica (`lazy` / `Suspense`).
- **Vite PWA** — Integración para soporte de Aplicación Web Progresiva.
- **Oxlint** — Linter para verificación estática y calidad del código.

## 📂 Organización de carpetas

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
💻 Comandos de ejecución
Bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
🌐 Despliegue en Vercel
El repositorio incorpora el archivo vercel.json configurado con reglas rewrites apuntando a /index.html, evitando errores 404 al recargar o navegar directamente por las rutas de react-router-dom en producción.

Enlace para ejecutar Vercel: https://t1-react.vercel.app/

👨‍💻 Autor
Elián Mendoza Arango
