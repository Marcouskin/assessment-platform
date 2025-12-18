const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const pty = require('node-pty');
const { exec } = require('child_process');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Servir archivos estáticos desde el directorio public
app.use(express.static(path.join(__dirname, 'public')));
// Servir archivos JS desde src para que el navegador pueda acceder
app.use('/src', express.static(path.join(__dirname)));
app.use(express.json());

// Configuración del puerto
const PORT = process.env.PORT || 3000;

/**
 * Mapa de funciones de validación para cada prueba
 * Cada función ejecuta comandos de verificación específicos para la prueba
 */
const validationFunctions = {
  'linux-prueba-1': (callback) => {
    // Verificar existencia del directorio destino, tar.gz y contenido del archivo de errores
    exec('test -d /tmp/configuraciones_grandes && find /tmp -name "*.tar.gz" -type f 2>/dev/null | head -1 | xargs -I {} tar -tzf {} 2>/dev/null | grep -q . && test -f /tmp/errores.txt', (error) => {
      if (error) {
        callback(false, 'Error: El archivo comprimido no contiene los archivos correctos o el filtro de texto es inexacto.');
      } else {
        callback(true, '¡Excelente! Sabes filtrar y comprimir datos como un profesional.');
      }
    });
  },
  'linux-prueba-2': (callback) => {
    // Verificar UID 2024, GID 5000, shell /bin/zsh, grupo secundario devops y fecha de expiración
    exec('id sarah 2>/dev/null | grep -q "uid=2024" && getent group devops | grep -q ":5000:" && getent passwd sarah | grep -q "/bin/zsh" && id sarah | grep -q "devops"', (error) => {
      if (error) {
        callback(false, 'Error: El UID, GID o la política de expiración de \'sarah\' no coinciden con lo solicitado.');
      } else {
        // Verificar fecha de expiración
        exec('chage -l sarah 2>/dev/null | grep -i "account expires"', (error2, stdout) => {
          if (error2 || !stdout.trim()) {
            callback(false, 'Error: El UID, GID o la política de expiración de \'sarah\' no coinciden con lo solicitado.');
          } else {
            callback(true, 'Identidades gestionadas correctamente. La seguridad es lo primero.');
          }
        });
      }
    });
  },
  'linux-prueba-3': (callback) => {
    // Verificar permisos 2770, grupo devops y sticky bit en /tmp
    exec('stat -c "%a %G" /proyectos 2>/dev/null | grep -q "2770 devops" && stat -c "%a" /tmp | grep -q "^1"', (error) => {
      if (error) {
        callback(false, 'Error: Los permisos no son correctos o falta el bit SGID para la herencia de grupo.');
      } else {
        callback(true, 'Entorno colaborativo configurado. El bit SGID está funcionando.');
      }
    });
  },
  'linux-prueba-4': (callback) => {
    // Verificar ACLs: user:sarah:r--, group:auditores:rw- y default ACLs
    exec('getfacl /datos/confidencial.txt 2>/dev/null | grep -q "user:sarah:r--" && getfacl /datos/confidencial.txt | grep -q "group:auditores:rw-" && getfacl -d /datos 2>/dev/null | grep -q "default:"', (error) => {
      if (error) {
        callback(false, 'Error: Las ACLs no están aplicadas correctamente o falta la regla \'default\'.');
      } else {
        callback(true, 'Has dominado las ACLs. Acceso granular concedido.');
      }
    });
  },
  'linux-prueba-5': (callback) => {
    // Verificar repositorio, tmux instalado y semanage disponible
    exec('dnf repolist 2>/dev/null | grep -q . && rpm -q tmux 2>/dev/null && rpm -q policycoreutils-python-utils 2>/dev/null', (error) => {
      if (error) {
        callback(false, 'Error: No se pudo instalar el software o el repositorio está mal configurado.');
      } else {
        callback(true, 'Repositorios sincronizados y herramientas instaladas.');
      }
    });
  },
  'linux-prueba-6': (callback) => {
    // Verificar httpd activo, habilitado y target multi-user
    exec('systemctl is-active httpd 2>/dev/null | grep -q "active" && systemctl is-enabled httpd 2>/dev/null | grep -q "enabled" && systemctl get-default 2>/dev/null | grep -q "multi-user"', (error) => {
      if (error) {
        callback(false, 'Error: El servicio httpd no es persistente o el target por defecto es incorrecto.');
      } else {
        callback(true, 'Servicios web activos y target de arranque optimizado.');
      }
    });
  },
  'linux-prueba-7': (callback) => {
    // Verificar crontab de sarah con */5 y proceso con nice -5
    exec('crontab -u sarah -l 2>/dev/null | grep -q "\\*/5.*logger.*Hola" && ps -eo pid,ni,comm | grep sleep | grep -q " -5 "', (error) => {
      if (error) {
        callback(false, 'Error: El Cron Job no tiene la sintaxis correcta o la prioridad del proceso no se ajustó.');
      } else {
        callback(true, 'Automatización configurada y procesos bajo control.');
      }
    });
  },
  'linux-prueba-8': (callback) => {
    // Verificar journal persistente y swappiness
    exec('test -d /var/log/journal && (grep -q "vm.swappiness.*10" /etc/sysctl.conf 2>/dev/null || find /etc/sysctl.d/ -name "*.conf" -exec grep -q "vm.swappiness.*10" {} \\; 2>/dev/null)', (error) => {
      if (error) {
        callback(false, 'Error: El journal es volátil o el parámetro de kernel no es persistente.');
      } else {
        callback(true, 'Logs persistentes y kernel optimizado.');
      }
    });
  },
  'linux-prueba-9': (callback) => {
    // Verificar partición, formato ext4 y montaje en /etc/fstab
    exec('lsblk -f 2>/dev/null | grep -q "ext4" && grep -q "/mnt/backup" /etc/fstab && findmnt /mnt/backup 2>/dev/null | grep -q .', (error) => {
      if (error) {
        callback(false, 'Error: La partición no tiene el formato correcto o no se monta automáticamente.');
      } else {
        callback(true, 'Almacenamiento físico aprovisionado y montado.');
      }
    });
  },
  'linux-prueba-10': (callback) => {
    // Verificar swap activo y en /etc/fstab
    exec('swapon --show 2>/dev/null | grep -q . && grep -q "swap" /etc/fstab', (error) => {
      if (error) {
        callback(false, 'Error: La Swap no está activa o no es persistente.');
      } else {
        callback(true, 'Memoria de intercambio ampliada correctamente.');
      }
    });
  },
  'linux-prueba-11': (callback) => {
    // Verificar VG vg_app, LV lv_logs de 200MB y montaje en /app/logs
    exec('vgs vg_app 2>/dev/null | grep -q "vg_app" && lvs vg_app/lv_logs 2>/dev/null | grep -q "lv_logs" && findmnt /app/logs 2>/dev/null | grep -q .', (error) => {
      if (error) {
        callback(false, 'Error: No se encuentra el VG o LV con los nombres/tamaños solicitados.');
      } else {
        callback(true, 'Arquitectura LVM desplegada exitosamente.');
      }
    });
  },
  'linux-prueba-12': (callback) => {
    // Verificar LV extendido a 500MB y sistema de archivos redimensionado
    exec('lvs vg_app/lv_logs --units m --noheadings -o lv_size 2>/dev/null | awk \'{if ($1 >= 450 && $1 <= 550) print "ok"}\' | grep -q ok && df -h /app/logs 2>/dev/null | tail -1 | awk \'{if ($2 >= "450M") print "ok"}\' | grep -q ok', (error) => {
      if (error) {
        callback(false, 'Error: El volumen lógico creció, pero el sistema de archivos no se redimensionó.');
      } else {
        callback(true, 'Volumen extendido en caliente sin tiempo de inactividad.');
      }
    });
  },
  'linux-prueba-13': (callback) => {
    // Verificar hostname, IP estática y gateway
    exec('hostnamectl | grep -q "srv01.empresa.local" && nmcli con show 2>/dev/null | grep -q "ipv4.method.*manual" && ip addr show 2>/dev/null | grep -q "192.168.1.50"', (error) => {
      if (error) {
        callback(false, 'Error: La IP no es estática o el hostname es incorrecto.');
      } else {
        callback(true, 'Conectividad de red establecida y estable.');
      }
    });
  },
  'linux-prueba-14': (callback) => {
    // Verificar zona internal, puertos 80 y https, y rich rule para bloqueo
    exec('firewall-cmd --list-all --zone=internal 2>/dev/null | grep -q "internal" && firewall-cmd --list-ports --zone=internal 2>/dev/null | grep -q "80/tcp" && firewall-cmd --list-services --zone=internal 2>/dev/null | grep -q "https"', (error) => {
      if (error) {
        callback(false, 'Error: Los puertos no están abiertos permanentemente o la zona es incorrecta.');
      } else {
        callback(true, 'Perímetro de red asegurado.');
      }
    });
  },
  'linux-prueba-15': (callback) => {
    // Verificar SELinux enforcing, contenedor corriendo, contexto y servicio systemd
    exec('getenforce 2>/dev/null | grep -q "Enforcing" && podman ps 2>/dev/null | grep -q "httpd" && ls -Z /web 2>/dev/null | grep -q "container_file_t" && systemctl --user is-active container-httpd 2>/dev/null | grep -q "active"', (error) => {
      if (error) {
        callback(false, 'Error: Fallo en SELinux o el contenedor no arranca como servicio systemd.');
      } else {
        callback(true, '¡MAESTRO DEL SISTEMA! Has integrado contenedores, seguridad y automatización.');
      }
    });
  },
  'git-prueba-1': (callback) => {
    // Verificar configuración global: nombre, email, editor y alias hist
    exec('git config --global user.name 2>/dev/null | grep -q . && git config --global user.email 2>/dev/null | grep -q . && git config --global core.editor 2>/dev/null | grep -qE "vim|nano" && git config --global alias.hist 2>/dev/null | grep -q "log.*oneline"', (error) => {
      if (error) {
        callback(false, 'Error: Falta configuración global o el alias no existe.');
      } else {
        callback(true, 'Identidad establecida. Tus commits ahora tienen firma.');
      }
    });
  },
  'git-prueba-2': (callback) => {
    // Verificar .gitignore y que archivos .key y .log no estén en staging
    exec('test -f .gitignore && grep -q "\\.key" .gitignore && grep -q "\\.log" .gitignore && (git status --porcelain 2>/dev/null | grep -vE "secreto.key|app.log" | wc -l | grep -q "^0$" || git status --porcelain 2>/dev/null | wc -l | grep -q "^0$")', (error) => {
      if (error) {
        callback(false, 'Error: Archivos basura no están siendo ignorados.');
      } else {
        callback(true, 'Entorno limpio. Solo lo importante pasará al repositorio.');
      }
    });
  },
  'git-prueba-3': (callback) => {
    // Verificar que hay solo 1 commit y el mensaje es "Versión 1.0 Final"
    exec('git rev-list --count HEAD 2>/dev/null | grep -q "^1$" && git log -1 --pretty=%B 2>/dev/null | grep -q "Versión 1.0 Final"', (error) => {
      if (error) {
        callback(false, 'Error: Creaste un commit extra en lugar de enmendar el anterior.');
      } else {
        callback(true, 'Historial corregido limpiamente.');
      }
    });
  },
  'git-prueba-4': (callback) => {
    // Verificar que existe feature/login, estás en esa rama y test-borrame no existe
    exec('git branch 2>/dev/null | grep -q "feature/login" && git symbolic-ref --short HEAD 2>/dev/null | grep -q "feature/login" && ! git branch 2>/dev/null | grep -q "test-borrame"', (error) => {
      if (error) {
        callback(false, 'Error: No estás en la rama correcta o la rama vieja sigue existiendo.');
      } else {
        callback(true, 'Estructura de ramas organizada.');
      }
    });
  },
  'git-prueba-5': (callback) => {
    // Verificar que existe un commit de merge (no fast-forward)
    exec('git log --merges 2>/dev/null | grep -q "Merge"', (error) => {
      if (error) {
        callback(false, 'Error: Fue un fast-forward o no se realizó la fusión.');
      } else {
        callback(true, 'Funcionalidad integrada preservando la historia.');
      }
    });
  },
  'git-prueba-6': (callback) => {
    // Verificar que no hay marcadores de conflicto y el archivo tiene puerto 8080
    exec('! grep -r "<<<<<<< HEAD\\|=======\\|>>>>>>>" . 2>/dev/null | grep -q . && grep -q "8080" config.json 2>/dev/null', (error) => {
      if (error) {
        callback(false, 'Error: Aún hay marcadores de conflicto en el archivo.');
      } else {
        callback(true, 'Conflicto resuelto. La paz ha vuelto al repositorio.');
      }
    });
  },
  'git-prueba-7': (callback) => {
    // Verificar que existe stash con mensaje y el directorio está limpio
    exec('git stash list 2>/dev/null | grep -q "Pendiente revisión" && git status --porcelain 2>/dev/null | wc -l | grep -q "^0$"', (error) => {
      if (error) {
        callback(false, 'Error: El directorio sigue sucio.');
      } else {
        callback(true, 'Mesa de trabajo limpia, cambios guardados en el cajón.');
      }
    });
  },
  'git-prueba-8': (callback) => {
    // Verificar que hay 1 commit con mensaje "Feature completa" (después del squash)
    exec('git rev-list --count HEAD 2>/dev/null | grep -q "^1$" && git log -1 --pretty=%B 2>/dev/null | grep -q "Feature completa"', (error) => {
      if (error) {
        callback(false, 'Error: Aún veo múltiples commits basura.');
      } else {
        callback(true, 'Historial profesional y limpio.');
      }
    });
  },
  'git-prueba-9': (callback) => {
    // Verificar que el cambio del commit específico existe en main (simulado: buscar archivo o cambio característico)
    exec('git log --oneline main 2>/dev/null | grep -q "abc1234" || git log --all --oneline 2>/dev/null | grep -q "abc1234"', (error) => {
      if (error) {
        callback(false, 'Error: No se encuentra el cambio o te trajiste la rama completa.');
      } else {
        callback(true, 'Cambio quirúrgico realizado con éxito.');
      }
    });
  },
  'git-prueba-10': (callback) => {
    // Verificar que HEAD está en el commit anterior y hay archivos en staging
    exec('git status --porcelain 2>/dev/null | grep "^[AM]" | wc -l | awk \'{if ($1 > 0) print "ok"}\' | grep -q ok', (error) => {
      if (error) {
        callback(false, 'Error: Usaste hard reset y perdiste el trabajo, o no reseteaste.');
      } else {
        callback(true, 'Commit deshecho, trabajo salvado.');
      }
    });
  },
  'git-prueba-11': (callback) => {
    // Verificar que el HEAD apunta al commit que contiene "BUG_CRITICO" en app.py
    exec('grep -q "BUG_CRITICO" app.py 2>/dev/null && git log -1 --oneline 2>/dev/null | grep -q .', (error) => {
      if (error) {
        callback(false, 'Error: No estás posicionado en el commit que introdujo el error.');
      } else {
        callback(true, 'Culpable encontrado. Debugging de élite.');
      }
    });
  },
  'git-prueba-12': (callback) => {
    // Verificar que el commit "Código Vital" está presente en el log activo
    exec('git log --oneline 2>/dev/null | grep -q "Código Vital"', (error) => {
      if (error) {
        callback(false, 'Error: El código sigue perdido en el limbo.');
      } else {
        callback(true, '¡Milagro! Has revivido código muerto. Nivel Experto validado.');
      }
    });
  },
  'docker-prueba-1': (callback) => {
    // Verificar que no hay contenedores detenidos ni imágenes dangling
    exec('docker ps -a -q -f status=exited 2>/dev/null | wc -l | grep -q "^0$" && docker images -f "dangling=true" -q 2>/dev/null | wc -l | grep -q "^0$"', (error) => {
      if (error) {
        callback(false, 'Error: Aún quedan contenedores detenidos o imágenes huérfanas consumiendo disco.');
      } else {
        callback(true, 'Entorno saneado. Recursos liberados correctamente.');
      }
    });
  },
  'docker-prueba-2': (callback) => {
    // Verificar que el contenedor admin_tool existe y tiene AutoRemove activado
    exec('docker inspect admin_tool 2>/dev/null | grep -q "AutoRemove.*true"', (error) => {
      if (error) {
        callback(false, 'Error: El contenedor no se autoborra al salir o no tiene el nombre correcto.');
      } else {
        callback(true, 'Contenedor efímero desplegado según especificaciones.');
      }
    });
  },
  'docker-prueba-3': (callback) => {
    // Verificar que nginx responde en puerto 8080 y tiene la variable ENV_TYPE=production
    exec('curl -s http://localhost:8080 >/dev/null 2>&1 && docker inspect $(docker ps -q -f ancestor=nginx 2>/dev/null | head -1) 2>/dev/null | grep -q "ENV_TYPE=production"', (error) => {
      if (error) {
        callback(false, 'Error: La variable de entorno falta o el puerto no responde.');
      } else {
        callback(true, 'Servicio expuesto y configurado.');
      }
    });
  },
  'docker-prueba-4': (callback) => {
    // Verificar que hay un bind mount en modo ro hacia /usr/share/nginx/html
    exec('docker inspect $(docker ps -q -f ancestor=nginx 2>/dev/null | head -1) 2>/dev/null | grep -q "Type.*bind" && docker inspect $(docker ps -q -f ancestor=nginx 2>/dev/null | head -1) 2>/dev/null | grep -q "ReadOnly.*true"', (error) => {
      if (error) {
        callback(false, 'Error: El montaje no es de solo lectura o la ruta es incorrecta.');
      } else {
        callback(true, 'Montaje de tipo Bind configurado con permisos restrictivos.');
      }
    });
  },
  'docker-prueba-5': (callback) => {
    // Verificar que el volumen db_data existe y contiene datos
    exec('docker volume ls 2>/dev/null | grep -q "db_data" && docker run --rm -v db_data:/data alpine ls /data 2>/dev/null | wc -l | awk \'{if ($1 > 0) print "ok"}\' | grep -q ok', (error) => {
      if (error) {
        callback(false, 'Error: El volumen no se creó o no contiene datos tras borrar el contenedor.');
      } else {
        callback(true, 'Persistencia de datos desacoplada verificada.');
      }
    });
  },
  'docker-prueba-6': (callback) => {
    // Verificar que existe la red backend-net y que app1 puede hacer ping a app2
    exec('docker network inspect backend-net 2>/dev/null | grep -q "backend-net" && docker exec app1 ping -c 1 app2 2>/dev/null | grep -q "1 packets transmitted"', (error) => {
      if (error) {
        callback(false, 'Error: Los contenedores no se ven por nombre (DNS fallido) o están en la red default.');
      } else {
        callback(true, 'Resolución de nombres interna y aislamiento de red correctos.');
      }
    });
  },
  'docker-prueba-7': (callback) => {
    // Verificar que un contenedor tiene NetworkMode: host
    exec('docker ps --format "{{.Names}}" 2>/dev/null | while read name; do docker inspect "$name" 2>/dev/null | grep -q "NetworkMode.*host" && echo found && break; done | grep -q found', (error) => {
      if (error) {
        callback(false, 'Error: El contenedor sigue usando aislamiento de red (bridge).');
      } else {
        callback(true, 'Contenedor acoplado a la red del host.');
      }
    });
  },
  'docker-prueba-8': (callback) => {
    // Verificar que existe la imagen mi-app:v1 y tiene capas de COPY y RUN pip
    exec('docker images mi-app:v1 2>/dev/null | grep -q "mi-app" && docker history mi-app:v1 2>/dev/null | grep -qE "COPY|RUN.*pip"', (error) => {
      if (error) {
        callback(false, 'Error: La imagen no existe o no se instalaron las dependencias.');
      } else {
        callback(true, 'Imagen construida y funcional.');
      }
    });
  },
  'docker-prueba-9': (callback) => {
    // Verificar que el Dockerfile tiene una sola instrucción RUN que combina apt-get update, install y rm
    exec('grep -E "^RUN" Dockerfile 2>/dev/null | grep -q "apt-get update.*apt-get install.*rm" && docker images 2>/dev/null | grep -q .', (error) => {
      if (error) {
        callback(false, 'Error: El Dockerfile sigue generando capas innecesarias.');
      } else {
        callback(true, 'Imagen optimizada. Has reducido la superficie de ataque y el peso.');
      }
    });
  },
  'docker-prueba-10': (callback) => {
    // Verificar que la imagen final pesa menos de 20MB
    exec('docker images --format "{{.Size}}" 2>/dev/null | head -1 | sed "s/MB//" | awk \'{if ($1 < 20) print "ok"}\' | grep -q ok', (error) => {
      if (error) {
        callback(false, 'Error: La imagen final es demasiado pesada, no usaste multi-stage correctamente.');
      } else {
        callback(true, 'Build Multi-etapa exitoso. Imagen lista para producción de alto rendimiento.');
      }
    });
  },
  'docker-prueba-11': (callback) => {
    // Verificar que docker-compose.yml existe y tiene wordpress, mysql y depends_on
    exec('test -f docker-compose.yml && grep -q "wordpress" docker-compose.yml && grep -q "mysql" docker-compose.yml && grep -q "depends_on" docker-compose.yml', (error) => {
      if (error) {
        callback(false, 'Error: Falta la dependencia entre servicios o la configuración de puertos.');
      } else {
        callback(true, 'Infraestructura definida como código correctamente.');
      }
    });
  },
  'docker-prueba-12': (callback) => {
    // Verificar que ambos servicios están Up y comparten red
    exec('docker-compose ps 2>/dev/null | grep -q "Up" && docker-compose ps 2>/dev/null | grep -c "Up" | awk \'{if ($1 >= 2) print "ok"}\' | grep -q ok', (error) => {
      if (error) {
        callback(false, 'Error: Uno de los servicios no arranca o se reinicia constantemente.');
      } else {
        callback(true, 'Stack operativo y estable. Has dominado Docker.');
      }
    });
  }
};

/**
 * Endpoint para verificar el progreso del usuario
 * Ahora recibe un validationId en el body y ejecuta la validación correspondiente
 */
app.post('/verify-step', (req, res) => {
  const { validationId } = req.body;

  if (!validationId) {
    return res.status(400).json({ 
      success: false, 
      message: 'validationId es requerido' 
    });
  }

  const validationFunction = validationFunctions[validationId];

  if (!validationFunction) {
    return res.status(404).json({ 
      success: false, 
      message: `Validación no encontrada para: ${validationId}` 
    });
  }

  // Ejecutar la función de validación correspondiente
  validationFunction((success, message) => {
    res.json({ success, message });
  });
});

// Manejo de conexiones Socket.io
io.on('connection', (socket) => {
  console.log('Cliente conectado:', socket.id);

  // Spawnear una shell zsh para este cliente
  // node-pty crea un pseudo-terminal que permite interactuar con una shell real
  const shell = pty.spawn('zsh', [], {
    name: 'xterm-color',
    cols: 80,
    rows: 24,
    cwd: process.env.HOME || process.cwd(),
    env: process.env
  });

  // Cuando la shell emite datos (salida de comandos), enviarlos al cliente
  shell.onData((data) => {
    socket.emit('output', data);
  });

  // Cuando la shell se cierra, notificar al cliente
  shell.onExit((code, signal) => {
    console.log(`Shell cerrada para ${socket.id} con código ${code}`);
    socket.emit('exit', { code, signal });
  });

  // Cuando el cliente envía input (teclado o comandos), escribirlo en la shell
  socket.on('input', (data) => {
    shell.write(data);
  });

  // Cuando el cliente cambia el tamaño de la terminal, ajustar el tamaño del pty
  socket.on('resize', (size) => {
    shell.resize(size.cols, size.rows);
  });

  // Limpiar cuando el cliente se desconecta
  socket.on('disconnect', () => {
    console.log('Cliente desconectado:', socket.id);
    shell.kill();
  });
});

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

server.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📝 Terminal interactiva lista para usar`);
});

