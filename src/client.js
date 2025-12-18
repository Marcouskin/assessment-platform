/**
 * CLIENT.JS - Lógica del Frontend Refactorizada
 * 
 * Este archivo maneja:
 * 1. Gestión de vistas (Home y Lección)
 * 2. Navegación entre pruebas
 * 3. Inicialización de terminal con xterm.js
 * 4. Renderizado dinámico de Markdown
 * 5. Click-to-run en bloques de código
 * 6. Validación de progreso
 */

// ============================================
// ESTADO GLOBAL DE LA APLICACIÓN
// ============================================

let currentCourse = null;
let currentLevel = 1;
let socket = null;
let term = null;
let fitAddon = null;
let completedLevels = new Set(); // Rastrear niveles completados

// ============================================
// CONFIGURACIÓN INICIAL Y VISTAS
// ============================================

/**
 * Cambiar entre vistas (Home y Lección)
 */
function showView(viewName) {
  const homeView = document.getElementById('home-view');
  const lessonView = document.getElementById('lesson-view');
  const resultsView = document.getElementById('results-view');
  
  // Ocultar todas las vistas
  homeView.classList.remove('active');
  lessonView.classList.remove('active');
  if (resultsView) resultsView.classList.remove('active');
  
  if (viewName === 'home') {
    homeView.classList.add('active');
    // Remover atributo data-course al volver al home
    document.body.removeAttribute('data-course');
    // Desconectar terminal si está activa
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  } else if (viewName === 'lesson') {
    lessonView.classList.add('active');
    // Inicializar terminal si no está inicializada
    if (!term) {
      initializeTerminal();
    }
  } else if (viewName === 'results') {
    if (resultsView) resultsView.classList.add('active');
  }
}

/**
 * Render the Home view with course cards
 */
function renderHomeView() {
  const coursesGrid = document.getElementById('courses-grid');
  coursesGrid.innerHTML = '';
  
  Object.values(courses).forEach(course => {
    const card = document.createElement('div');
    card.className = 'course-card';
    const logoHtml = course.logo 
      ? `<img src="${course.logo}" alt="${course.title}" class="course-logo" />`
      : `<div class="course-icon">${course.icon || ''}</div>`;
    
    card.innerHTML = `
      ${logoHtml}
      <h2>${course.title}</h2>
      <p>${course.description}</p>
      <div class="course-stats">
        <span>${course.levels.length} pruebas</span>
      </div>
      ${course.levels.length > 0 ? '<button class="start-course-btn">Comenzar Evaluación</button>' : '<span class="coming-soon">Próximamente</span>'}
    `;
    
    if (course.levels.length > 0) {
      const startBtn = card.querySelector('.start-course-btn');
      startBtn.addEventListener('click', () => {
        startCourse(course.id);
      });
    }
    
    coursesGrid.appendChild(card);
  });
}

/**
 * Iniciar un curso (cargar la primera prueba)
 */
function startCourse(courseId) {
  currentCourse = courses[courseId];
  currentLevel = 1;
  completedLevels.clear(); // Resetear niveles completados
  // Establecer atributo data-course para estilos CSS
  document.body.setAttribute('data-course', courseId);
  showView('lesson');
  loadLevel(currentCourse.id, currentLevel);
}

/**
 * Mostrar resultados de evaluación
 */
function showResults(courseId) {
  const course = getCourse(courseId);
  if (!course) return;
  
  const totalLevels = course.levels.length;
  const completedCount = completedLevels.size;
  const percentage = Math.round((completedCount / totalLevels) * 100);
  
  // Determinar nivel de competencia y descripción
  let levelText, description;
  if (percentage >= 0 && percentage <= 40) {
    levelText = 'Nivel Insuficiente';
    description = 'El usuario no demuestra los conocimientos fundamentales requeridos para la operación básica de la herramienta. Se recomienda formación teórica y práctica intensiva.';
  } else if (percentage >= 41 && percentage <= 70) {
    levelText = 'Nivel Operativo Básico';
    description = 'El usuario posee capacidades funcionales para tareas rutinarias, pero carece de profundidad técnica para la resolución de problemas complejos o administración avanzada.';
  } else if (percentage >= 71 && percentage <= 90) {
    levelText = 'Nivel Competente Avanzado';
    description = 'El usuario demuestra autonomía técnica sólida y buenas prácticas en la gestión de la herramienta. Apto para entornos productivos con supervisión mínima.';
  } else {
    levelText = 'Nivel Experto / Senior';
    description = 'El usuario domina la arquitectura, resolución de problemas y optimización de la herramienta. Validado para roles de liderazgo técnico o arquitectura.';
  }
  
  // Determinar color del tema
  let themeColor = '#333';
  if (courseId === 'linux') {
    themeColor = '#cc0000';
  } else if (courseId === 'git') {
    themeColor = '#F05032';
  } else if (courseId === 'docker') {
    themeColor = '#2496ED';
  }
  
  // Crear array de niveles con estado
  const levelsData = course.levels.map(level => ({
    id: level.id,
    title: level.title,
    passed: completedLevels.has(level.id)
  }));
  
  const failedCount = totalLevels - completedCount;
  
  // Renderizar componente de resultados profesional
  const resultsContent = document.getElementById('results-content');
  resultsContent.innerHTML = `
    <div class="assessment-card">
      <!-- Header -->
      <div class="assessment-header" style="background-color: ${themeColor}">
        <h2>Resultados de Evaluación: ${course.title}</h2>
      </div>
      
      <!-- Body: Dos columnas -->
      <div class="assessment-body">
        <!-- Columna Izquierda: Gráfico Donut -->
        <div class="assessment-chart-column">
          <svg class="donut-chart" viewBox="0 0 200 200">
            <circle class="donut-ring" cx="100" cy="100" r="80" fill="none" stroke="#e0e0e0" stroke-width="20"/>
            <circle class="donut-segment" cx="100" cy="100" r="80" fill="none" stroke="${themeColor}" stroke-width="20" 
                    stroke-dasharray="${2 * Math.PI * 80}" 
                    stroke-dashoffset="${2 * Math.PI * 80 * (1 - percentage / 100)}"
                    transform="rotate(-90 100 100)"/>
            <text class="donut-text" x="100" y="100" text-anchor="middle" dominant-baseline="middle">
              <tspan class="donut-percentage">${percentage}%</tspan>
            </text>
          </svg>
        </div>
        
        <!-- Columna Derecha: Nivel y Descripción -->
        <div class="assessment-info-column">
          <h2 class="assessment-level-title">${levelText}</h2>
          <p class="assessment-description">${description}</p>
        </div>
      </div>
      
      <!-- Footer: Desglose de Niveles -->
      <div class="assessment-footer">
        <h3 class="assessment-breakdown-title">Desglose de Niveles</h3>
        <div class="assessment-levels-grid">
          ${levelsData.map(level => `
            <div class="assessment-level-item ${level.passed ? 'passed' : 'failed'}">
              <span class="assessment-level-icon">${level.passed ? '✓' : '✗'}</span>
              <span class="assessment-level-name">${level.title}</span>
            </div>
          `).join('')}
        </div>
      </div>
      
      <!-- Botones de Acción -->
      <div class="assessment-actions">
        <button id="results-home-btn" class="assessment-btn-primary" style="background-color: ${themeColor}">
          Volver al Menú
        </button>
        ${failedCount > 0 ? `
          <button id="results-retry-btn" class="assessment-btn-secondary">
            Reintentar Pruebas Fallidas
          </button>
        ` : ''}
      </div>
    </div>
  `;
  
  // Animar el gráfico
  setTimeout(() => {
    const donutSegment = resultsContent.querySelector('.donut-segment');
    if (donutSegment) {
      donutSegment.style.transition = 'stroke-dashoffset 1.5s ease-in-out';
    }
  }, 100);
  
  showView('results');
}

/**
 * Cargar una prueba específica
 */
function loadLevel(courseId, levelId) {
  const level = getLevel(courseId, levelId);
  if (!level) {
    console.error('Prueba no encontrada');
    return;
  }
  
  // Actualizar indicador de prueba
  const levelIndicator = document.getElementById('level-indicator');
  const course = getCourse(courseId);
  levelIndicator.textContent = `Prueba ${levelId} de ${course.levels.length}`;
  
  // Update navigation buttons
  const prevBtn = document.getElementById('prev-level-btn');
  const nextBtn = document.getElementById('next-level-btn');
  prevBtn.disabled = levelId === 1;
  nextBtn.disabled = levelId === course.levels.length;
  
  // Render Markdown content
  renderMarkdown(level.markdown);
  
  // Update tasks
  const tasksList = document.getElementById('tasks-list');
  tasksList.innerHTML = '';
  if (level.tasks && level.tasks.length > 0) {
    level.tasks.forEach(task => {
      const li = document.createElement('li');
      li.textContent = task;
      tasksList.appendChild(li);
    });
  }
  
  // Update validationId for verify button
  const verifyBtn = document.getElementById('verify-btn');
  verifyBtn.dataset.validationId = level.validationId;
  
  // Scroll to top of instructions panel
  document.querySelector('.left-panel').scrollTop = 0;
}

/**
 * Renderizar Markdown con bloques interactivos
 */
function renderMarkdown(markdownText) {
  const markdownContainer = document.getElementById('markdown-content');
  
  // Función para escapar HTML
  function escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }
  
  // Configurar renderer personalizado
  const renderer = new marked.Renderer();
  
  renderer.code = function(code, language) {
    // Render code blocks as regular code (no click-to-run)
    return `<pre><code class="language-${language}">${escapeHtml(code)}</code></pre>`;
  };
  
  marked.setOptions({
    renderer: renderer,
    breaks: true,
    gfm: true
  });
  
  markdownContainer.innerHTML = marked.parse(markdownText);
}

// ============================================
// INICIALIZACIÓN DE TERMINAL
// ============================================

function initializeTerminal() {
  // Conectar a Socket.io
  socket = io();
  
  // Inicializar terminal xterm.js
  term = new Terminal({
    cursorBlink: true,
    theme: {
      background: '#000000',
      foreground: '#ffffff'
    }
  });
  
  fitAddon = new FitAddon.FitAddon();
  term.loadAddon(fitAddon);
  
  term.open(document.getElementById('terminal-container'));
  fitAddon.fit();
  
  // Ajustar tamaño cuando la ventana cambie
  window.addEventListener('resize', () => {
    if (fitAddon) {
      fitAddon.fit();
      if (socket) {
        socket.emit('resize', { cols: term.cols, rows: term.rows });
      }
    }
  });
  
  // Comunicación Socket.io
  socket.on('output', (data) => {
    term.write(data);
  });
  
  socket.on('exit', ({ code, signal }) => {
    term.write(`\r\n[Shell cerrada con código ${code}]\r\n`);
  });
  
  term.onData((data) => {
    if (socket) {
      socket.emit('input', data);
    }
  });
}

// ============================================
// EVENT LISTENERS
// ============================================

// Click-to-run removed - users must type commands manually

// Navegación de pruebas
document.getElementById('prev-level-btn').addEventListener('click', () => {
  if (currentLevel > 1) {
    currentLevel--;
    loadLevel(currentCourse.id, currentLevel);
  }
});

document.getElementById('next-level-btn').addEventListener('click', () => {
  const course = getCourse(currentCourse.id);
  if (currentLevel < course.levels.length) {
    currentLevel++;
    loadLevel(currentCourse.id, currentLevel);
  }
});

// Botón Home
document.getElementById('home-btn').addEventListener('click', () => {
  showView('home');
});

// Verify button
document.getElementById('verify-btn').addEventListener('click', async () => {
  const verifyBtn = document.getElementById('verify-btn');
  const validationId = verifyBtn.dataset.validationId;
  
  if (!validationId) {
    alert('Error: ID de validación no encontrado para esta prueba.');
    return;
  }
  
  try {
    const response = await fetch('/verify-step', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ validationId })
    });
    
    const result = await response.json();
    
    if (result.success) {
      alert('✅ ' + result.message);
      // Marcar nivel como completado
      completedLevels.add(currentLevel);
      
      // Verificar si se completaron todos los niveles
      const course = getCourse(currentCourse);
      if (course && completedLevels.size === course.levels.length) {
        // Mostrar resultados después de un breve delay
        setTimeout(() => {
          showResults(currentCourse);
        }, 1000);
      }
    } else {
      alert('❌ ' + result.message);
    }
  } catch (error) {
    console.error('Error verifying:', error);
    alert('Error al verificar el progreso. Por favor, intenta de nuevo.');
  }
});

// ============================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ============================================

// Initialize resizer functionality
function initializeResizer() {
  const resizer = document.getElementById('resizer');
  const leftPanel = document.getElementById('left-panel');
  const rightPanel = document.getElementById('right-panel');
  let isResizing = false;

  resizer.addEventListener('mousedown', (e) => {
    isResizing = true;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', stopResizing);
    e.preventDefault();
  });

  function handleMouseMove(e) {
    if (!isResizing) return;
    
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
    
    // Limit resizing between 20% and 80%
    if (newLeftWidth >= 20 && newLeftWidth <= 80) {
      leftPanel.style.width = newLeftWidth + '%';
      rightPanel.style.width = (100 - newLeftWidth) + '%';
    }
  }

  function stopResizing() {
    isResizing = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', stopResizing);
  }
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  // Render Home view initially
  renderHomeView();
  showView('home');
  
  // Initialize resizer
  initializeResizer();
  
  // Botones de resultados (se asignan dinámicamente después de renderizar)
  document.addEventListener('click', (e) => {
    if (e.target.id === 'results-home-btn') {
      showView('home');
      completedLevels.clear();
    } else if (e.target.id === 'results-retry-btn') {
      if (currentCourse) {
        showView('lesson');
        loadLevel(currentCourse.id, 1);
      }
    }
  });
  
  console.log('✅ Application initialized correctly');
  console.log('📚 Courses loaded:', Object.keys(courses).length);
});
