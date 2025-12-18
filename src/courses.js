/**
 * COURSES.JS - Arquitectura de Datos del Currículo
 * 
 * Este archivo contiene toda la estructura de cursos y lecciones.
 * Cada curso tiene múltiples pruebas con instrucciones, tareas y validaciones.
 */

const courses = {
  linux: {
    id: 'linux',
    title: 'Linux',
    description: 'Valida tus competencias en administración de sistemas Linux',
    icon: '🐧',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/35/Tux.svg',
    levels: [
      {
        id: 1,
        title: 'Prueba 1: Gestión Avanzada de Archivos',
        description: 'Localizar, filtrar y archivar información dispersa en el sistema.',
        markdown: `# Prueba 1: Gestión Avanzada de Archivos

## Misión

Localizar, filtrar y archivar información dispersa en el sistema.`,
        tasks: [
          'Buscar todos los archivos en /etc que pesen más de 5MB',
          'Copiar esos archivos a /tmp/configuraciones_grandes',
          'Encontrar todas las líneas en /var/log/messages que contengan "error" y guardarlas en /tmp/errores.txt',
          'Crear un archivo .tar.gz con el contenido de /tmp/configuraciones_grandes'
        ],
        validationId: 'linux-prueba-1'
      },
      {
        id: 2,
        title: 'Prueba 2: Administración de Identidades',
        description: 'Crear una estructura de usuarios y grupos con requisitos de seguridad estrictos.',
        markdown: `# Prueba 2: Administración de Identidades

## Misión

Crear una estructura de usuarios y grupos con requisitos de seguridad estrictos.`,
        tasks: [
          'Crear grupo devops con GID 5000',
          'Crear usuario sarah con UID 2024 y shell /bin/zsh',
          'Asignar a sarah el grupo secundario devops',
          'Configurar la cuenta de sarah para que expire el 31 de diciembre del año actual'
        ],
        validationId: 'linux-prueba-2'
      },
      {
        id: 3,
        title: 'Prueba 3: Ingeniería de Permisos y Colaboración',
        description: 'Configurar un entorno de trabajo colaborativo seguro.',
        markdown: `# Prueba 3: Ingeniería de Permisos y Colaboración

## Misión

Configurar un entorno de trabajo colaborativo seguro.`,
        tasks: [
          'Crear directorio /proyectos',
          'Asignar dueño root y grupo devops',
          'Permitir lectura/escritura/ejecución al dueño y grupo; nada a otros (770)',
          'Activar el SGID (Set Group ID) en el directorio para herencia de grupo',
          'Impedir que usuarios borren archivos de otros en /tmp (Sticky Bit, verificar que esté activo)'
        ],
        validationId: 'linux-prueba-3'
      },
      {
        id: 4,
        title: 'Prueba 4: Control de Acceso Granular (ACLs)',
        description: 'Excepciones de seguridad específicas sin alterar dueños.',
        markdown: `# Prueba 4: Control de Acceso Granular (ACLs)

## Misión

Excepciones de seguridad específicas sin alterar dueños.`,
        tasks: [
          'Crear archivo /datos/confidencial.txt con permisos 600',
          'Usar ACLs para dar permiso de lectura al usuario sarah sin cambiar el dueño',
          'Usar ACLs para dar permisos de lectura/escritura al grupo auditores',
          'Asegurar que cualquier archivo nuevo en /datos herede estas ACLs (Default ACL)'
        ],
        validationId: 'linux-prueba-4'
      },
      {
        id: 5,
        title: 'Prueba 5: Gestión de Software y Repositorios',
        description: 'Configurar fuentes de software y gestionar paquetes.',
        markdown: `# Prueba 5: Gestión de Software y Repositorios

## Misión

Configurar fuentes de software y gestionar paquetes.`,
        tasks: [
          'Añadir un nuevo repositorio .repo en /etc/yum.repos.d/ apuntando a una URL base (simulada)',
          'Instalar el paquete tmux',
          'Instalar el grupo de paquetes "Development Tools"',
          'Buscar qué paquete provee el comando semanage e instalarlo'
        ],
        validationId: 'linux-prueba-5'
      },
      {
        id: 6,
        title: 'Prueba 6: Control de Servicios y Arranque',
        description: 'Asegurar la disponibilidad de servicios y configurar el target de inicio.',
        markdown: `# Prueba 6: Control de Servicios y Arranque

## Misión

Asegurar la disponibilidad de servicios y configurar el target de inicio.`,
        tasks: [
          'Instalar e iniciar el servicio httpd',
          'Habilitar httpd para que inicie en el arranque',
          'Cambiar el target por defecto del sistema a multi-user.target (sin interfaz gráfica)'
        ],
        validationId: 'linux-prueba-6'
      },
      {
        id: 7,
        title: 'Prueba 7: Automatización y Procesos',
        description: 'Programar tareas periódicas y gestionar prioridades.',
        markdown: `# Prueba 7: Automatización y Procesos

## Misión

Programar tareas periódicas y gestionar prioridades.`,
        tasks: [
          'Crear un Cron Job para el usuario sarah: ejecutar logger "Hola" cada 5 minutos',
          'Identificar el proceso que más CPU consume (simulado) y matarlo (kill)',
          'Iniciar un proceso sleep 1000 con prioridad "Niceness" de -5'
        ],
        validationId: 'linux-prueba-7'
      },
      {
        id: 8,
        title: 'Prueba 8: Tuning y Logs',
        description: 'Analizar bitácoras y ajustar parámetros del kernel.',
        markdown: `# Prueba 8: Tuning y Logs

## Misión

Analizar bitácoras y ajustar parámetros del kernel.`,
        tasks: [
          'Configurar el Journal para que sea persistente (guardar logs en disco tras reinicio)',
          'Buscar todos los logs del servicio sshd de la última hora',
          'Establecer el parámetro de kernel vm.swappiness a 10 de forma persistente (sysctl)'
        ],
        validationId: 'linux-prueba-8'
      },
      {
        id: 9,
        title: 'Prueba 9: Particionamiento Estándar',
        description: 'Configurar almacenamiento físico básico.',
        markdown: `# Prueba 9: Particionamiento Estándar

## Misión

Configurar almacenamiento físico básico.`,
        tasks: [
          'Crear una partición de 500MB en /dev/vdb',
          'Formatear la partición con sistema de archivos ext4',
          'Montarla persistentemente (/etc/fstab) en /mnt/backup'
        ],
        validationId: 'linux-prueba-9'
      },
      {
        id: 10,
        title: 'Prueba 10: Gestión de Swap',
        description: 'Ampliar la memoria virtual del sistema.',
        markdown: `# Prueba 10: Gestión de Swap

## Misión

Ampliar la memoria virtual del sistema.`,
        tasks: [
          'Crear una partición o archivo de 256MB',
          'Formatearlo como área de intercambio (Swap)',
          'Activarlo y asegurar su persistencia en el reinicio'
        ],
        validationId: 'linux-prueba-10'
      },
      {
        id: 11,
        title: 'Prueba 11: LVM - Creación',
        description: 'Implementar almacenamiento lógico flexible.',
        markdown: `# Prueba 11: LVM - Creación

## Misión

Implementar almacenamiento lógico flexible.`,
        tasks: [
          'Crear Physical Volume (PV) en /dev/vdc',
          'Crear Volume Group (VG) llamado vg_app',
          'Crear Logical Volume (LV) llamado lv_logs de 200MB',
          'Formatear con XFS y montar en /app/logs'
        ],
        validationId: 'linux-prueba-11'
      },
      {
        id: 12,
        title: 'Prueba 12: LVM - Gestión y Redimensionamiento',
        description: 'Responder a la falta de espacio en disco en caliente.',
        markdown: `# Prueba 12: LVM - Gestión y Redimensionamiento

## Misión

Responder a la falta de espacio en disco en caliente.`,
        tasks: [
          'Extender el LV lv_logs (creado en nivel anterior) a 500MB',
          'Redimensionar el sistema de archivos XFS para ocupar el nuevo espacio (sin desmontar)'
        ],
        validationId: 'linux-prueba-12'
      },
      {
        id: 13,
        title: 'Prueba 13: Networking y Hostname',
        description: 'Conectar el servidor a la red corporativa.',
        markdown: `# Prueba 13: Networking y Hostname

## Misión

Conectar el servidor a la red corporativa.`,
        tasks: [
          'Establecer hostname a srv01.empresa.local',
          'Configurar conexión estática en eth0: IP 192.168.1.50/24',
          'Configurar Gateway 192.168.1.1 y DNS 8.8.8.8',
          'La conexión debe iniciar automáticamente'
        ],
        validationId: 'linux-prueba-13'
      },
      {
        id: 14,
        title: 'Prueba 14: Seguridad de Red (Firewall)',
        description: 'Blindar el servidor contra accesos no autorizados.',
        markdown: `# Prueba 14: Seguridad de Red (Firewall)

## Misión

Blindar el servidor contra accesos no autorizados.`,
        tasks: [
          'Asignar la interfaz de red a la zona internal',
          'Abrir permanentemente el puerto 80/tcp y el servicio https',
          'Bloquear tráfico proveniente de la subred 10.0.0.0/8'
        ],
        validationId: 'linux-prueba-14'
      },
      {
        id: 15,
        title: 'Prueba 15: Contenedores y SELinux (El Desafío Final)',
        description: 'Despliegue de aplicación moderna segura.',
        markdown: `# Prueba 15: Contenedores y SELinux (El Desafío Final)

## Misión

Despliegue de aplicación moderna segura.`,
        tasks: [
          'Configurar SELinux en modo Enforcing',
          'Ejecutar contenedor con Podman (imagen httpd) exponiendo puerto 8080',
          'Mapear un directorio local /web al contenedor',
          'Ajustar el contexto SELinux de /web (container_file_t) para que el contenedor pueda leerlo',
          'Generar servicio Systemd para el contenedor (podman generate systemd) y activarlo'
        ],
        validationId: 'linux-prueba-15'
      }
    ]
  },
  docker: {
    id: 'docker',
    title: 'Docker',
    description: 'Valida tus competencias en containerización de aplicaciones',
    logo: 'images/docker.png',
    levels: [
      {
        id: 1,
        title: 'Prueba 1: Higiene de Entorno',
        description: 'Limpiar un entorno de desarrollo saturado.',
        markdown: `# Prueba 1: Higiene de Entorno

## Misión

Limpiar un entorno de desarrollo saturado.`,
        tasks: [
          'El sistema tiene 15 contenedores detenidos y 5 imágenes sin etiqueta ("dangling")',
          'Eliminar todos los contenedores detenidos (sin tocar los que están corriendo)',
          'Eliminar todas las imágenes "dangling" para liberar espacio',
          'No eliminar imágenes que estén siendo usadas por contenedores activos'
        ],
        validationId: 'docker-prueba-1'
      },
      {
        id: 2,
        title: 'Prueba 2: Ejecución e Interactividad',
        description: 'Desplegar un contenedor para tareas administrativas temporales.',
        markdown: `# Prueba 2: Ejecución e Interactividad

## Misión

Desplegar un contenedor para tareas administrativas temporales.`,
        tasks: [
          'Iniciar un contenedor con imagen alpine',
          'El contenedor debe llamarse admin_tool',
          'Debe ejecutarse en modo interactivo y borrarse automáticamente al salir (--rm)'
        ],
        validationId: 'docker-prueba-2'
      },
      {
        id: 3,
        title: 'Prueba 3: Gestión de Puertos y Variables',
        description: 'Desplegar una aplicación web con configuración inyectada.',
        markdown: `# Prueba 3: Gestión de Puertos y Variables

## Misión

Desplegar una aplicación web con configuración inyectada.`,
        tasks: [
          'Correr un contenedor nginx',
          'Exponer el puerto interno 80 en el puerto 8080 del host',
          'Inyectar la variable de entorno ENV_TYPE=production'
        ],
        validationId: 'docker-prueba-3'
      },
      {
        id: 4,
        title: 'Prueba 4: Bind Mounts (Host-to-Container)',
        description: 'Inyectar código fuente vivo dentro de un contenedor.',
        markdown: `# Prueba 4: Bind Mounts (Host-to-Container)

## Misión

Inyectar código fuente vivo dentro de un contenedor.`,
        tasks: [
          'Tienes un archivo index.html en /home/usuario/web',
          'Montarlo en /usr/share/nginx/html dentro de un contenedor Nginx en modo solo lectura (ro)'
        ],
        validationId: 'docker-prueba-4'
      },
      {
        id: 5,
        title: 'Prueba 5: Volúmenes Gestionados (Docker Volumes)',
        description: 'Asegurar la persistencia de base de datos desacoplada del contenedor.',
        markdown: `# Prueba 5: Volúmenes Gestionados (Docker Volumes)

## Misión

Asegurar la persistencia de base de datos desacoplada del contenedor.`,
        tasks: [
          'Crear un volumen llamado db_data',
          'Iniciar un contenedor postgres (o mysql)',
          'Montar db_data en el directorio de datos estándar (/var/lib/postgresql/data)',
          'Eliminar el contenedor y verificar que el volumen sigue existiendo con datos'
        ],
        validationId: 'docker-prueba-5'
      },
      {
        id: 6,
        title: 'Prueba 6: Redes Privadas y DNS Interno',
        description: 'Aislar comunicaciones entre contenedores.',
        markdown: `# Prueba 6: Redes Privadas y DNS Interno

## Misión

Aislar comunicaciones entre contenedores.`,
        tasks: [
          'Crear una red tipo bridge llamada backend-net',
          'Iniciar dos contenedores (app1 y app2) conectados a esa red',
          'app1 debe poder hacer ping a app2 usando su nombre, no su IP',
          'Los contenedores no deben estar en la red bridge por defecto'
        ],
        validationId: 'docker-prueba-6'
      },
      {
        id: 7,
        title: 'Prueba 7: Conexión Legacy (Links) y Host Network',
        description: 'Diagnóstico de redes y modos especiales.',
        markdown: `# Prueba 7: Conexión Legacy (Links) y Host Network

## Misión

Diagnóstico de redes y modos especiales.`,
        tasks: [
          'Iniciar un contenedor que use directamente la pila de red del host (--network host)',
          'Verificar que no tiene IP propia, sino la del servidor'
        ],
        validationId: 'docker-prueba-7'
      },
      {
        id: 8,
        title: 'Prueba 8: Dockerfile Básico',
        description: 'Contenerizar una aplicación Python simple.',
        markdown: `# Prueba 8: Dockerfile Básico

## Misión

Contenerizar una aplicación Python simple.`,
        tasks: [
          'Crear un Dockerfile en el directorio actual',
          'Usar python:3.9 como base',
          'Copiar app.py al contenedor',
          'Instalar dependencias de requirements.txt',
          'Definir el comando de arranque CMD',
          'Construir la imagen con el tag mi-app:v1'
        ],
        validationId: 'docker-prueba-8'
      },
      {
        id: 9,
        title: 'Prueba 9: Optimización y Capas (Layers)',
        description: 'Reducir el tamaño de imagen y optimizar caché.',
        markdown: `# Prueba 9: Optimización y Capas (Layers)

## Misión

Reducir el tamaño de imagen y optimizar caché.`,
        tasks: [
          'Refactorizar un Dockerfile mal hecho donde se hace RUN apt-get update, luego RUN apt-get install, luego RUN rm -rf',
          'Unificar los comandos en una sola instrucción RUN para evitar crear capas con archivos temporales borrados',
          'Construir la imagen'
        ],
        validationId: 'docker-prueba-9'
      },
      {
        id: 10,
        title: 'Prueba 10: Multi-Stage Builds (Nivel Experto)',
        description: 'Crear una imagen de producción minúscula para una app compilada.',
        markdown: `# Prueba 10: Multi-Stage Builds (Nivel Experto)

## Misión

Crear una imagen de producción minúscula para una app compilada.`,
        tasks: [
          'Usar una etapa builder (imagen golang) para compilar el código',
          'Usar una segunda etapa scratch o alpine para la imagen final',
          'Copiar solo el binario compilado de la etapa 1 a la 2',
          'El resultado debe ser una imagen que pese menos de 20MB'
        ],
        validationId: 'docker-prueba-10'
      },
      {
        id: 11,
        title: 'Prueba 11: Definición de Stack (Compose)',
        description: 'Definir una arquitectura de microservicios como código.',
        markdown: `# Prueba 11: Definición de Stack (Compose)

## Misión

Definir una arquitectura de microservicios como código.`,
        tasks: [
          'Crear un archivo docker-compose.yml',
          'Servicio 1: wordpress (puerto 8080)',
          'Servicio 2: mysql (con variables de entorno para password)',
          'Asegurar que Wordpress depende de MySQL (depends_on)'
        ],
        validationId: 'docker-prueba-11'
      },
      {
        id: 12,
        title: 'Prueba 12: Despliegue y Troubleshooting',
        description: 'Levantar el stack y arreglar un fallo de conexión.',
        markdown: `# Prueba 12: Despliegue y Troubleshooting

## Misión

Levantar el stack y arreglar un fallo de conexión.`,
        tasks: [
          'Ejecutar docker-compose up -d',
          'Identificar por qué el contenedor de Wordpress se reinicia (falta conexión a BD)',
          'Crear la red interna en el compose que falta y volver a desplegar'
        ],
        validationId: 'docker-prueba-12'
      }
    ]
  },
  kubernetes: {
    id: 'kubernetes',
    title: 'Kubernetes',
    description: 'Valida tus competencias en orquestación de contenedores',
    logo: 'images/kubernetes.png',
    levels: []
  },
  ansible: {
    id: 'ansible',
    title: 'Ansible',
    description: 'Valida tus competencias en automatización de infraestructura',
    logo: 'images/ansible.png',
    levels: []
  },
  terraform: {
    id: 'terraform',
    title: 'Terraform',
    description: 'Valida tus competencias en infraestructura como código',
    logo: 'images/terraform.png',
    levels: []
  },
  git: {
    id: 'git',
    title: 'Git',
    description: 'Valida tus competencias en control de versiones con Git',
    logo: 'https://git-scm.com/images/logos/downloads/Git-Icon-1788C.png',
    levels: [
      {
        id: 1,
        title: 'Prueba 1: Configuración e Identidad',
        description: 'Establecer la identidad del autor para un entorno corporativo.',
        markdown: `# Prueba 1: Configuración e Identidad

## Misión

Establecer la identidad del autor para un entorno corporativo.`,
        tasks: [
          'Configurar nombre de usuario y correo globalmente',
          'Configurar el editor por defecto a vim (o nano)',
          'Crear un alias global llamado git hist que muestre el log en una sola línea (--oneline)'
        ],
        validationId: 'git-prueba-1'
      },
      {
        id: 2,
        title: 'Prueba 2: El Staging Area (Index)',
        description: 'Manipular qué entra y qué no entra al commit.',
        markdown: `# Prueba 2: El Staging Area (Index)

## Misión

Manipular qué entra y qué no entra al commit.`,
        tasks: [
          'Crear archivo secreto.key y app.log',
          'Configurar .gitignore para ignorar todos los archivos .key y .log',
          'Modificar main.py. Añadir archivo al stage pero luego sacarlo del stage sin borrar los cambios del disco'
        ],
        validationId: 'git-prueba-2'
      },
      {
        id: 3,
        title: 'Prueba 3: Enmiendas Rápidas',
        description: 'Corregir errores en el último commit sin crear basura en el historial.',
        markdown: `# Prueba 3: Enmiendas Rápidas

## Misión

Corregir errores en el último commit sin crear basura en el historial.`,
        tasks: [
          'Se ha hecho un commit con el mensaje "Avance"',
          'Se olvidó incluir el archivo readme.md en ese commit',
          'Agregar el archivo y cambiar el mensaje del commit a "Versión 1.0 Final" usando --amend (No debe haber dos commits)'
        ],
        validationId: 'git-prueba-3'
      },
      {
        id: 4,
        title: 'Prueba 4: Gestión de Ramas',
        description: 'Organizar el trabajo en paralelo.',
        markdown: `# Prueba 4: Gestión de Ramas

## Misión

Organizar el trabajo en paralelo.`,
        tasks: [
          'Crear una rama llamada feature/login desde main',
          'Cambiar a esa rama',
          'Borrar la rama antigua test-borrame que ya no sirve'
        ],
        validationId: 'git-prueba-4'
      },
      {
        id: 5,
        title: 'Prueba 5: Fusiones (Merges)',
        description: 'Integrar cambios de una rama a otra.',
        markdown: `# Prueba 5: Fusiones (Merges)

## Misión

Integrar cambios de una rama a otra.`,
        tasks: [
          'Fusionar la rama feature/header dentro de main',
          'La fusión debe ser tipo No-Fast-Forward (para que quede registro del merge explícito en la historia)'
        ],
        validationId: 'git-prueba-5'
      },
      {
        id: 6,
        title: 'Prueba 6: Resolución de Conflictos (Punto Crítico)',
        description: 'Resolver discrepancias entre dos líneas de trabajo.',
        markdown: `# Prueba 6: Resolución de Conflictos (Punto Crítico)

## Misión

Resolver discrepancias entre dos líneas de trabajo.`,
        tasks: [
          'Intentar fusionar feature/conflicto en main (esto generará error automático)',
          'Editar el archivo en conflicto config.json',
          'Dejar la versión que tiene el puerto "8080" y borrar las marcas de conflicto (<<<<, ====, >>>>)',
          'Completar el merge'
        ],
        validationId: 'git-prueba-6'
      },
      {
        id: 7,
        title: 'Prueba 7: Stashing',
        description: 'Cambiar de contexto urgentemente sin hacer commit de trabajo a medias.',
        markdown: `# Prueba 7: Stashing

## Misión

Cambiar de contexto urgentemente sin hacer commit de trabajo a medias.`,
        tasks: [
          'Tienes cambios sin guardar en trabajo_sucio.txt',
          'Guárdalos en el "Stash" con el nombre "Pendiente revisión"',
          'El directorio de trabajo debe quedar limpio (clean)'
        ],
        validationId: 'git-prueba-7'
      },
      {
        id: 8,
        title: 'Prueba 8: Rebase Interactivo (Squash)',
        description: 'Limpiar un historial desordenado antes de entregar.',
        markdown: `# Prueba 8: Rebase Interactivo (Squash)

## Misión

Limpiar un historial desordenado antes de entregar.`,
        tasks: [
          'Hay 4 commits pequeños ("wip", "typo", "fix", "done")',
          'Unificarlos en un solo commit (Squash) con el mensaje "Feature completa"'
        ],
        validationId: 'git-prueba-8'
      },
      {
        id: 9,
        title: 'Prueba 9: Cherry-Pick',
        description: 'Extraer un cambio específico de una rama muerta.',
        markdown: `# Prueba 9: Cherry-Pick

## Misión

Extraer un cambio específico de una rama muerta.`,
        tasks: [
          'Hay una rama experimental que se va a borrar',
          'Solo nos interesa el commit con hash abc1234 (simulado) de esa rama',
          'Aplicar ese commit específico en main sin fusionar toda la rama'
        ],
        validationId: 'git-prueba-9'
      },
      {
        id: 10,
        title: 'Prueba 10: Reset y Recuperación (Soft vs Hard)',
        description: 'Deshacer cambios catastróficos.',
        markdown: `# Prueba 10: Reset y Recuperación (Soft vs Hard)

## Misión

Deshacer cambios catastróficos.`,
        tasks: [
          'El último commit en main rompió la producción',
          'Eliminar el último commit usando reset, pero manteniendo los cambios en el área de staging para arreglarlos (Soft Reset)'
        ],
        validationId: 'git-prueba-10'
      },
      {
        id: 11,
        title: 'Prueba 11: Git Bisect',
        description: 'Encontrar un bug en un historial de 100 commits automáticamente.',
        markdown: `# Prueba 11: Git Bisect

## Misión

Encontrar un bug en un historial de 100 commits automáticamente.`,
        tasks: [
          'Iniciar una búsqueda binaria (git bisect)',
          'Marcar el commit actual como "bad" y el commit v1.0 como "good"',
          'Git te moverá por el historial. Debes identificar el commit exacto que introdujo el texto "BUG_CRITICO" en app.py',
          'Dejar el repo apuntando a ese commit culpable'
        ],
        validationId: 'git-prueba-11'
      },
      {
        id: 12,
        title: 'Prueba 12: Reflog (El Salvador)',
        description: 'Recuperar un commit perdido tras un git reset --hard accidental.',
        markdown: `# Prueba 12: Reflog (El Salvador)

## Misión

Recuperar un commit perdido tras un git reset --hard accidental.`,
        tasks: [
          'Se ha simulado un borrado accidental del commit "Código Vital"',
          'El commit ya no aparece en git log',
          'Usar git reflog para encontrarlo y restaurar main a ese punto'
        ],
        validationId: 'git-prueba-12'
      }
    ]
  }
};

// Función helper para obtener un curso
function getCourse(courseId) {
  return courses[courseId] || null;
}

// Función helper para obtener una prueba específica
function getLevel(courseId, levelId) {
  const course = getCourse(courseId);
  if (!course) return null;
  return course.levels.find(level => level.id === levelId) || null;
}

// Exportar para uso en el navegador
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { courses, getCourse, getLevel };
}
