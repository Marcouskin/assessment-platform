# 🐳 Guía de Contenerización - Assessment Platform

Guía rápida para trabajar con la plataforma dockerizada.

## 🚀 Inicio Rápido

```bash
# Construir y levantar los contenedores
cd docker
docker-compose up --build -d

# Acceder a la aplicación
# Abre: http://localhost:3000
```

## 📋 Comandos Esenciales

### Gestión de Contenedores

```bash
# Desde el directorio docker/
cd docker

# Levantar en segundo plano
docker-compose up -d

# Detener contenedores
docker-compose down

# Detener y eliminar volúmenes (limpieza completa)
docker-compose down -v

# Reiniciar contenedores
docker-compose restart

# Ver estado
docker-compose ps
```

### Logs y Debugging

```bash
# Ver logs de todos los servicios
docker-compose logs -f

# Logs solo de la aplicación
docker-compose logs -f app

# Logs solo de Docker DinD
docker-compose logs -f docker

# Últimas 50 líneas
docker-compose logs --tail=50 app
```

### Ejecutar Comandos

```bash
# Acceder a la shell del contenedor
docker-compose exec app bash

# Ejecutar comando específico
docker-compose exec app node --version
docker-compose exec app docker ps

# Como root (si es necesario)
docker-compose exec -u root app bash
```

### Reconstrucción

```bash
# Reconstruir sin cache
docker-compose build --no-cache

# Reconstruir y levantar
docker-compose up --build -d
```

## 🏗️ Arquitectura

```
┌─────────────────────────────────────┐
│  Contenedor: app                    │
│  - Node.js + Express                │
│  - Terminal interactiva (PTY)       │
│  - Herramientas Linux completas     │
│  - DOCKER_HOST=tcp://docker:2375   │
└──────────────┬──────────────────────┘
               │ TCP:2375
               ▼
┌─────────────────────────────────────┐
│  Contenedor: docker (DinD)          │
│  - Docker Daemon aislado           │
│  - Privileged mode                 │
│  - Volumen persistente             │
└─────────────────────────────────────┘
```

## 🔒 Seguridad y Aislamiento

### ¿Por qué Docker-in-Docker?

- **Aislamiento Total**: Las pruebas destructivas (formatear discos, borrar usuarios, etc.) se ejecutan dentro del contenedor, no en tu máquina host.
- **Pruebas de Docker**: Las pruebas que crean/borran contenedores Docker usan el daemon DinD, no el Docker de tu host.
- **Ambiente Limpio**: Cada reinicio de contenedores proporciona un ambiente limpio.

### Configuración de Red

Los contenedores se comunican a través de una red Docker privada (`assessment-network`). El contenedor `app` se conecta al daemon Docker a través de TCP en `tcp://docker:2375`.

## ⚙️ Variables de Entorno

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `DOCKER_HOST` | `tcp://docker:2375` | Endpoint del daemon Docker DinD |
| `NODE_ENV` | `development` | Entorno de Node.js |
| `PORT` | `3000` | Puerto de la aplicación |

## 🛠️ Solución de Problemas

### "Cannot connect to Docker daemon"

```bash
# Verificar que DinD esté corriendo
docker-compose ps

# Ver logs de DinD
docker-compose logs docker

# Reiniciar servicios
docker-compose restart
```

### La terminal muestra prompt de zsh

El Dockerfile ya incluye un `.zshrc` básico. Si aparece el prompt:
- Presiona `0` para crear el archivo y continuar
- O reconstruye: `docker-compose up --build -d`

### Cambios en código no se reflejan

Los archivos están montados como volúmenes. Si no se actualizan:
```bash
# Verificar montaje
docker-compose exec app ls -la /app

# Reiniciar contenedor
docker-compose restart app
```

### Puerto 3000 ocupado

Cambia el puerto en `docker-compose.yml`:
```yaml
ports:
  - "3001:3000"  # Usa 3001 en el host
```

### Build falla en Mac Apple Silicon

La imagen base soporta multi-arquitectura. Si hay problemas:
```bash
# Verificar arquitectura
docker version

# Forzar plataforma (si es necesario)
# Edita docker-compose.yml y agrega:
# platform: linux/amd64
```

## 📦 Volúmenes

| Volumen | Ubicación | Propósito |
|---------|-----------|-----------|
| Código fuente | `.:/app` | Hot reloading |
| node_modules | `/app/node_modules` | Dependencias aisladas |
| Docker data | `docker-data:/var/lib/docker` | Persistencia de DinD |

## 🔄 Hot Reloading

Los cambios en el código se reflejan automáticamente gracias al volumen montado. Sin embargo:

- **Nuevas dependencias npm**: Instalar dentro del contenedor:
  ```bash
  docker-compose exec app npm install nueva-dependencia
  ```

- **Cambios en Dockerfile**: Requiere reconstrucción:
  ```bash
  docker-compose build app
  docker-compose up -d
  ```

## 🧹 Limpieza

```bash
# Limpiar contenedores detenidos
docker-compose down

# Limpiar imágenes no utilizadas
docker image prune -a

# Limpiar volúmenes (CUIDADO: elimina datos)
docker volume prune

# Limpieza completa (contenedores + volúmenes)
docker-compose down -v
```

## 📝 Notas Importantes

### Distribución Base

El contenedor usa **Debian Bullseye**. Algunas pruebas pueden requerir herramientas específicas de Red Hat/CentOS (como `dnf` o `firewall-cmd`). En ese caso, adapta las pruebas o cambia la imagen base.

### Pruebas Destructivas

Todas las pruebas destructivas se ejecutan **dentro del contenedor**, garantizando que tu sistema operativo host esté seguro.

### Persistencia

- **Código fuente**: Se monta desde el host (hot reload)
- **node_modules**: Se mantiene en el contenedor
- **Datos de Docker DinD**: Se almacenan en el volumen `docker-data` (persiste entre reinicios)

## 🔗 Recursos

- [Docker Compose Docs](https://docs.docker.com/compose/)
- [Docker-in-Docker](https://hub.docker.com/_/docker)
- [Node.js Docker Best Practices](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)

---

**¿Problemas?** Revisa los logs: `docker-compose logs -f`

