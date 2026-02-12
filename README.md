# Portfolio Personal - Portafolio Profesional

Portafolio personal profesional con diseño gótico elegante, desarrollado con Angular 19, PrimeNG y Tailwind CSS.

## 🎨 Características

- **Diseño Gótico Profesional**: Paleta de colores oscuros con gradientes morados y negros
- **3 Roles de Usuario**:
  - **Administrador**: Gestión completa de proyectos y colaboradores
  - **Colaborador**: Acceso limitado (futuro)
  - **Usuario/Visitante**: Visualización del portafolio público

- **Secciones del Portafolio**:
  - Aplicaciones Móviles (APKs)
  - Páginas Web
  - Juegos

- **Panel de Administración**:
  - Agregar/Eliminar proyectos
  - Gestionar colaboradores
  - Interfaz intuitiva con tabs

## 🚀 Instalación

```bash
cd portfolio-app
npm install --legacy-peer-deps
```

## 💻 Desarrollo

```bash
npm start
```

Navega a `http://localhost:4200/`

## 🔐 Credenciales de Prueba

**Administrador:**
- Email: `admin@portfolio.com`
- Password: `admin123`

## 📁 Estructura del Proyecto

```
src/app/
├── core/
│   ├── models/          # Modelos de datos (User, Project)
│   ├── services/        # Servicios (Auth, Project)
│   └── guards/          # Guards de protección de rutas
├── features/
│   ├── home/           # Página principal del portafolio
│   ├── admin/          # Panel de administración
│   └── auth/           # Login
└── shared/
    └── components/     # Componentes compartidos (Navbar)
```

## 🎨 Paleta de Colores Gótica

- **gothic-dark**: #0a0a0a
- **gothic-darker**: #050505
- **gothic-purple**: #2d1b4e
- **gothic-purple-light**: #4a2d6e
- **gothic-accent**: #8b5cf6
- **gothic-accent-light**: #a78bfa

## 🛠️ Tecnologías

- Angular 19
- PrimeNG 21
- Tailwind CSS 3
- TypeScript
- Signals API

## 📝 Próximas Mejoras

- [ ] Integración con backend real
- [ ] Subida de imágenes
- [ ] Rol de colaborador funcional
- [ ] Autenticación JWT
- [ ] Base de datos
- [ ] Animaciones avanzadas
- [ ] Modo claro/oscuro
- [ ] Internacionalización

## 🎯 Uso

1. **Visitante**: Accede a la página principal para ver todos los proyectos
2. **Admin**: Inicia sesión en `/auth/login` para acceder al panel de administración
3. **Gestión**: Agrega proyectos con imágenes, descripciones, tecnologías y links

---

Desarrollado con ❤️ usando Angular
