# 🎯 Assessment Platform

Plataforma de evaluación técnica interactiva con terminal en tiempo real, diseñada para validar y certificar competencias técnicas en diversas herramientas y tecnologías.

## 📁 Estructura del Proyecto

```
assessment-platform/
│
├── 📂 src/                          # Código fuente de la aplicación
│   ├── server.js                   # Backend: Express + Socket.io + validaciones
│   ├── client.js                   # Frontend: Gestión de vistas y terminal
│   ├── courses.js                  # Arquitectura de datos: Cursos y pruebas
│   │
│   └── 📂 public/                   # Archivos estáticos servidos al navegador
│       ├── index.html              # Estructura HTML principal
│       ├── styles.css              # Estilos CSS
│       │
│       └── 📂 images/              # Imágenes de tecnologías
│           ├── ansible.png
│           ├── docker.png
│           ├── kubernetes.png
│           └── terraform.png
│
├── 📂 docker/                       # Configuración Docker
│   ├── Dockerfile                  # Imagen de la aplicación
│   └── docker-compose.yml          # Orquestación de contenedores
│
├── 📂 docs/                         # Documentación
│   ├── TECH.md                     # Documentación técnica detallada
│   ├── SETUP.md                    # Guía de configuración inicial
│   └── DOCKER.md                   # Referencia rápida de Docker
│
├── 📂 node_modules/                 # Dependencias de Node.js (generado)
│
├── 📄 package.json                  # Configuración del proyecto
├── 📄 package-lock.json             # Lock de dependencias
├── 📄 README.md                     # Este archivo
├── 📄 .dockerignore                 # Archivos ignorados en build Docker
└── 📄 .gitignore                    # Archivos ignorados en Git
```

### Descripción de Carpetas

- **`src/`**: Código fuente de la aplicación (backend, frontend, datos)
- **`src/public/`**: Archivos estáticos servidos directamente al navegador
- **`docker/`**: Configuración de contenedores (Dockerfile, docker-compose.yml)
- **`docs/`**: Documentación del proyecto

## 🚀 Inicio Rápido

### Opción 1: Con Docker (Recomendado)

```bash
# Construir y levantar contenedores
cd docker
docker-compose up --build -d

# Acceder a la aplicación
# Abre: http://localhost:3000
```

Ver [docs/SETUP.md](docs/SETUP.md) para instrucciones detalladas o [docs/DOCKER.md](docs/DOCKER.md) para comandos rápidos.

### Opción 2: Sin Docker

```bash
# Instalar dependencias
npm install

# Iniciar servidor
npm start

# Acceder a la aplicación
# Abre: http://localhost:3000
```

## 🎯 Características

- **Sistema de Evaluación**: Menú de selección con múltiples tecnologías
- **Evaluaciones Completas**: Linux (15 pruebas), Git (12 pruebas), Docker (12 pruebas)
- **Terminal Interactiva Real**: Terminal funcional conectada al sistema mediante `node-pty`
- **Navegación de Pruebas**: Botones para avanzar/retroceder entre pruebas
- **Validación Automática**: Sistema de validación específico para cada prueba ejecutado en el backend
- **Resultados de Evaluación**: Componente visual con gráfico donut y feedback profesional
- **Interfaz Split-Screen**: Panel izquierdo con instrucciones y tareas, panel derecho con terminal
- **Comunicación Real-time**: Socket.io para comunicación bidireccional
- **Paneles Redimensionables**: Ajusta el tamaño de los paneles según tus necesidades

## 📚 Documentación

- **[docs/TECH.md](docs/TECH.md)**: Documentación técnica detallada (arquitectura, evaluaciones, validaciones)
- **[docs/SETUP.md](docs/SETUP.md)**: Guía completa de configuración inicial (Windows/Mac/Linux)
- **[docs/DOCKER.md](docs/DOCKER.md)**: Referencia rápida de comandos Docker

## 🛠️ Tecnologías

- **Backend**: Node.js, Express, Socket.io, node-pty
- **Frontend**: Vanilla JavaScript, xterm.js, marked.js
- **Containerización**: Docker, Docker Compose, Docker-in-Docker (DinD)

## 📋 Requisitos

- Node.js (v14 o superior) - Solo si ejecutas sin Docker
- Docker Desktop o Docker Engine + Docker Compose - Para ejecutar con Docker
- macOS, Linux o Windows - Compatible con todos los sistemas operativos

## 🔒 Seguridad

Este es un prototipo MVP. Para producción, considera:
- Autenticación de usuarios
- Validación y sanitización de comandos
- Límites de recursos (CPU, memoria)
- Sandboxing de la terminal
- Rate limiting
- Logging y auditoría

## 📝 Licencia

MIT

## 🙏 Contribuciones

Las contribuciones son bienvenidas para:
- Agregar más pruebas a los cursos existentes
- Implementar nuevos cursos
- Mejorar la interfaz de usuario
- Agregar nuevas funcionalidades
- Mejorar las validaciones del backend

