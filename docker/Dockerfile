# Dockerfile para Assessment Platform
# Imagen base multi-arquitectura (amd64 y arm64)
FROM node:lts-bullseye

# Metadatos
LABEL maintainer="Assessment Platform"
LABEL description="Plataforma de evaluación técnica con terminal interactiva"

# Variables de entorno
ENV DEBIAN_FRONTEND=noninteractive
ENV NODE_ENV=development

# Instalar herramientas del sistema necesarias para las pruebas
# Básicos: git, editores, utilidades
RUN apt-get update && apt-get install -y --no-install-recommends \
    # Editores y herramientas básicas
    git \
    vim \
    nano \
    curl \
    wget \
    man \
    man-db \
    # Shell zsh (necesario para las pruebas y el shell por defecto)
    zsh \
    # Gestión de usuarios y permisos
    sudo \
    passwd \
    acl \
    # Herramientas de red
    iproute2 \
    net-tools \
    iputils-ping \
    dnsutils \
    # Herramientas del sistema
    procps \
    # Herramientas de almacenamiento (para pruebas LVM, particiones, etc.)
    parted \
    lvm2 \
    e2fsprogs \
    dosfstools \
    # Herramientas de servicios (systemd no funciona en contenedores, pero instalamos utilidades)
    systemd \
    systemd-sysv \
    # Herramientas de firewall (iptables para Debian)
    iptables \
    # Herramientas SELinux (básicas disponibles en Debian)
    selinux-utils \
    # Herramientas de contenedores (podman puede no estar disponible, se puede instalar después si es necesario)
    # Cliente Docker (para comunicarse con DinD)
    docker.io \
    # Herramientas de cron
    cron \
    # Herramientas de compresión
    tar \
    gzip \
    zip \
    unzip \
    # Herramientas de build (necesarias para node-pty y otras dependencias nativas)
    build-essential \
    python3 \
    python3-pip \
    # Limpiar caché para reducir tamaño de imagen
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Crear usuario no-root para ejecutar la aplicación (mejores prácticas de seguridad)
RUN useradd -m -s /bin/zsh appuser && \
    # Dar permisos sudo sin contraseña para las pruebas que lo requieren
    echo "appuser ALL=(ALL) NOPASSWD: ALL" >> /etc/sudoers && \
    # Crear .zshrc básico para evitar el prompt de configuración inicial
    echo '# Zsh configuration for Assessment Platform' > /home/appuser/.zshrc && \
    echo 'export PATH=$PATH' >> /home/appuser/.zshrc && \
    echo 'export PS1="%n@%m %1~ %# "' >> /home/appuser/.zshrc && \
    chown appuser:appuser /home/appuser/.zshrc

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias primero (para aprovechar cache de Docker)
COPY package*.json ./

# Instalar dependencias de Node.js
RUN npm install

# Copiar el código fuente de la aplicación
COPY src/ ./src/

# Cambiar ownership al usuario appuser
RUN chown -R appuser:appuser /app

# Cambiar a usuario no-root
USER appuser

# Exponer puerto de la aplicación
EXPOSE 3000

# Comando por defecto (puede ser sobrescrito por docker-compose)
CMD ["node", "src/server.js"]

