# 🐳 Guía de Configuración - Assessment Platform

Esta guía te ayudará a configurar el entorno de desarrollo dockerizado de la plataforma de evaluación técnica en **Windows**, **macOS** (incluyendo Apple Silicon) y **Linux**.

## 📋 Requisitos Previos

### Todos los Sistemas Operativos

1. **Docker Desktop** o **Docker Engine + Docker Compose**
   - **Windows/Mac**: Descarga [Docker Desktop](https://www.docker.com/products/docker-desktop/)
   - **Linux**: Instala Docker Engine y Docker Compose:
     ```bash
     # Ubuntu/Debian
     sudo apt-get update
     sudo apt-get install docker.io docker-compose
     sudo usermod -aG docker $USER
     # Reinicia sesión o ejecuta: newgrp docker
     ```

2. **Git** (para clonar el repositorio si es necesario)

### Verificar Instalación

```bash
docker --version
docker-compose --version
```

## 🚀 Inicio Rápido

### 1. Clonar/Navegar al Proyecto

```bash
cd assessment-platform
```

### 2. Construir y Levantar los Contenedores

```bash
cd docker
docker-compose up --build
```

Este comando:
- Construye la imagen de la aplicación con todas las herramientas necesarias
- Levanta el servicio Docker-in-Docker (DinD)
- Inicia la aplicación en modo desarrollo
- Configura hot reloading automático

### 3. Acceder a la Aplicación

Abre tu navegador y visita:
```
http://localhost:3000
```

## 🔧 Comandos Útiles

### Levantar en Segundo Plano

```bash
docker-compose up -d
```

### Ver Logs

```bash
# Todos los servicios
docker-compose logs -f

# Solo la aplicación
docker-compose logs -f app

# Solo Docker DinD
docker-compose logs -f docker
```

### Detener los Contenedores

```bash
docker-compose down
```

### Detener y Eliminar Volúmenes (Limpieza Completa)

```bash
docker-compose down -v
```

**⚠️ ADVERTENCIA**: Esto eliminará todos los datos de Docker (imágenes, contenedores, volúmenes) creados dentro del contenedor DinD.

### Reconstruir la Imagen

```bash
docker-compose build --no-cache
```

### Ejecutar Comandos Dentro del Contenedor

```bash
# Acceder a la shell del contenedor de la app
docker-compose exec app bash

# Ejecutar un comando específico
docker-compose exec app node --version
```

### Verificar Docker-in-Docker

```bash
# Acceder al contenedor de la app
docker-compose exec app bash

# Dentro del contenedor, verificar que Docker funciona
docker ps
docker images
```

## 🏗️ Arquitectura del Entorno

```
┌─────────────────────────────────────────┐
│         Tu Máquina (Host)               │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │   Contenedor: app                │  │
│  │   - Node.js + Express            │  │
│  │   - Terminal interactiva (PTY)   │  │
│  │   - Herramientas Linux completas │  │
│  │   - DOCKER_HOST=tcp://docker:2375│  │
│  └──────────────────────────────────┘  │
│              │                          │
│              │ TCP:2375                 │
│              ▼                          │
│  ┌──────────────────────────────────┐  │
│  │   Contenedor: docker (DinD)      │  │
│  │   - Docker Daemon aislado        │  │
│  │   - Privileged mode              │  │
│  │   - Volumen persistente          │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

## 🔒 Seguridad y Aislamiento

### ¿Por qué Docker-in-Docker?

- **Aislamiento Total**: Las pruebas destructivas (formatear discos, borrar usuarios, etc.) se ejecutan dentro del contenedor, no en tu máquina host.
- **Pruebas de Docker**: Las pruebas que crean/borran contenedores Docker usan el daemon DinD, no el Docker de tu host.
- **Ambiente Limpio**: Cada vez que reinicias los contenedores, tienes un ambiente limpio.

### Configuración de Red

Los contenedores se comunican a través de una red Docker privada (`assessment-network`). El contenedor `app` se conecta al daemon Docker a través de TCP en `tcp://docker:2375`.

## ⚠️ Notas Importantes

### Distribución Linux Base

El contenedor usa **Debian Bullseye** como base. Algunas pruebas pueden requerir herramientas específicas de Red Hat/CentOS (como `dnf` o `yum`). Si necesitas estas herramientas:

1. **Opción 1**: Adapta las pruebas para usar `apt-get` (equivalente de Debian)
2. **Opción 2**: Cambia la imagen base en el Dockerfile a una distribución Red Hat/CentOS (requiere ajustes adicionales)

### Pruebas Destructivas

Todas las pruebas destructivas (formatear discos, borrar usuarios, etc.) se ejecutan **dentro del contenedor**, no en tu máquina host. Esto garantiza que tu sistema operativo esté seguro.

## 🛠️ Solución de Problemas

### Problema: "Cannot connect to Docker daemon"

**Solución**:
1. Verifica que el servicio `docker` (DinD) esté corriendo:
   ```bash
   docker-compose ps
   ```
2. Verifica los logs del servicio DinD:
   ```bash
   docker-compose logs docker
   ```
3. Reinicia los servicios:
   ```bash
   docker-compose restart
   ```

### Problema: "Permission denied" en comandos que requieren sudo

**Solución**: El usuario `appuser` dentro del contenedor tiene permisos sudo sin contraseña. Si aún tienes problemas:
```bash
docker-compose exec app sudo whoami
```

### Problema: La terminal no se conecta

**Solución**:
1. Verifica que el puerto 3000 no esté en uso:
   ```bash
   # Linux/Mac
   lsof -i :3000
   # Windows
   netstat -ano | findstr :3000
   ```
2. Cambia el puerto en `docker-compose.yml` si es necesario:
   ```yaml
   ports:
     - "3001:3000"  # Usa 3001 en el host
   ```

### Problema: Cambios en el código no se reflejan (Hot Reload)

**Solución**:
1. Verifica que los volúmenes estén montados correctamente:
   ```bash
   docker-compose exec app ls -la /app
   ```
2. Asegúrate de que el archivo existe en el host y está siendo montado.

### Problema: Build falla en Mac Apple Silicon (M1/M2/M3)

**Solución**: La imagen base `node:lts-bullseye` soporta multi-arquitectura. Si tienes problemas:
1. Verifica que Docker Desktop esté usando la arquitectura correcta:
   ```bash
   docker version
   ```
2. Fuerza la plataforma en `docker-compose.yml`:
   ```yaml
   services:
     app:
       platform: linux/amd64  # o linux/arm64
   ```

### Problema: DinD no inicia (privileged mode)

**Solución**: 
- En **Docker Desktop**: Ve a Settings → General → "Use the WSL 2 based engine" (Windows) o verifica que Docker Desktop tenga permisos suficientes (macOS).
- En **Linux**: Asegúrate de que Docker tenga permisos para ejecutar contenedores privileged.

## 📝 Notas de Desarrollo

### Hot Reloading

Los archivos del proyecto están montados como volúmenes, por lo que los cambios en el código se reflejan inmediatamente. Sin embargo, si instalas nuevas dependencias de npm, necesitarás:

1. Instalar dentro del contenedor:
   ```bash
   docker-compose exec app npm install nueva-dependencia
   ```

2. O reconstruir la imagen:
   ```bash
   docker-compose build app
   docker-compose up -d
   ```

### Persistencia de Datos

- **Código fuente**: Se monta desde el host (hot reload)
- **node_modules**: Se mantiene en el contenedor (no se monta desde el host)
- **Datos de Docker DinD**: Se almacenan en el volumen `docker-data` (persiste entre reinicios)

### Limpieza de Recursos

Para liberar espacio después de desarrollo intensivo:

```bash
# Limpiar contenedores detenidos
docker-compose down

# Limpiar imágenes no utilizadas
docker image prune -a

# Limpiar volúmenes no utilizados (CUIDADO: elimina datos)
docker volume prune
```

## 🎯 Próximos Pasos

1. **Desarrollo**: Edita el código en tu editor favorito, los cambios se reflejan automáticamente.
2. **Pruebas**: Ejecuta las evaluaciones en `http://localhost:3000` - todas las pruebas destructivas están aisladas.
3. **Debugging**: Usa `docker-compose logs -f app` para ver los logs en tiempo real.

## 📚 Recursos Adicionales

- [Documentación de Docker Compose](https://docs.docker.com/compose/)
- [Docker-in-Docker (DinD)](https://hub.docker.com/_/docker)
- [Node.js Docker Best Practices](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)

---

**¿Problemas?** Revisa los logs con `docker-compose logs` y verifica que todos los servicios estén corriendo con `docker-compose ps`.

