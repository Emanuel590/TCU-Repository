<div align="center">

# 🤝 Plataforma Comunitaria TCU

**Sitio público y panel administrativo para una organización comunitaria, desarrollado como Trabajo Comunal Universitario (TCU).**

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel_13-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![PHP](https://img.shields.io/badge/PHP_8.3-777BB4?style=for-the-badge&logo=php&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

🚧 *En desarrollo activo*

</div>

---

## 📌 Sobre el proyecto

La organización necesitaba un lugar para mostrar a la comunidad sus actividades y recibir donaciones, y a la vez un panel interno para llevar sus finanzas y usuarios. Este proyecto resuelve las dos cosas con un monorepo:

- **`Front-TCU/`**: SPA en React + TypeScript con dos experiencias: sitio público y dashboard administrativo.
- **`API-TCU/`**: API REST en Laravel 13.

## ✨ Funcionalidades y avance

- [x] Arquitectura modular del frontend y API base en Laravel
- [x] Dashboard administrativo: header, sidebar, tarjetas de métricas y gráficos (barras y donut con ApexCharts)
- [ ] Sitio público: Inicio, *Quiénes somos*, *Contáctenos*
- [ ] Actividades de la organización (públicas y administración)
- [ ] Donaciones
- [ ] Gestión de finanzas y usuarios

## 🏗️ Arquitectura

El frontend usa **screaming architecture**: las carpetas dicen *qué hace* el sistema, no qué framework usa.

```
Front-TCU/src/
├── global/                 # Recursos compartidos
├── layouts/
│   ├── Dashboard/          # Header, sidebar, cards, gráficos, tablas
│   └── LayoutCliente/      # Layout del sitio público
└── modules/
    ├── Actividades/        # Cada módulo: components · hooks · services · types · utils
    ├── Donaciones/
    ├── Finanzas/
    ├── Usuarios/
    └── ...
```

## 🚀 Cómo correrlo

**Frontend**
```bash
cd Front-TCU
npm install
npm run dev
```

**API**
```bash
cd API-TCU
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

## 👨‍💻 Autor

**Emanuel Pérez** ([@Emanuel590](https://github.com/Emanuel590))

## 📄 Licencia

[MIT](LICENSE)
