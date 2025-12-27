# GeneraIA - Automatización Empresarial Sin Excusas

Landing page oficial de GeneraIA: Consultoría estratégica + Agentes IA + Workflows n8n.

## 🚀 Stack Tecnológico

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS (Paleta Cyberpunk Enterprise)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Docker + Nginx (Coolify/Contabo ready)

## 🏗️ Arquitectura

```
generaia-web/
├── Dockerfile              # Multi-stage build optimizado
├── nginx.conf              # Configuración Nginx con soporte React Router
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Navegación con glassmorphism
│   │   ├── Hero.jsx        # Hero con grafo de nodos animado
│   │   ├── Services.jsx    # Bento Grid asimétrico
│   │   ├── Manifesto.jsx   # Filosofía "honestidad brutal"
│   │   └── Footer.jsx      # Footer minimalista
│   ├── App.jsx
│   ├── index.css           # Tailwind + Custom utilities
│   └── main.jsx
└── tailwind.config.js      # Tema dark + Paleta custom
```

## 🎨 Filosofía de Diseño: "Vibecoding"

- **Fondo**: Slate 950 (#020617) con grid pattern
- **Primario**: Indigo 500 (Acción)
- **Acento**: Emerald 400 (Rentabilidad/ROI)
- **Glassmorphism**: Transparencia + Backdrop blur
- **Tipografía**: JetBrains Mono (code) + Inter (sans)

## 🛠️ Desarrollo Local

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

## 🐳 Deployment con Docker

```bash
# Build de la imagen
docker build -t generaia-web .

# Ejecutar contenedor
docker run -p 80:80 generaia-web
```

## 🚢 Deploy en Coolify

1. Conecta este repositorio a Coolify
2. Coolify detectará automáticamente el Dockerfile
3. Deploy automático en cada push a `main`

## 📊 Métricas de Rendimiento

- **Lighthouse Score**: 95+
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.0s
- **Bundle Size**: < 200KB (gzipped)

## 🧠 Filosofía GeneraIA

> "No vendemos horas. Vendemos resultados. Si no hay ROI, no hay trato."

- ✅ Honestidad brutal
- ✅ Obsesión por el ROI
- ✅ Velocidad de ejecución (MVP en 2 semanas)
- ✅ Transparencia total

## 📝 License

© 2025 GeneraIA. Hecho con código, no con promesas.

---

**Built with** ⚡ **Vite** + ⚛️ **React** + 🎨 **Tailwind CSS**
