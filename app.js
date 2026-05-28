/**
 * LÓGICA DE APLICACIÓN - PRUEBAS NACIONALES RD INTERACTIVA
 */

// ==========================================================================
// CONFIGURACIÓN DE AUDIO SINTETIZADO (Web Audio API)
// ==========================================================================
class SoundSystem {
  constructor() {
    this.enabled = localStorage.getItem("sound_enabled") !== "false";
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem("sound_enabled", this.enabled);
    return this.enabled;
  }

  play(type) {
    if (!this.enabled) return;
    this.init();
    
    // Evitar bloqueos de reproducción del navegador
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    
    switch (type) {
      case "click":
        this.synthesizeClick(now);
        break;
      case "correct":
        this.synthesizeCorrect(now);
        break;
      case "incorrect":
        this.synthesizeIncorrect(now);
        break;
      case "win":
        this.synthesizeWin(now);
        break;
    }
  }

  synthesizeClick(now) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, now);
    
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.05);
  }

  synthesizeCorrect(now) {
    // Sonido alegre de arpegio (dos notas brillantes: Do5 y Mi5)
    const playNote = (freq, start, duration) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);
      
      gain.gain.setValueAtTime(0.15, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(start);
      osc.stop(start + duration);
    };

    playNote(523.25, now, 0.15); // C5 (Do)
    playNote(659.25, now + 0.08, 0.25); // E5 (Mi)
  }

  synthesizeIncorrect(now) {
    // Sonido descendente suave con ligera distorsión armónica
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(130, now);
    osc1.frequency.linearRampToValueAtTime(85, now + 0.35);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(132, now);
    osc2.frequency.linearRampToValueAtTime(87, now + 0.35);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.35);
    osc2.stop(now + 0.35);
  }

  synthesizeWin(now) {
    // Fanfarria triunfal de acordes ascendentes Do mayor
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C4, E4, G4, C5, E5, G5, C6
    
    notes.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const delay = index * 0.08;
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + delay);
      
      gain.gain.setValueAtTime(0.1, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.4);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + delay);
      osc.stop(now + delay + 0.4);
    });
  }
}

const sounds = new SoundSystem();


// ==========================================================================
// ESTADO DE LA APLICACIÓN
// ==========================================================================
let quizState = {
  currentSubject: "",
  questions: [],
  currentIndex: 0,
  score: 0,
  timeElapsed: 0,
  timerInterval: null,
  answeredQuestions: 0
};

// Estadísticas globales acumuladas
let globalStats = {
  totalAnswered: 0,
  totalCorrect: 0,
  scorePoints: 0
};


// ==========================================================================
// INICIALIZACIÓN AL CARGAR LA PÁGINA
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initSoundUI();
  loadGlobalStats();
  updateSubjectCounts();
  setupEventListeners();
  
  // Alerta de Bienvenida Oficial del Creador (Se muestra solo una vez por sesión)
  setTimeout(() => {
    if (!sessionStorage.getItem('welcomeShown')) {
      alert("¡Bienvenidos a la plataforma de Pruebas Nacionales!\n\nEsta página es propiedad y fue desarrollada íntegramente por Cristian Miguel Ortiz, estudiante de 6to de Equipos Electrónicos.\n\n¡Espero que les sirva de mucha ayuda para estudiar!");
      sessionStorage.setItem('welcomeShown', 'true');
    }
  }, 500);
  
  // Registrar clicks auditivos generales para botones interactivos
  document.querySelectorAll("button, .subject-card").forEach(el => {
    el.addEventListener("click", () => sounds.play("click"));
  });
});


// ==========================================================================
// CONTROL DE TEMAS (Claro / Oscuro)
// ==========================================================================
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.setAttribute("data-theme", savedTheme);
  updateThemeUI(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.body.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.body.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeUI(newTheme);
}

function updateThemeUI(theme) {
  const icon = document.getElementById("theme-icon");
  const text = document.getElementById("theme-text");
  
  if (theme === "dark") {
    icon.className = "fa-solid fa-sun";
    text.textContent = "Modo Claro";
  } else {
    icon.className = "fa-solid fa-moon";
    text.textContent = "Modo Oscuro";
  }
}


// ==========================================================================
// CONTROL DE INTERFAZ DE SONIDO
// ==========================================================================
function initSoundUI() {
  const btn = document.getElementById("btn-sound-toggle");
  const icon = document.getElementById("sound-icon");
  const text = document.getElementById("sound-text");
  
  if (sounds.enabled) {
    icon.className = "fa-solid fa-volume-high";
    text.textContent = "Sonido";
    btn.style.opacity = "1";
  } else {
    icon.className = "fa-solid fa-volume-xmark";
    text.textContent = "Silencio";
    btn.style.opacity = "0.7";
  }
}

function toggleSound() {
  const isEnabled = sounds.toggle();
  initSoundUI();
  if (isEnabled) {
    sounds.play("click");
  }
}


// ==========================================================================
// GESTIÓN DE PANTALLAS (Single Page Experience)
// ==========================================================================
function switchView(viewId) {
  // Ocultar todas las pantallas principales
  document.querySelectorAll(".view-section").forEach(section => {
    section.classList.remove("active");
  });
  
  // Mostrar la pantalla seleccionada
  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}


// ==========================================================================
// ESTADÍSTICAS GLOBALES
// ==========================================================================
function loadGlobalStats() {
  const storedStats = localStorage.getItem("pruebas_nacionales_stats");
  if (storedStats) {
    globalStats = JSON.parse(storedStats);
  } else {
    globalStats = { totalAnswered: 0, totalCorrect: 0, scorePoints: 0 };
  }
  
  // Renderizar estadísticas en el dashboard
  document.getElementById("stat-answered").textContent = globalStats.totalAnswered;
  document.getElementById("stat-score").textContent = `${globalStats.scorePoints} pts`;
  
  const accuracy = globalStats.totalAnswered > 0 
    ? Math.round((globalStats.totalCorrect / globalStats.totalAnswered) * 100) 
    : 0;
  
  document.getElementById("stat-accuracy").textContent = `${accuracy}%`;
}

function saveGlobalStats(attemptCorrect, attemptTotal) {
  globalStats.totalAnswered += attemptTotal;
  globalStats.totalCorrect += attemptCorrect;
  globalStats.scorePoints += (attemptCorrect * 10); // 10 puntos por cada acierto
  
  localStorage.setItem("pruebas_nacionales_stats", JSON.stringify(globalStats));
  loadGlobalStats();
}

function resetStats() {
  if (confirm("¿Estás seguro de que deseas reiniciar todas tus estadísticas? Esta acción no se puede deshacer.")) {
    globalStats = { totalAnswered: 0, totalCorrect: 0, scorePoints: 0 };
    localStorage.setItem("pruebas_nacionales_stats", JSON.stringify(globalStats));
    loadGlobalStats();
    sounds.play("incorrect");
  }
}

function updateSubjectCounts() {
  const subjects = ["espanol", "matematicas", "sociales", "naturaleza"];
  subjects.forEach(sub => {
    const qList = window.questionManager.getBySubject(sub);
    const countEl = document.getElementById(`count-${sub}`);
    if (countEl) {
      countEl.textContent = `${qList.length} Pregunta${qList.length === 1 ? "" : "s"}`;
    }
  });
}


// ==========================================================================
// LÓGICA DEL SIMULACRO / EXAMEN
// ==========================================================================
function startQuiz(subject) {
  sounds.init();
  
  // Obtener preguntas de la materia y barajarlas
  let allQuestions = window.questionManager.getBySubject(subject);
  
  if (allQuestions.length === 0) {
    alert("¡Vaya! Aún no tienes preguntas en esta materia. Usa el importador para añadir algunas.");
    return;
  }
  
  // Barajar preguntas
  allQuestions = [...allQuestions].sort(() => Math.random() - 0.5);
  
  // Limitar a máximo 5 preguntas por simulacro para agilizar el estudio
  quizState.questions = allQuestions.slice(0, 5);
  quizState.currentSubject = subject;
  quizState.currentIndex = 0;
  quizState.score = 0;
  quizState.timeElapsed = 0;
  quizState.answeredQuestions = 0;
  
  // Configurar insignia visual de la materia en el quiz
  const badge = document.getElementById("quiz-subject-badge");
  const subjectsDetails = {
    espanol: { nombre: "Lengua Española", color: "var(--materia-espanol)" },
    matematicas: { nombre: "Matemáticas", color: "var(--materia-matematicas)" },
    sociales: { nombre: "Ciencias Sociales", color: "var(--materia-sociales)" },
    naturaleza: { nombre: "Ciencias Naturaleza", color: "var(--materia-naturaleza)" }
  };
  
  const detail = subjectsDetails[subject] || { nombre: "General", color: "var(--accent-blue)" };
  badge.textContent = detail.nombre;
  badge.style.backgroundColor = detail.color;
  
  // Configurar color de la barra de progreso
  document.getElementById("quiz-progress-fill").style.backgroundColor = detail.color;
  
  // Iniciar temporizador
  clearInterval(quizState.timerInterval);
  const timerText = document.getElementById("timer-text");
  timerText.textContent = "00:00";
  timerText.classList.remove("timer-danger");
  
  quizState.timerInterval = setInterval(() => {
    quizState.timeElapsed++;
    const mins = String(Math.floor(quizState.timeElapsed / 60)).padStart(2, "0");
    const secs = String(quizState.timeElapsed % 60).padStart(2, "0");
    timerText.textContent = `${mins}:${secs}`;
    
    // Alerta de tiempo en rojo si pasa de los 3 minutos
    if (quizState.timeElapsed > 180) {
      timerText.classList.add("timer-danger");
    }
  }, 1000);
  
  renderQuestion();
  switchView("view-quiz");
}

function renderQuestion() {
  const current = quizState.questions[quizState.currentIndex];
  
  // Contador e Indicador
  document.getElementById("quiz-question-number").textContent = `Pregunta ${quizState.currentIndex + 1} de ${quizState.questions.length}`;
  
  // Asignar color de la materia al número de la pregunta
  const subjectsColors = {
    espanol: "var(--materia-espanol)",
    matematicas: "var(--materia-matematicas)",
    sociales: "var(--materia-sociales)",
    naturaleza: "var(--materia-naturaleza)"
  };
  document.getElementById("quiz-question-number").style.color = subjectsColors[quizState.currentSubject] || "var(--accent-blue)";
  
  // Texto de la Pregunta (reemplazar marcadores matemáticos por legibilidad simple)
  // Texto de la Pregunta
  if (window.MathJax) {
    document.getElementById("quiz-question-text").innerHTML = current.pregunta;
  } else {
    let cleanText = current.pregunta
      .replace(/\$(.*?)\$/g, '$1') // Reemplazar formato LaTeX inline simple $x$ por x
      .replace(/\\sqrt\{(.*?)\}/g, '√($1)')
      .replace(/\\cos\((.*?)\)/g, 'cos($1)')
      .replace(/\^2/g, '²');
    document.getElementById("quiz-question-text").textContent = cleanText;
  }
  
  // Progreso de la Barra
  const progressPercent = (quizState.currentIndex / quizState.questions.length) * 100;
  document.getElementById("quiz-progress-fill").style.width = `${progressPercent}%`;
  document.getElementById("progress-bar-container").setAttribute("aria-valuenow", progressPercent);
  
  // Contenedor de Opciones
  const optionsContainer = document.getElementById("quiz-options-container");
  optionsContainer.innerHTML = "";
  
  // Explicación oculta al iniciar pregunta
  const explanationBox = document.getElementById("quiz-explanation-box");
  explanationBox.style.display = "none";
  
  // Siguiente deshabilitado
  const btnNext = document.getElementById("btn-quiz-next");
  btnNext.disabled = true;
  btnNext.innerHTML = quizState.currentIndex === quizState.questions.length - 1 
    ? 'Ver Resultados <i class="fa-solid fa-square-poll-vertical"></i>' 
    : 'Siguiente <i class="fa-solid fa-arrow-right"></i>';

  // Renderizar las 4 opciones
  current.opciones.forEach((opcion, index) => {
    const letters = ["A", "B", "C", "D"];
    
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.id = `option-${index}`;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", "false");
    
    // Limpieza matemática simple fallback
    const cleanOpcion = window.MathJax ? opcion : opcion.replace(/\$(.*?)\$/g, '$1').replace(/\^2/g, '²');
    
    btn.innerHTML = `
      <span class="option-letter" aria-hidden="true">${letters[index]}</span>
      <span>${cleanOpcion}</span>
    `;
    
    // Configurar color hover personalizado mediante variable inline
    const color = subjectsColors[quizState.currentSubject] || "var(--accent-blue)";
    btn.style.setProperty("--subject-color", color);
    
    btn.onclick = () => selectOption(index);
    optionsContainer.appendChild(btn);
  });

  // Re-procesar ecuaciones matemáticas mediante MathJax si está cargado
  if (window.MathJax && window.MathJax.typesetPromise) {
    window.MathJax.typesetPromise();
  }
}

function selectOption(selectedIndex) {
  const current = quizState.questions[quizState.currentIndex];
  const correctIndex = current.respuestaCorrecta;
  
  // Deshabilitar todos los botones de opciones
  const options = document.querySelectorAll(".option-btn");
  options.forEach(opt => {
    opt.disabled = true;
    opt.setAttribute("aria-checked", "false");
  });
  
  document.getElementById(`option-${selectedIndex}`).setAttribute("aria-checked", "true");
  
  const isCorrect = selectedIndex === correctIndex;
  
  // Clases y sonidos de retroalimentación
  if (isCorrect) {
    document.getElementById(`option-${selectedIndex}`).classList.add("correct");
    sounds.play("correct");
    quizState.score++;
  } else {
    document.getElementById(`option-${selectedIndex}`).classList.add("incorrect");
    document.getElementById(`option-${correctIndex}`).classList.add("correct");
    sounds.play("incorrect");
  }
  
  // Revelar panel explicativo
  const explanationBox = document.getElementById("quiz-explanation-box");
  const explanationTitle = document.getElementById("quiz-explanation-title");
  const explanationText = document.getElementById("quiz-explanation-text");
  
  explanationBox.className = `explanation-card ${isCorrect ? "correct" : "incorrect"}`;
  explanationTitle.innerHTML = isCorrect 
    ? '<i class="fa-solid fa-circle-check" style="color: var(--success);"></i> ¡Correcto! Explicación:'
    : '<i class="fa-solid fa-circle-xmark" style="color: var(--error);"></i> Incorrecto. Explicación:';
  
  // Limpieza matemática simple fallback
  const cleanExplicacion = window.MathJax ? current.explicacion : current.explicacion.replace(/\$(.*?)\$/g, '$1').replace(/\^2/g, '²');
  if (window.MathJax) {
    explanationText.innerHTML = cleanExplicacion;
  } else {
    explanationText.textContent = cleanExplicacion;
  }
  explanationBox.style.display = "block";

  // Re-procesar ecuaciones matemáticas mediante MathJax si está cargado
  if (window.MathJax && window.MathJax.typesetPromise) {
    window.MathJax.typesetPromise();
  }
  
  // Habilitar botón Siguiente
  document.getElementById("btn-quiz-next").disabled = false;
  quizState.answeredQuestions++;
}

function nextQuestion() {
  quizState.currentIndex++;
  if (quizState.currentIndex < quizState.questions.length) {
    sounds.play("click");
    renderQuestion();
  } else {
    showResults();
  }
}

function exitQuiz() {
  if (confirm("¿Estás seguro de que deseas salir del simulacro en progreso? Perderás el avance actual.")) {
    clearInterval(quizState.timerInterval);
    switchView("view-dashboard");
    sounds.play("click");
  }
}


// ==========================================================================
// PANTALLA DE RESULTADOS
// ==========================================================================
function showResults() {
  clearInterval(quizState.timerInterval);
  sounds.play("win");
  
  const total = quizState.questions.length;
  const correct = quizState.score;
  const percentage = Math.round((correct / total) * 100);
  
  // Registrar estadísticas acumuladas
  saveGlobalStats(correct, total);
  
  // Rellenar datos en la UI de Resultados
  document.getElementById("results-percentage").textContent = `${percentage}%`;
  document.getElementById("results-fraction").textContent = `${correct} de ${total}`;
  document.getElementById("results-correct-count").textContent = correct;
  
  // Calcular tiempo
  const mins = String(Math.floor(quizState.timeElapsed / 60)).padStart(2, "0");
  const secs = String(quizState.timeElapsed % 60).padStart(2, "0");
  document.getElementById("results-time").textContent = `${mins}:${secs}`;
  
  // Mensaje e Icono dinámico según rendimiento
  const iconEl = document.getElementById("results-icon");
  const titleEl = document.getElementById("results-title");
  const messageEl = document.getElementById("results-message");
  
  if (percentage === 100) {
    iconEl.innerHTML = '<i class="fa-solid fa-crown" style="color: var(--accent-gold);"></i>';
    titleEl.textContent = "¡Calificación Perfecta!";
    messageEl.textContent = "¡Impresionante! Tienes un dominio absoluto de esta materia. Estás 100% listo para las Pruebas Nacionales.";
    
    // Disparar confeti premium
    triggerConfetti();
  } else if (percentage >= 80) {
    iconEl.innerHTML = '<i class="fa-solid fa-trophy" style="color: var(--accent-gold);"></i>';
    titleEl.textContent = "¡Excelente Trabajo!";
    messageEl.textContent = "¡Muy buen rendimiento! Estás a un paso de la excelencia. Sigue practicando de esta manera.";
    triggerConfettiSoft();
  } else if (percentage >= 60) {
    iconEl.innerHTML = '<i class="fa-solid fa-medal" style="color: var(--text-secondary);"></i>';
    titleEl.textContent = "¡Aprobado!";
    messageEl.textContent = "Has aprobado el simulacro, pero aún tienes espacio para mejorar y asegurar una nota sobresaliente.";
  } else {
    iconEl.innerHTML = '<i class="fa-solid fa-circle-exclamation" style="color: var(--accent-red);"></i>';
    titleEl.textContent = "Sigue Estudiando";
    messageEl.textContent = "No te rindas. Las Pruebas Nacionales requieren práctica constante. ¡Repasa la teoría e inténtalo de nuevo!";
  }
  
  // Actualizar barra de progreso del quiz al 100% al finalizar
  document.getElementById("quiz-progress-fill").style.width = "100%";
  
  switchView("view-results");
}

function triggerConfetti() {
  if (typeof confetti === "function") {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#002F6C', '#CE1126', '#EAAA00'] // Colores Dominicanos (Azul, Rojo, Oro)
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#002F6C', '#CE1126', '#EAAA00']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }
}

function triggerConfettiSoft() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
}


// ==========================================================================
// IMPORTADOR INTELIGENTE DE CUADERNILLOS (PARSER)
// ==========================================================================
let activeDrafts = [];

function analyzeBookletText() {
  const text = document.getElementById("importer-textarea").value.trim();
  const defaultSubject = document.getElementById("importer-default-subject").value;
  
  if (!text) {
    alert("Por favor, copia y pega algún texto del cuadernillo antes de continuar.");
    return;
  }
  
  // Limpieza y estructuración del texto
  const lines = text.split("\n").map(l => l.trim()).filter(l => l.length > 0);
  const parsedQuestions = [];
  let currentQuestion = null;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Buscar inicio de pregunta: ej. "1. ¿...", "12)", "20- El..."
    const questionMatch = line.match(/^(\d+)[\.\)\-\s]+(.*)/i);
    if (questionMatch) {
      if (currentQuestion && currentQuestion.pregunta && currentQuestion.opciones.length >= 2) {
        parsedQuestions.push(currentQuestion);
      }
      
      currentQuestion = {
        materia: defaultSubject,
        pregunta: questionMatch[2].trim(),
        opciones: [],
        respuestaCorrecta: 0,
        explicacion: "Pregunta extraída del cuadernillo mediante el importador."
      };
      continue;
    }
    
    // Buscar opciones: ej. "a) París", "B. Roma", "C- Madrid", "d) Berlín"
    const optionMatch = line.match(/^([a-d])[\.\)\-\s]+(.*)/i);
    if (optionMatch && currentQuestion) {
      currentQuestion.opciones.push(optionMatch[2].trim());
      continue;
    }
    
    // Agregar texto complementario a la pregunta activa o a la última opción
    if (currentQuestion) {
      if (currentQuestion.opciones.length === 0) {
        currentQuestion.pregunta += " " + line;
      } else {
        const lastIdx = currentQuestion.opciones.length - 1;
        currentQuestion.opciones[lastIdx] += " " + line;
      }
    }
  }
  
  // Añadir la última procesada
  if (currentQuestion && currentQuestion.pregunta && currentQuestion.opciones.length >= 2) {
    parsedQuestions.push(currentQuestion);
  }
  
  if (parsedQuestions.length === 0) {
    // Si el parseo estricto falla, intentar una división por bloques de párrafos simple
    alert("No se detectó el formato numerado tradicional (1, 2, A, B...). Crearemos una pregunta vacía editable con tu texto.");
    parsedQuestions.push({
      materia: defaultSubject,
      pregunta: text.substring(0, 100) + (text.length > 100 ? "..." : ""),
      opciones: ["Opción A", "Opción B", "Opción C", "Opción D"],
      respuestaCorrecta: 0,
      explicacion: "Pregunta añadida manualmente."
    });
  }
  
  // Guardar borradores e inyectar en UI
  activeDrafts = parsedQuestions;
  renderDraftCards();
}

function renderDraftCards() {
  const container = document.getElementById("drafts-cards-container");
  const section = document.getElementById("importer-drafts-section");
  const countEl = document.getElementById("drafts-count");
  
  container.innerHTML = "";
  countEl.textContent = activeDrafts.length;
  
  activeDrafts.forEach((draft, draftIdx) => {
    // Asegurar que tenga siempre 4 opciones para cumplir estructura
    while (draft.opciones.length < 4) {
      draft.opciones.push(`Opción ${["A", "B", "C", "D"][draft.opciones.length]}`);
    }
    // Si tiene más de 4, recortar
    if (draft.opciones.length > 4) {
      draft.opciones = draft.opciones.slice(0, 4);
    }
    
    const card = document.createElement("div");
    card.className = "draft-card";
    card.id = `draft-card-${draftIdx}`;
    
    card.innerHTML = `
      <div class="draft-header">
        <span class="draft-badge"><i class="fa-solid fa-cube"></i> Borrador #${draftIdx + 1}</span>
        <div>
          <label for="draft-subject-${draftIdx}" style="display:inline-block; font-size:0.75rem; font-weight:700; margin-right:5px;">Materia:</label>
          <select id="draft-subject-${draftIdx}" class="select-premium">
            <option value="espanol" ${draft.materia === "espanol" ? "selected" : ""}>Lengua Española</option>
            <option value="matematicas" ${draft.materia === "matematicas" ? "selected" : ""}>Matemáticas</option>
            <option value="sociales" ${draft.materia === "sociales" ? "selected" : ""}>Ciencias Sociales</option>
            <option value="naturaleza" ${draft.materia === "naturaleza" ? "selected" : ""}>Ciencias de la Naturaleza</option>
          </select>
        </div>
      </div>

      <div class="draft-field">
        <label for="draft-question-${draftIdx}">Texto de la Pregunta:</label>
        <input type="text" id="draft-question-${draftIdx}" class="input-premium" value="${draft.pregunta.replace(/"/g, '&quot;')}">
      </div>

      <label style="display:block; font-size:0.8rem; font-weight:700; text-transform:uppercase; color:var(--text-secondary); margin-bottom:0.5rem;">
        Opciones (Marca el radio para definir la CORRECTA):
      </label>
      
      <div class="draft-options-grid">
        ${draft.opciones.map((opc, opcIdx) => `
          <div class="draft-option-input">
            <input type="radio" name="draft-correct-${draftIdx}" id="draft-radio-${draftIdx}-${opcIdx}" class="draft-option-radio" ${opcIdx === draft.respuestaCorrecta ? "checked" : ""}>
            <input type="text" id="draft-opc-${draftIdx}-${opcIdx}" class="input-premium" value="${opc.replace(/"/g, '&quot;')}">
          </div>
        `).join("")}
      </div>

      <div class="draft-field">
        <label for="draft-explanation-${draftIdx}">Explicación Didáctica:</label>
        <input type="text" id="draft-explanation-${draftIdx}" class="input-premium" value="${draft.explicacion.replace(/"/g, '&quot;')}">
      </div>

      <div class="draft-actions">
        <button onclick="discardDraft(${draftIdx})" class="btn-secondary" style="border-color: var(--accent-red); color: var(--accent-red); padding: 0.5rem 1.2rem; font-size:0.85rem;">
          <i class="fa-solid fa-trash-can"></i> Descartar
        </button>
        <button onclick="saveDraft(${draftIdx})" class="btn-primary" style="padding: 0.5rem 1.2rem; font-size:0.85rem;">
          <i class="fa-solid fa-cloud-arrow-up"></i> Guardar Pregunta
        </button>
      </div>
    `;
    
    container.appendChild(card);
  });
  
  section.style.display = "block";
  
  // Desplazar visualmente hacia el primer borrador analizado
  document.getElementById("importer-drafts-section").scrollIntoView({ behavior: "smooth" });
}

window.saveDraft = function(draftIdx) {
  sounds.play("click");
  
  const questionText = document.getElementById(`draft-question-${draftIdx}`).value.trim();
  const subject = document.getElementById(`draft-subject-${draftIdx}`).value;
  const explanation = document.getElementById(`draft-explanation-${draftIdx}`).value.trim();
  
  // Recoger opciones e identificar correcta
  const opciones = [];
  let correctIdx = 0;
  
  for (let o = 0; o < 4; o++) {
    const val = document.getElementById(`draft-opc-${draftIdx}-${o}`).value.trim();
    opciones.push(val || `Opción ${o + 1}`);
    
    if (document.getElementById(`draft-radio-${draftIdx}-${o}`).checked) {
      correctIdx = o;
    }
  }
  
  if (!questionText) {
    alert("La pregunta no puede estar vacía.");
    return;
  }
  
  // Guardar en base de datos local
  window.questionManager.add({
    materia: subject,
    pregunta: questionText,
    opciones: opciones,
    respuestaCorrecta: correctIdx,
    explicacion: explanation
  });
  
  // Efecto visual de guardado exitoso
  const card = document.getElementById(`draft-card-${draftIdx}`);
  card.style.transition = "all 0.4s ease";
  card.style.backgroundColor = "var(--success-bg)";
  card.style.borderColor = "var(--success)";
  card.style.transform = "scale(0.98)";
  card.style.opacity = "0.7";
  
  card.querySelector(".draft-actions").innerHTML = `
    <span style="color: var(--success); font-weight: 700; display: inline-flex; align-items: center; gap: 0.5rem;">
      <i class="fa-solid fa-circle-check"></i> ¡Guardada con éxito!
    </span>
  `;
  
  sounds.play("correct");
  
  // Actualizar conteos
  updateSubjectCounts();
  
  // Desactivar entradas de la tarjeta guardada
  card.querySelectorAll("input, select").forEach(el => el.disabled = true);
};

window.discardDraft = function(draftIdx) {
  sounds.play("click");
  
  const card = document.getElementById(`draft-card-${draftIdx}`);
  card.style.transition = "all 0.3s ease";
  card.style.transform = "translateX(50px)";
  card.style.opacity = "0";
  
  setTimeout(() => {
    card.remove();
    // Actualizar el conteo de borradores
    const remaining = document.querySelectorAll("#drafts-cards-container .draft-card").length;
    document.getElementById("drafts-count").textContent = remaining;
    
    if (remaining === 0) {
      document.getElementById("importer-drafts-section").style.display = "none";
    }
  }, 300);
};


// ==========================================================================
// ASIGNACIÓN DE ENLACES DE EVENTOS Y BOTONES
// ==========================================================================
function setupEventListeners() {
  // Navegación
  document.getElementById("btn-quiz-exit").onclick = () => exitQuiz();
  
  // Controles del Quiz
  document.getElementById("btn-quiz-next").onclick = () => nextQuestion();
  
  // Resultados
  document.getElementById("btn-results-home").onclick = () => {
    sounds.play("click");
    switchView("view-dashboard");
  };
  
  document.getElementById("btn-results-retry").onclick = () => {
    sounds.play("click");
    startQuiz(quizState.currentSubject);
  };
  
  // Botones de Navegación del Header
  document.getElementById("btn-theme-toggle").onclick = () => toggleTheme();
  document.getElementById("btn-sound-toggle").onclick = () => toggleSound();
  
  // Acciones de Estadísticas
  document.getElementById("btn-reset-stats").onclick = () => resetStats();
  

  // Créditos Escolares
  document.getElementById("link-credits").onclick = (e) => {
    e.preventDefault();
    alert("Pruebas Nacionales RD Interactiva v1.0.0\n\nCreador y Administrador: Cristian Miguel Ortiz\nCurso: 6to de Equipos Electrónicos\n\nPlataforma desarrollada con pasión para motivar el autoestudio en los estudiantes de Secundaria de la República Dominicana.");
  };

  // Centro de Estudio (Biblioteca)
  document.getElementById("btn-open-library").onclick = () => {
    sounds.play("click");
    switchView("view-library");
    loadLibraryContent("espanol"); // Default tab
  };
  
  document.getElementById("btn-library-exit").onclick = () => {
    sounds.play("click");
    switchView("view-dashboard");
  };

  document.querySelectorAll(".lib-tab").forEach(tab => {
    tab.onclick = (e) => {
      sounds.play("click");
      document.querySelectorAll(".lib-tab").forEach(t => {
        t.classList.remove("active");
        t.style.backgroundColor = "var(--bg-card)";
        t.style.color = "var(--text-secondary)";
        t.style.border = "1px solid var(--border-color)";
      });
      
      const target = e.target;
      target.classList.add("active");
      const subject = target.getAttribute("data-subject");
      
      // Update active tab styles based on subject
      target.style.backgroundColor = `var(--materia-${subject}-bg)`;
      target.style.color = `var(--materia-${subject})`;
      target.style.border = `1px solid var(--materia-${subject})`;
      
      loadLibraryContent(subject);
    };
  });

  // Instalación PWA (Descarga)
  const installBtn = document.getElementById("btn-install-app");
  if (installBtn) {
    installBtn.onclick = () => showInstallModal();
  }

  const closeInstallBtn = document.getElementById("btn-install-close");
  if (closeInstallBtn) {
    closeInstallBtn.onclick = () => closeInstallModal();
  }

  const actionInstallBtn = document.getElementById("btn-install-action");
  if (actionInstallBtn) {
    actionInstallBtn.onclick = () => triggerPwaInstall();
  }
}

function loadLibraryContent(subject) {
  const contentArea = document.getElementById("library-content-area");
  if (typeof LIBRARY_CONTENT !== 'undefined' && LIBRARY_CONTENT[subject]) {
    contentArea.innerHTML = LIBRARY_CONTENT[subject];
  } else {
    contentArea.innerHTML = "<p>Contenido no disponible.</p>";
  }
}

// Hacer startQuiz global para invocarlo desde los onclick del HTML
window.startQuiz = startQuiz;

// ==========================================================================
// REGISTRO DEL SERVICE WORKER (Para soporte PWA e instalación Offline)
// ==========================================================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        console.log('Service Worker registrado correctamente:', reg.scope);
      })
      .catch((err) => {
        console.error('Fallo al registrar el Service Worker:', err);
      });
  });
}

// ==========================================================================
// CONTROL DE INSTALACIÓN PWA (DESCARGAR APP)
// ==========================================================================
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  console.log('Evento beforeinstallprompt capturado y listo.');
  
  // Resaltar el botón de descarga con una animación suave cuando la PWA esté lista para instalar
  const installBtn = document.getElementById("btn-install-app");
  if (installBtn) {
    installBtn.style.animation = "pulse 1.5s infinite alternate";
  }
});

function showInstallModal() {
  sounds.play("click");
  const modal = document.getElementById("install-modal");
  const title = document.getElementById("install-title");
  const instructions = document.getElementById("install-instructions");
  const actionBtn = document.getElementById("btn-install-action");

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  const isLocalFile = window.location.protocol === 'file:';

  // Mostrar el modal con transición suave
  modal.style.display = "flex";
  setTimeout(() => {
    modal.style.opacity = "1";
  }, 10);

  // Configurar contenido según el entorno del usuario
  if (isStandalone) {
    title.textContent = "¡Aplicación Instalada!";
    instructions.innerHTML = `<p style="text-align: center; margin: 0;">Esta aplicación ya está instalada en tu dispositivo y funciona de manera nativa 100% offline (sin internet).<br><br>¡Busca el icono de <strong>Pruebas RD</strong> en tu pantalla de inicio!</p>`;
    actionBtn.style.display = "none";
  } else if (isLocalFile) {
    title.textContent = "Servidor Seguro Requerido";
    instructions.innerHTML = `<p style="color: var(--accent-red); font-weight: bold; margin-bottom: 0.75rem;"><i class="fa-solid fa-circle-exclamation"></i> Instalación deshabilitada en local (file://).</p>
      <p style="margin: 0; font-size: 0.95rem;">Para poder instalar la aplicación en tu celular o PC, debes abrirla a través de una conexión segura **HTTPS** (como tu enlace de **GitHub Pages**).<br><br>Sube los archivos a GitHub, entra al enlace web desde tu dispositivo y podrás instalarla desde allí de inmediato.</p>`;
    actionBtn.style.display = "none";
  } else if (isIOS) {
    title.textContent = "Descargar en iPhone / iPad";
    instructions.innerHTML = `<p style="margin-bottom: 0.75rem; font-weight: 500;">Sigue estos pasos en Safari para instalar:</p>
      <ol style="padding-left: 1.25rem; margin: 0; display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.95rem;">
        <li>Toca el botón <strong>Compartir</strong> <i class="fa-solid fa-share-from-square" style="color: var(--accent-blue);"></i> (el icono con una flecha hacia arriba en la barra inferior de Safari).</li>
        <li>Desplázate hacia abajo y selecciona <strong>Añadir a pantalla de inicio</strong> <i class="fa-solid fa-square-plus" style="color: var(--text-primary);"></i>.</li>
        <li>Presiona <strong>Añadir</strong> en la esquina superior derecha.</li>
      </ol>
      <p style="margin-top: 0.75rem; font-size: 0.85rem; color: var(--text-secondary); text-align: center;">¡Y listo! Se creará el acceso directo en tu pantalla de inicio.</p>`;
    actionBtn.style.display = "none";
  } else if (deferredPrompt) {
    title.textContent = "Descargar Aplicación";
    instructions.innerHTML = `<p style="margin: 0; text-align: center; font-size: 1.05rem;">¿Deseas instalar el simulador oficial de <strong>Pruebas Nacionales RD</strong> en tu dispositivo?<br><br>Se creará un acceso directo en tu pantalla y podrás estudiar en cualquier momento, <strong>incluso sin conexión a internet</strong>.</p>`;
    actionBtn.style.display = "inline-flex";
  } else {
    // Si no se capturó deferredPrompt pero soporta PWA (ej. en Mac Chrome donde a veces se hace desde el navbar)
    title.textContent = "Instalar en Celular o PC";
    instructions.innerHTML = `<p style="margin-bottom: 0.75rem;">Para instalar esta aplicación en tu dispositivo:</p>
      <ul style="padding-left: 1.25rem; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.95rem;">
        <li><strong>En Computadora:</strong> Haz clic en el icono de instalar (una pantalla con flecha hacia abajo o el botón <strong>+</strong>) que aparece en el extremo derecho de la barra de direcciones de tu navegador web.</li>
        <li><strong>En Android / Chrome:</strong> Abre el menú de opciones (los tres puntos en la esquina superior derecha) y selecciona <strong>Instalar aplicación</strong> o <strong>Añadir a pantalla principal</strong>.</li>
      </ul>`;
    actionBtn.style.display = "none";
  }
}

function closeInstallModal() {
  sounds.play("click");
  const modal = document.getElementById("install-modal");
  modal.style.opacity = "0";
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}

function triggerPwaInstall() {
  if (deferredPrompt) {
    sounds.play("click");
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('El usuario aceptó instalar la PWA');
      } else {
        console.log('El usuario rechazó instalar la PWA');
      }
      deferredPrompt = null;
      closeInstallModal();
      
      // Quitar la animación de pulso del botón
      const installBtn = document.getElementById("btn-install-app");
      if (installBtn) {
        installBtn.style.animation = "none";
      }
    });
  }
}
