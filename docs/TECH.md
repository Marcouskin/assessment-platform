# Evaluación de Competencias Técnicas

Plataforma de evaluación técnica interactiva con terminal en tiempo real, diseñada para validar y certificar competencias técnicas en diversas herramientas y tecnologías.

## 🚀 Características

- **Sistema de Evaluación**: Menú de selección con múltiples tecnologías
- **Evaluaciones Completas**: Linux (15 pruebas) y Git (12 pruebas) disponibles
- **Terminal Interactiva Real**: Terminal funcional conectada al sistema mediante `node-pty`
- **Navegación de Pruebas**: Botones para avanzar/retroceder entre pruebas
- **Validación Automática**: Sistema de validación específico para cada prueba ejecutado en el backend
- **Resultados de Evaluación**: Componente visual con gráfico donut y feedback profesional
- **Interfaz Split-Screen**: Panel izquierdo con instrucciones y tareas, panel derecho con terminal
- **Comunicación Real-time**: Socket.io para comunicación bidireccional
- **Paneles Redimensionables**: Ajusta el tamaño de los paneles según tus necesidades

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- npm o yarn
- macOS o Linux (configurado para usar `zsh` o `bash`)
- Permisos sudo (requerido para la mayoría de las pruebas)

## 🛠️ Instalación

1. **Instalar dependencias:**

```bash
npm install
```

Esto instalará:
- `express` - Servidor web
- `socket.io` - Comunicación real-time
- `node-pty` - Emulación de terminal PTY

## ▶️ Ejecución

1. **Iniciar el servidor:**

```bash
npm start
```

2. **Abrir en el navegador:**

Navega a: `http://localhost:3000`

## 📖 Uso

### Vista Home

Al iniciar la aplicación, verás el título "Evaluación de Competencias Técnicas" y un menú con tarjetas de diferentes tecnologías:
- **Linux** (15 pruebas) - Validación de competencias en administración de sistemas
- **Git** (12 pruebas) - Validación de competencias en control de versiones
- **Docker** (12 pruebas) - Validación de competencias en containerización de aplicaciones
- Kubernetes (próximamente)
- Ansible (próximamente)
- Terraform (próximamente)

Haz clic en "Comenzar Evaluación" en cualquier tecnología disponible.

### Vista Prueba

Una vez dentro de un curso, verás:

- **Panel Izquierdo:**
  - Navegación de pruebas (Anterior/Siguiente/Inicio)
  - Misión de la prueba
  - Lista de tareas a realizar
  - Botón "Validar Tarea" para verificar el progreso

- **Panel Derecho:**
  - Terminal interactiva completamente funcional
  - Puedes escribir comandos directamente

### Funcionalidades

1. **Escribir Comandos:**
   - Escribe comandos directamente en la terminal como en una terminal normal
   - Los comandos se ejecutan en tiempo real en el servidor

2. **Navegar entre Pruebas:**
   - Usa los botones "Anterior" y "Siguiente" para cambiar de prueba
   - El contenido se actualiza dinámicamente sin recargar la página

3. **Validar Tareas:**
   - Haz clic en "Validar Tarea" después de completar las tareas
   - El sistema ejecutará validaciones específicas en el backend
   - Recibirás feedback inmediato con mensajes de éxito o error

4. **Resultados de Evaluación:**
   - Al completar todas las pruebas de una herramienta, verás un componente de resultados
   - Gráfico donut animado mostrando el porcentaje de éxito
   - Nivel de competencia y observación profesional basada en tu puntaje

5. **Ajustar Paneles:**
   - Arrastra el resizer entre los paneles para ajustar su tamaño
   - Los paneles se pueden redimensionar entre 20% y 80% del ancho

## 🔧 Estructura del Proyecto

```
assessment-platform/
├── src/
│   ├── server.js          # Backend: Express + Socket.io + node-pty + validaciones
│   ├── client.js          # Frontend: Gestión de vistas, navegación, xterm.js, marked
│   ├── courses.js         # Arquitectura de datos: Cursos y pruebas
│   └── public/
│       ├── index.html     # Estructura HTML con vistas Home y Prueba
│       ├── styles.css    # Estilos CSS para todas las vistas
│       └── images/       # Imágenes de tecnologías
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── docs/                  # Documentación
├── package.json           # Dependencias del proyecto
└── package-lock.json
```

## 📚 Evaluaciones Disponibles

### Linux - Administración de Sistemas

15 pruebas organizadas en 4 bloques temáticos orientadas a validar competencias en administración de sistemas Linux (Red Hat EX200 - RHCSA):

### Bloque 1: Fundamentos y Gestión de Accesos

**Prueba 1: Gestión Avanzada de Archivos**
- Localizar, filtrar y archivar información dispersa en el sistema
- Buscar archivos grandes, filtrar logs y crear archivos comprimidos

**Prueba 2: Administración de Identidades**
- Crear usuarios y grupos con requisitos de seguridad estrictos
- Configurar UIDs, GIDs, shells y políticas de expiración

**Prueba 3: Ingeniería de Permisos y Colaboración**
- Configurar permisos básicos y especiales (SGID, Sticky Bit)
- Crear entornos de trabajo colaborativos seguros

**Prueba 4: Control de Acceso Granular (ACLs)**
- Implementar Access Control Lists para permisos granulares
- Configurar ACLs por defecto para herencia

### Bloque 2: Operación del Sistema

**Prueba 5: Gestión de Software y Repositorios**
- Configurar repositorios y gestionar paquetes
- Instalar paquetes y grupos de software

**Prueba 6: Control de Servicios y Arranque**
- Gestionar servicios systemd
- Configurar targets de inicio del sistema

**Prueba 7: Automatización y Procesos**
- Programar tareas con cron
- Gestionar prioridades de procesos (nice)

**Prueba 8: Tuning y Logs**
- Configurar journal persistente
- Ajustar parámetros del kernel

### Bloque 3: Almacenamiento (Storage)

**Prueba 9: Particionamiento Estándar**
- Crear y formatear particiones
- Configurar montajes persistentes

**Prueba 10: Gestión de Swap**
- Crear y activar áreas de intercambio
- Configurar swap persistente

**Prueba 11: LVM - Creación**
- Crear Physical Volumes, Volume Groups y Logical Volumes
- Formatear y montar sistemas de archivos LVM

**Prueba 12: LVM - Gestión y Redimensionamiento**
- Extender volúmenes lógicos en caliente
- Redimensionar sistemas de archivos sin desmontar

### Bloque 4: Redes y Seguridad Avanzada

**Prueba 13: Networking y Hostname**
- Configurar hostname y conexiones de red estáticas
- Configurar gateway y DNS

**Prueba 14: Seguridad de Red (Firewall)**
- Configurar firewall-cmd y zonas
- Abrir puertos y bloquear subredes

**Prueba 15: Contenedores y SELinux (El Desafío Final)**
- Configurar SELinux en modo Enforcing
- Desplegar contenedores con Podman
- Integrar contenedores con systemd

### Git - Control de Versiones

12 pruebas organizadas en 4 bloques temáticos orientadas a validar competencias en control de versiones con Git:

#### Bloque 1: Higiene y Flujo Básico

**Prueba 1: Configuración e Identidad**
- Configurar identidad global (nombre, email, editor)
- Crear alias personalizados

**Prueba 2: El Staging Area (Index)**
- Gestionar el área de staging
- Configurar .gitignore

**Prueba 3: Enmiendas Rápidas**
- Corregir commits con --amend
- Modificar mensajes y archivos del último commit

#### Bloque 2: Ramas y Trabajo en Equipo

**Prueba 4: Gestión de Ramas**
- Crear, cambiar y eliminar ramas
- Navegar entre ramas

**Prueba 5: Fusiones (Merges)**
- Realizar merges no-fast-forward
- Integrar cambios de ramas

**Prueba 6: Resolución de Conflictos**
- Resolver conflictos de merge
- Editar archivos en conflicto

**Prueba 7: Stashing**
- Guardar cambios temporalmente
- Limpiar el directorio de trabajo

#### Bloque 3: Manipulación de Historia (Nivel Experto)

**Prueba 8: Rebase Interactivo (Squash)**
- Unificar múltiples commits
- Limpiar historial

**Prueba 9: Cherry-Pick**
- Aplicar commits específicos
- Extraer cambios de ramas

**Prueba 10: Reset y Recuperación**
- Soft reset vs Hard reset
- Recuperar trabajo perdido

#### Bloque 4: Debugging y Rescate (Nivel Dios)

**Prueba 11: Git Bisect**
- Búsqueda binaria de bugs
- Identificar commits problemáticos

**Prueba 12: Reflog (El Salvador)**
- Recuperar commits perdidos
- Restaurar historial eliminado

### Docker - Containerización de Aplicaciones

12 pruebas organizadas en 5 bloques temáticos orientadas a validar competencias en containerización con Docker:

#### Bloque 1: Ciclo de Vida y Gestión Básica

**Prueba 1: Higiene de Entorno**
- Limpiar contenedores detenidos e imágenes dangling
- Liberar recursos del sistema

**Prueba 2: Ejecución e Interactividad**
- Desplegar contenedores efímeros con --rm
- Configurar contenedores interactivos

**Prueba 3: Gestión de Puertos y Variables**
- Exponer puertos del contenedor al host
- Inyectar variables de entorno

#### Bloque 2: Persistencia y Almacenamiento

**Prueba 4: Bind Mounts (Host-to-Container)**
- Montar directorios del host en contenedores
- Configurar permisos de solo lectura

**Prueba 5: Volúmenes Gestionados (Docker Volumes)**
- Crear y gestionar volúmenes Docker
- Asegurar persistencia de datos

#### Bloque 3: Networking Avanzado

**Prueba 6: Redes Privadas y DNS Interno**
- Crear redes personalizadas tipo bridge
- Resolución de nombres entre contenedores

**Prueba 7: Conexión Legacy (Links) y Host Network**
- Configurar contenedores con red del host
- Modos especiales de networking

#### Bloque 4: Ingeniería de Imágenes (Dockerfile)

**Prueba 8: Dockerfile Básico**
- Crear Dockerfiles para aplicaciones Python
- Construir imágenes personalizadas

**Prueba 9: Optimización y Capas (Layers)**
- Reducir tamaño de imágenes
- Optimizar caché de capas

**Prueba 10: Multi-Stage Builds (Nivel Experto)**
- Crear imágenes minimalistas para producción
- Separar etapas de build y runtime

#### Bloque 5: Orquestación Local (Docker Compose)

**Prueba 11: Definición de Stack (Compose)**
- Definir arquitecturas de microservicios
- Configurar dependencias entre servicios

**Prueba 12: Despliegue y Troubleshooting**
- Levantar stacks completos
- Diagnosticar y resolver problemas de conexión

## 🎯 Arquitectura Técnica

### Gestión de Estado y Vistas

La aplicación utiliza un sistema de vistas simple:

- **Vista Home**: Menú de selección de cursos (grid de tarjetas)
- **Vista Prueba**: Interfaz split-screen con instrucciones y terminal

El cambio entre vistas se maneja con clases CSS (`active`).

### Arquitectura de Datos

El archivo `courses.js` contiene toda la estructura de cursos:

```javascript
const courses = {
  linux: {
    id: 'linux',
    title: 'Linux',
    levels: [
      {
        id: 1,
        title: 'Prueba 1: ...',
        markdown: '...',
        tasks: [...],
        validationId: 'linux-prueba-1'
      },
      // ...
    ]
  }
};
```

### Sistema de Validación

El backend implementa validaciones dinámicas basadas en `validationId`:

- Cada prueba tiene un `validationId` único (formato: `linux-prueba-X`)
- El endpoint `/verify-step` recibe el `validationId` en el body
- Un mapa de funciones ejecuta la validación correspondiente
- Las validaciones usan comandos de shell para verificar el estado del sistema
- Retorna mensajes específicos de éxito o error según el resultado

### Validaciones Backend

Cada prueba tiene validaciones específicas que verifican:

- Existencia de archivos y directorios
- Contenido de archivos
- Permisos y ACLs
- Usuarios y grupos con UIDs/GIDs específicos
- Configuración de servicios systemd
- Estado de LVM y sistemas de archivos
- Configuración de red y firewall
- Contextos SELinux
- Y más...

## 🔍 Endpoint de Verificación

El endpoint `/verify-step` (POST) recibe:

```json
{
  "validationId": "linux-prueba-1"
}
```

Y retorna:

```json
{
  "success": true,
  "message": "¡Excelente! Sabes filtrar y comprimir datos como un profesional."
}
```

O en caso de error:

```json
{
  "success": false,
  "message": "Error: El archivo comprimido no contiene los archivos correctos o el filtro de texto es inexacto."
}
```

## 🎨 Personalización

### Agregar Nuevas Pruebas

Edita `courses.js` y agrega nuevas pruebas al array `levels` del curso correspondiente.

### Agregar Nuevos Cursos

Agrega un nuevo objeto en `courses.js` siguiendo la estructura existente.

### Modificar Validaciones

Edita el objeto `validationFunctions` en `server.js` para agregar o modificar validaciones.

### Cambiar Estilos

Modifica `styles.css` para personalizar la apariencia de la interfaz.

## ⚠️ Notas de Seguridad

Este es un prototipo MVP. Para producción, considera:

- Autenticación de usuarios
- Validación y sanitización de comandos
- Límites de recursos (CPU, memoria)
- Sandboxing de la terminal
- Rate limiting
- Validación de permisos para comandos peligrosos
- Logging y auditoría
- Aislamiento de procesos

## 🐛 Solución de Problemas

### La terminal no se conecta

- Verifica que el servidor esté corriendo
- Revisa la consola del navegador para errores
- Asegúrate de que Socket.io se esté cargando correctamente

### La validación falla

- Asegúrate de haber completado todas las tareas de la prueba
- Verifica que los archivos/directorios estén en las rutas correctas
- Revisa los permisos si es necesario
- Algunas validaciones requieren permisos sudo

### Problemas con comandos que requieren sudo

- Algunas pruebas requieren permisos de administrador
- Asegúrate de tener permisos sudo configurados
- En macOS, puede ser necesario configurar el usuario correctamente

## 📝 Licencia

MIT

## 🙏 Contribuciones

Este es un proyecto educativo. Las contribuciones son bienvenidas para:
- Agregar más pruebas a los cursos existentes
- Implementar nuevos cursos
- Mejorar la interfaz de usuario
- Agregar nuevas funcionalidades
- Mejorar las validaciones del backend
