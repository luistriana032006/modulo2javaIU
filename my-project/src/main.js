import './style.css'

// Datos de los temas de POO
const pooTopics = [
  { id: 'clases-objetos', title: 'Clases y Objetos', completed: false },
  { id: 'encapsulamiento', title: 'Encapsulamiento', completed: false },
  { id: 'herencia', title: 'Herencia', completed: false },
  { id: 'polimorfismo', title: 'Polimorfismo', completed: false },
  { id: 'abstraccion', title: 'Abstracción', completed: false },
  { id: 'interfaces', title: 'Interfaces', completed: false },
  { id: 'abstract-classes', title: 'Clases Abstractas', completed: false },
  { id: 'excepciones', title: 'Manejo de Excepciones', completed: false }
]

// Crear la interfaz de documentación POO
function createPOODocumentation() {
  const app = document.querySelector('#app')
  
  app.innerHTML = `
    <!-- Layout principal -->
    <div class="flex h-screen bg-gray-50 dark:bg-gray-900">
      <!-- Sidebar (Rectángulo vinotinto) -->
      <div class="w-80 bg-red-900 dark:bg-red-950 shadow-xl border-r-2 border-red-800 dark:border-red-900 flex flex-col">
        <!-- Header del sidebar -->
        <div class="p-6 border-b-2 border-red-800 dark:border-red-900">
          <h1 class="text-2xl font-bold text-white">POO en Java</h1>
          <p class="text-red-200 dark:text-red-300 text-sm mt-1">Programación Orientada a Objetos</p>
        </div>
        
        <!-- Navegación -->
        <nav class="flex-1 p-6 space-y-4">
          ${pooTopics.map(topic => `
            <div class="flex items-center space-x-3 p-4 rounded-lg hover:bg-red-800 dark:hover:bg-red-900 transition-colors">
              <input 
                type="checkbox" 
                id="check-${topic.id}"
                class="w-4 h-4 text-red-200 dark:text-red-300 rounded focus:ring-red-300 dark:focus:ring-red-400"
                ${topic.completed ? 'checked' : ''}
              />
              <a 
                href="#${topic.id}" 
                class="flex-1 text-red-100 dark:text-red-200 hover:text-white dark:hover:text-red-100 transition-colors ${topic.completed ? 'line-through' : ''}"
                data-topic="${topic.id}"
              >
                ${topic.title}
              </a>
            </div>
          `).join('')}
        </nav>
        
        <!-- Footer del sidebar -->
        <div class="p-6 border-t-2 border-red-800 dark:border-red-900">
          <div class="flex items-center justify-between">
            <span class="text-sm text-red-200 dark:text-red-300">Progreso</span>
            <span class="text-sm font-medium text-white">0/${pooTopics.length}</span>
          </div>
        </div>
      </div>
      
      <!-- Separador visual -->
      <div class="w-1 bg-gradient-to-b from-red-800 to-red-600 dark:from-red-900 dark:to-red-700"></div>
      
      <!-- Contenido principal (Rectángulo azul) -->
      <div class="flex-1 flex flex-col bg-blue-50 dark:bg-gray-800 ml-4">
        <!-- Header principal -->
        <header class="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 px-8 py-6">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-3xl font-bold text-gray-900 dark:text-white" id="content-title">Bienvenido a POO en Java</h2>
              <p class="text-gray-600 dark:text-gray-300 mt-2" id="content-subtitle">Selecciona un tema del menú para comenzar</p>
            </div>
            <div class="flex items-center space-x-4">
              <button id="theme-toggle" class="p-3 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 shadow-sm border border-gray-200 dark:border-gray-600 group">
                <svg class="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                </svg>
              </button>
            </div>
          </div>
        </header>
        
        <!-- Contenido dinámico (Una sola columna) -->
        <main class="flex-1 p-8 overflow-y-auto">
          <div id="content-area" class="max-w-4xl">
            <div class="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-8 text-left">
              <h3 class="text-4xl font-bold text-gray-900 dark:text-white mb-6 text-left">Programación Orientada a Objetos en Java</h3>
              <p class="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-left">
                La Programación Orientada a Objetos (POO) es un paradigma de programación que utiliza objetos para diseñar aplicaciones y programas informáticos.
              </p>
              
              <div class="space-y-8">
                <div class="bg-purple-50 dark:bg-purple-900/20 p-8 rounded-lg text-left">
                  <h4 class="text-2xl font-semibold text-purple-800 dark:text-purple-300 mb-4 text-left">¿Qué aprenderás?</h4>
                  <ul class="text-purple-700 dark:text-purple-200 space-y-3 text-lg text-left">
                    <li class="flex items-start text-left">
                      <span class="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full mr-3 mt-3 flex-shrink-0"></span>
                      <span class="text-left">Conceptos fundamentales de POO</span>
                    </li>
                    <li class="flex items-start text-left">
                      <span class="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full mr-3 mt-3 flex-shrink-0"></span>
                      <span class="text-left">Implementación en Java</span>
                    </li>
                    <li class="flex items-start text-left">
                      <span class="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full mr-3 mt-3 flex-shrink-0"></span>
                      <span class="text-left">Mejores prácticas</span>
                    </li>
                    <li class="flex items-start text-left">
                      <span class="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full mr-3 mt-3 flex-shrink-0"></span>
                      <span class="text-left">Ejemplos prácticos</span>
                    </li>
                  </ul>
                </div>
                
                <div class="bg-blue-50 dark:bg-blue-900/20 p-8 rounded-lg text-left">
                  <h4 class="text-2xl font-semibold text-blue-800 dark:text-blue-300 mb-4 text-left">Temas cubiertos</h4>
                  <ul class="text-blue-700 dark:text-blue-200 space-y-3 text-lg text-left">
                    <li class="flex items-start text-left">
                      <span class="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-3 flex-shrink-0"></span>
                      <span class="text-left">Clases y Objetos</span>
                    </li>
                    <li class="flex items-start text-left">
                      <span class="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-3 flex-shrink-0"></span>
                      <span class="text-left">Encapsulamiento</span>
                    </li>
                    <li class="flex items-start text-left">
                      <span class="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-3 flex-shrink-0"></span>
                      <span class="text-left">Herencia</span>
                    </li>
                    <li class="flex items-start text-left">
                      <span class="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 mt-3 flex-shrink-0"></span>
                      <span class="text-left">Polimorfismo</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `

  // Agregar funcionalidad
  initializeFunctionality()
}

// Inicializar funcionalidades
function initializeFunctionality() {
  // Manejo de checkboxes
  const checkboxes = document.querySelectorAll('input[type="checkbox"]')
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      const topicId = this.id.replace('check-', '')
      const topicLink = document.querySelector(`[data-topic="${topicId}"]`)
      
      if (this.checked) {
        topicLink.classList.add('line-through')
        updateProgress()
      } else {
        topicLink.classList.remove('line-through')
        updateProgress()
      }
      
      // Guardar en localStorage
      saveProgress()
    })
  })

  // Manejo de navegación
  const topicLinks = document.querySelectorAll('[data-topic]')
  topicLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault()
      const topicId = this.getAttribute('data-topic')
      loadTopicContent(topicId)
      
      // Marcar como activo
      topicLinks.forEach(l => l.classList.remove('text-purple-600', 'font-medium'))
      this.classList.add('text-purple-600', 'font-medium')
    })
  })

  // Toggle de tema
  const themeToggle = document.getElementById('theme-toggle')
  themeToggle.addEventListener('click', function() {
    toggleTheme()
  })

  // Cargar progreso guardado
  loadProgress()
  
  // Cargar tema guardado
  loadTheme()
}

// Función para cambiar tema
function toggleTheme() {
  const html = document.documentElement
  const isDark = html.classList.contains('dark')
  
  if (isDark) {
    html.classList.remove('dark')
    localStorage.setItem('theme', 'light')
    updateThemeUI('light')
  } else {
    html.classList.add('dark')
    localStorage.setItem('theme', 'dark')
    updateThemeUI('dark')
  }
}

// Actualizar UI del tema
function updateThemeUI(theme) {
  const themeToggle = document.getElementById('theme-toggle')
  
  if (theme === 'dark') {
    // Icono de sol para modo oscuro
    themeToggle.innerHTML = `
      <svg class="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m6.01-6.01l.707-.707m12.728 12.728l.707.707M6.01 6.01L5.303 5.303m12.728 12.728l.707.707M12 18a6 6 0 11-12 0 6 6 0 0112 0z"></path>
      </svg>
    `
  } else {
    // Icono de luna para modo claro
    themeToggle.innerHTML = `
      <svg class="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
      </svg>
    `
  }
}

// Cargar tema guardado
function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light'
  const html = document.documentElement
  
  if (savedTheme === 'dark') {
    html.classList.add('dark')
  } else {
    html.classList.remove('dark')
  }
  
  updateThemeUI(savedTheme)
}

// Cargar contenido de tema
function loadTopicContent(topicId) {
  const contentArea = document.getElementById('content-area')
  const contentTitle = document.getElementById('content-title')
  const contentSubtitle = document.getElementById('content-subtitle')
  
  const topic = pooTopics.find(t => t.id === topicId)
  
  if (topic) {
    contentTitle.textContent = topic.title
    contentSubtitle.textContent = 'Conceptos y ejemplos prácticos'
    
    contentArea.innerHTML = `
      <div class="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-8 text-left">
        <h3 class="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-left">${topic.title}</h3>
        <div class="prose max-w-none text-left">
          <p class="text-lg text-gray-600 dark:text-gray-300 mb-6 text-left">
            Contenido sobre ${topic.title.toLowerCase()} en Java. Aquí se mostrarán los conceptos, ejemplos de código y mejores prácticas.
          </p>
          <div class="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg text-left">
            <h4 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-left">Ejemplo de código</h4>
            <div class="bg-gray-900 dark:bg-gray-950 text-green-400 dark:text-green-300 p-4 rounded-lg font-mono text-sm text-left">
              <div class="flex items-center justify-between mb-2">
                <span class="text-gray-400 dark:text-gray-500">Java</span>
                <button class="text-xs bg-gray-700 dark:bg-gray-600 px-2 py-1 rounded hover:bg-gray-600 dark:hover:bg-gray-500">Copiar</button>
              </div>
              <pre class="text-left"><code>// Ejemplo de ${topic.title.toLowerCase()}
public class Ejemplo {
    // Código aquí
}</code></pre>
            </div>
          </div>
        </div>
      </div>
    `
  }
}

// Actualizar progreso
function updateProgress() {
  const completed = document.querySelectorAll('input[type="checkbox"]:checked').length
  const total = pooTopics.length
  const progressElement = document.querySelector('.text-purple-600:last-child')
  if (progressElement) {
    progressElement.textContent = `${completed}/${total}`
  }
}

// Guardar progreso
function saveProgress() {
  const progress = {}
  document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    const topicId = checkbox.id.replace('check-', '')
    progress[topicId] = checkbox.checked
  })
  localStorage.setItem('poo-progress', JSON.stringify(progress))
}

// Cargar progreso
function loadProgress() {
  const saved = localStorage.getItem('poo-progress')
  if (saved) {
    const progress = JSON.parse(saved)
    Object.keys(progress).forEach(topicId => {
      const checkbox = document.getElementById(`check-${topicId}`)
      const link = document.querySelector(`[data-topic="${topicId}"]`)
      if (checkbox && progress[topicId]) {
        checkbox.checked = true
        link.classList.add('line-through')
      }
    })
    updateProgress()
  }
}

// Inicializar la aplicación
createPOODocumentation()
