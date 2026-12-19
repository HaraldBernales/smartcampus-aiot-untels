/* ==========================================================================
   SmartCampus AIoT — Interactive Application Logic
   UNTELS · Ingeniería de Sistemas · Formulación y Evaluación de Proyectos TI
   Examen Final 2026-II
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA: EDT / WBS (3 Levels)
     ------------------------------------------------------------------------ */
  const WBS_DATA = [
    {
      code: '1.0',
      title: 'Gestión del Proyecto',
      accent: 'sky',
      role: 'Jefe de Proyecto TI',
      deliverables: 'Acta de constitución, plan de gestión, matriz de riesgos e informes de avance.',
      acceptance: 'Aprobación formal del sponsor y cumplimiento de hitos semanales.',
      children: [
        {
          code: '1.1',
          title: 'Inicio y Alcance',
          items: ['1.1.1 Acta de Constitución', '1.1.2 Registro de Stakeholders', '1.1.3 Levantamiento de Requisitos']
        },
        {
          code: '1.2',
          title: 'Planificación Integral',
          items: ['1.2.1 EDT y Cronograma PERT/CPM', '1.2.2 Presupuesto y Costos TI', '1.2.3 Plan de Riesgos y Calidad']
        },
        {
          code: '1.3',
          title: 'Seguimiento y Control',
          items: ['1.3.1 Comités de Seguimiento', '1.3.2 Control de Cambios', '1.3.3 Reportes Ejecutivos']
        }
      ]
    },
    {
      code: '2.0',
      title: 'Infraestructura IoT y Sensores',
      accent: 'cyan',
      role: 'Ingeniero IoT / Redes',
      deliverables: 'Sensores calibrados, gateways instalados, red de telemetría operativa por sede.',
      acceptance: '100% de nodos reportando lecturas válidas cada 30 segundos (uptime ≥ 98%).',
      children: [
        {
          code: '2.1',
          title: 'Adquisición y Calibración',
          items: ['2.1.1 Medidores de Energía (kWh)', '2.1.2 Sensores Temp./Hum./Luz', '2.1.3 Bancos de Prueba MQTT']
        },
        {
          code: '2.2',
          title: 'Despliegue Físico en Sedes',
          items: ['2.2.1 Canalización y Montaje', '2.2.2 Instalación de Gateways Edge', '2.2.3 Monitoreo de Equipos HVAC']
        },
        {
          code: '2.3',
          title: 'Conectividad y Seguridad',
          items: ['2.3.1 Segmentación VLAN IoT', '2.3.2 Certificados TLS por Nodo', '2.3.3 Pruebas de Cobertura Wi-Fi/LoRa']
        }
      ]
    },
    {
      code: '3.0',
      title: 'Plataforma Centralizada (Cloud/BD)',
      accent: 'blue',
      role: 'Arquitecto Cloud / Backend',
      deliverables: 'Broker MQTT, APIs REST/WebSocket, BD series de tiempo y arquitectura cloud.',
      acceptance: 'Latencia de ingesta < 2 s y disponibilidad del backend ≥ 99.5%.',
      children: [
        {
          code: '3.1',
          title: 'Arquitectura Cloud e IaC',
          items: ['3.1.1 Diseño de Microservicios', '3.1.2 Entornos Dev / Staging / Prod', '3.1.3 Gestión de Secretos e IAM']
        },
        {
          code: '3.2',
          title: 'Ingesta y Persistencia',
          items: ['3.2.1 Broker MQTT Escalable', '3.2.2 Pipeline ETL en Tiempo Real', '3.2.3 BD Series de Tiempo (Timescale)']
        },
        {
          code: '3.3',
          title: 'APIs y Gobernanza',
          items: ['3.3.1 API REST & WebSockets', '3.3.2 Auditoría y Backups Diarios', '3.3.3 Logs y Observabilidad']
        }
      ]
    },
    {
      code: '4.0',
      title: 'Modelos de IA y Analítica Predictiva',
      accent: 'indigo',
      role: 'Científico de Datos / ML',
      deliverables: 'Modelos de anomalías, pronóstico energético, motor de riesgo de fallas HVAC.',
      acceptance: 'F1-score ≥ 0.85 en anomalías y MAPE < 10% en proyección semanal de consumo.',
      children: [
        {
          code: '4.1',
          title: 'Ingeniería de Datos ML',
          items: ['4.1.1 Limpieza y Depuración', '4.1.2 Etiquetado de Eventos Hist.', '4.1.3 Feature Engineering Temporal']
        },
        {
          code: '4.2',
          title: 'Entrenamiento de Modelos',
          items: ['4.2.1 Detección de Anomalías', '4.2.2 Pronóstico de Consumo (kWh)', '4.2.3 Predicción de Fallas HVAC']
        },
        {
          code: '4.3',
          title: 'Despliegue MLOps',
          items: ['4.3.1 API de Inferencia en Línea', '4.3.2 Monitoreo de Data Drift', '4.3.3 Motor de Recomendaciones']
        }
      ]
    },
    {
      code: '5.0',
      title: 'Aplicación Web/Móvil (Alertas y Reportes)',
      accent: 'emerald',
      role: 'Desarrollador Full-Stack / UX',
      deliverables: 'Dashboard ejecutivo web/móvil, alertas push/correo y exportación de reportes.',
      acceptance: 'Pruebas de usabilidad aprobadas (≥ 4.0/5) y diseño responsivo validado.',
      children: [
        {
          code: '5.1',
          title: 'Diseño UX/UI',
          items: ['5.1.1 Wireframes y Design System', '5.1.2 Prototipo Interactivo Figma', '5.1.3 Accesibilidad y Modo Oscuro']
        },
        {
          code: '5.2',
          title: 'Dashboard y Alertas',
          items: ['5.2.1 Panel KPI en Tiempo Real', '5.2.2 Notificaciones Push / Email', '5.2.3 Gestión de Órdenes de Mant.']
        },
        {
          code: '5.3',
          title: 'Reportes e Integraciones',
          items: ['5.3.1 Exportación PDF / Excel', '5.3.2 Comparativas entre Sedes', '5.3.3 Roles y Control de Acceso']
        }
      ]
    },
    {
      code: '6.0',
      title: 'Pruebas, Capacitación y Cierre',
      accent: 'amber',
      role: 'QA Lead / Líder de Adopción',
      deliverables: 'Actas UAT, piloto validado, manuales, sesiones de capacitación y acta de cierre.',
      acceptance: 'Cero defectos críticos abiertos y 100% de administradores capacitados.',
      children: [
        {
          code: '6.1',
          title: 'Aseguramiento de Calidad',
          items: ['6.1.1 Pruebas Integrales End-to-End', '6.1.2 Pruebas de Carga y Seguridad', '6.1.3 Validación UAT con Usuarios']
        },
        {
          code: '6.2',
          title: 'Capacitación y Adopción',
          items: ['6.2.1 Manuales y Guías Rápidas', '6.2.2 Talleres Administradores', '6.2.3 Encuesta de Satisfacción']
        },
        {
          code: '6.3',
          title: 'Transición y Cierre',
          items: ['6.3.1 Paso a Operación (Go-Live)', '6.3.2 Lecciones Aprendidas', '6.3.3 Acta Formal de Cierre']
        }
      ]
    }
  ];

  const ACCENT_STYLES = {
    sky: 'border-sky-500/70 bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300',
    cyan: 'border-cyan-500/70 bg-cyan-50 dark:bg-cyan-950/40 text-cyan-800 dark:text-cyan-300',
    blue: 'border-blue-600/70 bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300',
    indigo: 'border-indigo-500/70 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300',
    emerald: 'border-emerald-500/70 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300',
    amber: 'border-amber-500/70 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
  };

  /* ------------------------------------------------------------------------
     2. DATA: PERT/CPM ACTIVITIES (A–K) + Mathematical CPM Solver
     ------------------------------------------------------------------------ */
  const PERT_TASKS_RAW = [
    { id: 'A', name: 'Inicio, Acta y Levantamiento de Requisitos', short: 'Inicio y\nRequisitos', phase: '1.0', duration: 2, preds: [] },
    { id: 'B', name: 'Diseño de Arquitectura AIoT, Cloud y BD', short: 'Arq. AIoT\ny Cloud', phase: '1.0 / 3.0', duration: 2, preds: ['A'] },
    { id: 'C', name: 'Adquisición y Calibración de Sensores IoT', short: 'Sensores y\nCalibración', phase: '2.0', duration: 3, preds: ['A'] },
    { id: 'D', name: 'Instalación Física y Red IoT en Sedes', short: 'Instalación\nRed IoT', phase: '2.0', duration: 3, preds: ['C'] },
    { id: 'E', name: 'Desarrollo Broker MQTT, Ingesta y BD TS', short: 'Ingesta Cloud\ny BD TS', phase: '3.0', duration: 3, preds: ['B'] },
    { id: 'F', name: 'Integración de Datos en Tiempo Real (IoT → Cloud)', short: 'Integración\nIoT → Cloud', phase: '3.0', duration: 2, preds: ['D', 'E'] },
    { id: 'G', name: 'Entrenamiento y Validación de Modelos de IA', short: 'Modelos IA\nPredictivos', phase: '4.0', duration: 3, preds: ['F'] },
    { id: 'H', name: 'Desarrollo de App Web/Móvil (UI, Alertas y Reportes)', short: 'App Web /\nMóvil', phase: '5.0', duration: 4, preds: ['B'] },
    { id: 'I', name: 'Integración de Alertas IA en App Web/Móvil', short: 'Integración\nIA + App', phase: '5.0', duration: 2, preds: ['G', 'H'] },
    { id: 'J', name: 'Pruebas Integrales (UAT), Piloto y Ajustes', short: 'Pruebas UAT\ny Piloto', phase: '6.0', duration: 2, preds: ['I'] },
    { id: 'K', name: 'Capacitación, Documentación y Cierre Formal', short: 'Capacitación\ny Cierre', phase: '6.0', duration: 1, preds: ['J'] }
  ];

  function computeCPM(rawTasks) {
    const map = new Map();
    rawTasks.forEach(t => map.set(t.id, { ...t, succs: [], es: 0, ef: 0, ls: 0, lf: 0, slack: 0, critical: false }));
    map.forEach(t => {
      t.preds.forEach(pid => {
        if (map.has(pid)) map.get(pid).succs.push(t.id);
      });
    });

    // Forward pass (topological order guaranteed by A..K ordering)
    map.forEach(t => {
      t.es = t.preds.length ? Math.max(...t.preds.map(p => map.get(p).ef)) : 0;
      t.ef = t.es + t.duration;
    });

    const projectDuration = Math.max(...Array.from(map.values()).map(t => t.ef));

    // Backward pass
    const reversed = Array.from(map.values()).reverse();
    reversed.forEach(t => {
      t.lf = t.succs.length ? Math.min(...t.succs.map(s => map.get(s).ls)) : projectDuration;
      t.ls = t.lf - t.duration;
      t.slack = t.ls - t.es;
      t.critical = t.slack === 0;
    });

    return { tasks: Array.from(map.values()), map, projectDuration };
  }

  /* ------------------------------------------------------------------------
     3. DATA: CUSTOMER JOURNEY MAP (5 Stages)
     ------------------------------------------------------------------------ */
  const CJM_EMOTIONS = [
    { label: 'Frustrado', score: -2, icon: '😫', color: '#dc2626' },
    { label: 'Expectante', score: 0, icon: '🤔', color: '#f59e0b' },
    { label: 'Confiado', score: 1, icon: '🙂', color: '#0284c7' },
    { label: 'Tranquilo', score: 1.5, icon: '😌', color: '#4f46e5' },
    { label: 'Empoderado', score: 2, icon: '😄', color: '#059669' }
  ];

  const CJM_ROWS = [
    {
      label: 'Acciones',
      icon: 'footprints',
      badgeClass: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
      cells: [
        'Revisa recibos eléctricos elevados, recibe reclamos por fallas de A/C y realiza rondas manuales en hojas de Excel.',
        'Evalúa la propuesta SmartCampus AIoT, coordina puntos de medición por sede y participa en el despliegue piloto y capacitación.',
        'Accede al dashboard web/móvil al iniciar su jornada para supervisar kWh, temperatura, iluminación y estado HVAC de todas las sedes.',
        'Recibe alerta predictiva de anomalía térmica/energética, revisa la causa sugerida por IA y asigna una orden preventiva al técnico.',
        'Analiza comparativas mensuales entre sedes, aplica ajustes de horarios de encendido y presenta informes ejecutivos a gerencia.'
      ]
    },
    {
      label: 'Puntos de contacto (Touchpoints)',
      icon: 'layers',
      badgeClass: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300',
      cells: [
        'Facturas de luz, llamadas de usuarios afectados, WhatsApp de técnicos y planillas dispersas en papel/Excel.',
        'Reunión de presentación, prototipo interactivo, cronograma de instalación IoT, taller de inducción y guía rápida.',
        'Dashboard Web centralizado, vista de mapas por sede, indicadores KPI en vivo y app móvil de consulta rápida.',
        'Notificación Push/Email con severidad, ficha predictiva del equipo, checklist técnico y registro de cierre de ticket.',
        'Módulo de reportes PDF/Excel, tablero de ahorro acumulado, recomendaciones automáticas de IA y comité mensual.'
      ]
    },
    {
      label: 'Pensamientos',
      icon: 'message-circle',
      badgeClass: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
      italic: true,
      cells: [
        '“Otra vez subió el consumo y no sé en qué piso o equipo se está desperdiciando energía.”',
        '“¿La instalación de sensores interrumpirá las clases o el trabajo en las oficinas?”',
        '“Por fin puedo ver el estado real de todos los edificios desde un solo lugar sin pedir reportes.”',
        '“La IA detectó el sobreconsumo del chiller 48 horas antes de que dejara de enfriar.”',
        '“Ahora respaldo cada decisión presupuestal con datos claros y ahorro energético medible.”'
      ]
    },
    {
      type: 'emotion',
      label: 'Curva Emocional',
      icon: 'heart-pulse',
      badgeClass: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
    },
    {
      label: 'Puntos de dolor (Pain Points)',
      icon: 'alert-octagon',
      badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
      cells: [
        'Ceguera operativa, gastos ocultos, información fragmentada y mantenimiento 100% reactivo ante emergencias.',
        'Curva de aprendizaje inicial, temor a interrupciones durante el montaje físico e incertidumbre sobre el ROI.',
        'Posible saturación de gráficos si no se priorizan alertas relevantes o si falla la conectividad en sótanos.',
        'Riesgo de falsos positivos en las primeras semanas mientras el modelo se ajusta al patrón real de uso.',
        'Resistencia organizacional a cambiar hábitos de uso energético y necesidad de justificar nuevas ampliaciones.'
      ]
    },
    {
      label: 'Oportunidades de mejora',
      icon: 'sparkles',
      badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
      cells: [
        'Presentar diagnóstico energético rápido (benchmark) y caso de retorno de inversión estimado por sede.',
        'Instalación modular fuera de horario punta, sandbox interactivo y microvideos de capacitación de 2 minutos.',
        'Vistas personalizables por rol, semáforo visual de salud de equipos y modo oscuro/offline móvil.',
        'Retroalimentación de un clic (“alerta útil / falsa”) para reentrenar el modelo IA continuamente.',
        'Resumen ejecutivo automático mensual con proyección de ahorro en soles (S/), kWh y huella CO₂.'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     4. DATA: VIDEO STORYBOARD (6 Scenes · 02:30 min)
     ------------------------------------------------------------------------ */
  const STORYBOARD = [
    {
      scene: 1,
      time: '00:00 – 00:25',
      title: 'Contexto y Problemática',
      audio: '“En centros empresariales y educativos, supervisar energía y climatización de forma manual genera sobrecostos, fallas inesperadas e información dispersa.”',
      visual: 'Transición de inspecciones en papel y hojas Excel hacia los 4 problemas críticos: consumo alto, mantenimiento reactivo, datos dispersos y decisiones tardías.',
      metrics: [
        { label: 'Supervisión', value: 'Manual', tone: 'rose' },
        { label: 'Mantenimiento', value: 'Reactivo', tone: 'amber' },
        { label: 'Visibilidad', value: 'Fragmentada', tone: 'slate' }
      ],
      highlight: 'Diagnóstico inicial del caso de estudio'
    },
    {
      scene: 2,
      time: '00:25 – 00:50',
      title: 'Presentación de SmartCampus AIoT',
      audio: '“Presentamos SmartCampus AIoT: una plataforma que integra sensores IoT, analítica en la nube, inteligencia artificial y una aplicación web/móvil centralizada.”',
      visual: 'Animación del logo SmartCampus AIoT y diagrama de los 4 pilares conectados: Edge IoT → Cloud → Motor IA → App de Alertas.',
      metrics: [
        { label: 'Pilar 1', value: 'Sensores IoT', tone: 'sky' },
        { label: 'Pilar 2', value: 'Cloud 24/7', tone: 'cyan' },
        { label: 'Pilar 3', value: 'IA Predictiva', tone: 'indigo' }
      ],
      highlight: 'Arquitectura End-to-End en tiempo real'
    },
    {
      scene: 3,
      time: '00:50 – 01:15',
      title: 'Captura de Telemetría IoT',
      audio: '“Nuestros nodos inteligentes miden consumo energético, temperatura, iluminación y operación de equipos HVAC cada 30 segundos, enviando datos cifrados vía MQTT.”',
      visual: 'Plano esquemático de aulas/oficinas con iconos de sensores iluminándose y flujo en vivo de lecturas hacia la nube.',
      metrics: [
        { label: 'Consumo Sede A', value: '142.8 kW', tone: 'cyan' },
        { label: 'Temp. Aulas', value: '22.4 °C', tone: 'emerald' },
        { label: 'Iluminación', value: '410 lux', tone: 'sky' }
      ],
      highlight: 'Transmisión segura MQTT + TLS'
    },
    {
      scene: 4,
      time: '01:15 – 01:40',
      title: 'Dashboard Centralizado en Vivo',
      audio: '“Desde una sola pantalla, el Administrador de Infraestructura visualiza KPIs por edificio, comparativas horarias y el estado operativo de cada equipo crítico.”',
      visual: 'Recorrido por el panel principal web con gráficos de curva de demanda, semáforos de equipos y filtros por sede.',
      metrics: [
        { label: 'Equipos Activos', value: '48 / 49', tone: 'emerald' },
        { label: 'Latencia Datos', value: '1.2 s', tone: 'sky' },
        { label: 'Sedes Conectadas', value: '4 Campus', tone: 'cyan' }
      ],
      highlight: 'Decisión basada en datos en tiempo real'
    },
    {
      scene: 5,
      time: '01:40 – 02:05',
      title: 'Alerta Predictiva de IA',
      audio: '“Cuando el modelo de IA detecta un patrón anómalo en el chiller del bloque B, dispara una alerta temprana antes de la falla y sugiere mantenimiento preventivo.”',
      visual: 'Pop-up de alerta crítica en móvil y web: “Anomalía HVAC Bloque B (+28% corriente) — Riesgo de falla en 48 h” + botón “Asignar Orden”.',
      metrics: [
        { label: 'Riesgo Falla', value: '87% (48h)', tone: 'rose' },
        { label: 'Desviación', value: '+28% Amp', tone: 'amber' },
        { label: 'Acción IA', value: 'Inspección HVAC', tone: 'indigo' }
      ],
      highlight: 'De mantenimiento reactivo a predictivo'
    },
    {
      scene: 6,
      time: '02:05 – 02:30',
      title: 'Reportes, Ahorro e Impacto',
      audio: '“SmartCampus AIoT consolida reportes ejecutivos automáticos, proyectando hasta un 20% de ahorro energético y menor tiempo de respuesta ante incidentes. UNTELS 2026-II.”',
      visual: 'Pantalla de resumen ejecutivo con indicador de ahorro estimado, huella de carbono evitada y cierre institucional UNTELS.',
      metrics: [
        { label: 'Ahorro Meta', value: '-20% kWh', tone: 'emerald' },
        { label: 'Paradas Imprev.', value: '-45%', tone: 'cyan' },
        { label: 'Implementación', value: '18 sem.', tone: 'sky' }
      ],
      highlight: 'Sostenibilidad y eficiencia operativa'
    }
  ];

  /* ------------------------------------------------------------------------
     5. DATA: VALIDATION SURVEY (10 Likert + 2 Open)
     ------------------------------------------------------------------------ */
  const SURVEY_DIMENSIONS = [
    {
      id: 'usabilidad',
      title: 'Usabilidad y UI',
      icon: 'layout-dashboard',
      color: 'sky',
      benchmark: 4.55,
      questions: [
        { id: 'q1', text: 'La interfaz del dashboard permite comprender rápidamente el estado energético e operativo de las instalaciones.' },
        { id: 'q2', text: 'La navegación entre módulos (monitoreo, alertas y reportes) resulta intuitiva y requiere mínima capacitación.' },
        { id: 'q3', text: 'La visualización de indicadores y gráficos en dispositivos web y móviles es clara y legible.' }
      ]
    },
    {
      id: 'alertas',
      title: 'Utilidad de las alertas IoT/IA',
      icon: 'bell-ring',
      color: 'cyan',
      benchmark: 4.68,
      questions: [
        { id: 'q4', text: 'Las alertas tempranas generadas por sensores IoT e IA ayudan a prevenir fallas antes de afectar el servicio.' },
        { id: 'q5', text: 'Las recomendaciones automáticas de mantenimiento y ahorro energético resultan prácticas para la operación diaria.' },
        { id: 'q6', text: 'La centralización de notificaciones reduce el tiempo de coordinación frente al proceso manual actual.' }
      ]
    },
    {
      id: 'precision',
      title: 'Precisión y confiabilidad',
      icon: 'shield-check',
      color: 'indigo',
      benchmark: 4.32,
      questions: [
        { id: 'q7', text: 'Considero confiables los indicadores de consumo y anomalías calculados a partir de datos en tiempo real.' },
        { id: 'q8', text: 'El sistema presenta un nivel adecuado de transparencia al explicar la causa probable de cada alerta predictiva.' }
      ]
    },
    {
      id: 'adopcion',
      title: 'Intención de adopción',
      icon: 'rocket',
      color: 'emerald',
      benchmark: 4.71,
      questions: [
        { id: 'q9', text: 'Implementaría SmartCampus AIoT en las sedes que administro para optimizar costos y continuidad operativa.' },
        { id: 'q10', text: 'Recomendaría esta solución tecnológica a otras instituciones educativas o centros empresariales.' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type = 'info') {
    const container = $('#toastContainer');
    if (!container) return;
    const colors = {
      info: 'bg-slate-900 text-white border-slate-700',
      success: 'bg-emerald-600 text-white border-emerald-500',
      warning: 'bg-amber-600 text-white border-amber-500',
      error: 'bg-rose-600 text-white border-rose-500'
    };
    const toast = document.createElement('div');
    toast.className = `toast-enter pointer-events-auto text-xs sm:text-sm font-semibold px-4 py-3 rounded-xl border shadow-xl max-w-sm ${colors[type] || colors.info}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     INIT: Theme, Mobile Menu, Print, Scrollspy, Reveal
     ------------------------------------------------------------------------ */
  function initShell() {
    // Theme persistence
    const savedTheme = localStorage.getItem('smartcampus-theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }

    $('#themeToggle')?.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('smartcampus-theme', isDark ? 'dark' : 'light');
      // Re-render SVG diagrams that reference theme-sensitive subtle fills
      renderPERTDiagram();
      renderCJM();
      if (window.lucide) window.lucide.createIcons();
    });

    // Print button
    $('#printBtn')?.addEventListener('click', () => window.print());

    // Mobile menu toggle
    const mobileMenu = $('#mobileMenu');
    $('#mobileMenuBtn')?.addEventListener('click', () => mobileMenu?.classList.toggle('hidden'));
    $$('.mobile-nav-link').forEach(a => a.addEventListener('click', () => mobileMenu?.classList.add('hidden')));

    // Scrollspy for sticky header
    const navLinks = $$('.nav-link');
    const sections = ['resumen', 'edt', 'pert', 'cjm', 'video', 'validacion'].map(id => document.getElementById(id)).filter(Boolean);

    const spyObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            const target = link.getAttribute('href')?.replace('#', '');
            link.classList.toggle('active', target === entry.target.id);
          });
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px', threshold: 0.01 });

    sections.forEach(sec => spyObserver.observe(sec));

    // Smooth fade-in on scroll
    const fadeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    $$('.fade-section').forEach(sec => fadeObserver.observe(sec));

    // Student info local persistence
    const nameInput = $('#studentNameInput');
    const codeInput = $('#studentCodeInput');
    const savedBadge = $('#studentSavedBadge');
    if (nameInput && codeInput) {
      nameInput.value = localStorage.getItem('untels-student-name') || '';
      codeInput.value = localStorage.getItem('untels-student-code') || '';
      const saveStudent = () => {
        localStorage.setItem('untels-student-name', nameInput.value.trim());
        localStorage.setItem('untels-student-code', codeInput.value.trim());
        if (savedBadge) {
          savedBadge.classList.remove('hidden');
          clearTimeout(saveStudent._t);
          saveStudent._t = setTimeout(() => savedBadge.classList.add('hidden'), 1500);
        }
      };
      nameInput.addEventListener('input', saveStudent);
      codeInput.addEventListener('input', saveStudent);
    }
  }

  /* ------------------------------------------------------------------------
     INIT: ENTREGABLE 1 — WBS / EDT
     ------------------------------------------------------------------------ */
  function initWBS() {
    const tree = $('#wbsTreeContainer');
    const dictBody = $('#wbsDictionaryBody');
    if (!tree || !dictBody) return;

    tree.innerHTML = WBS_DATA.map((phase, idx) => {
      const style = ACCENT_STYLES[phase.accent] || ACCENT_STYLES.sky;
      return `
        <div class="wbs-level-1-line flex flex-col gap-2.5" data-phase-code="${phase.code}">
          <button type="button" data-select-wbs="${phase.code}" class="wbs-card w-full text-left rounded-xl border-2 ${style} p-3 shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500 ${idx === 0 ? 'ring-2 ring-sky-500/40' : ''}">
            <div class="flex items-center justify-between gap-1 mb-1">
              <span class="font-mono-tech text-[11px] font-extrabold">${phase.code}</span>
              <span class="text-[10px] font-semibold uppercase tracking-wide opacity-75">Nivel 1</span>
            </div>
            <h4 class="font-bold text-xs sm:text-[13px] leading-snug text-slate-900 dark:text-white">${phase.title}</h4>
          </button>

          <div class="wbs-sublist space-y-2">
            ${phase.children.map(sub => `
              <div class="wbs-subitem bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 shadow-sm">
                <button type="button" data-toggle-sub="${sub.code}" class="w-full text-left flex items-start justify-between gap-1.5 group">
                  <div>
                    <span class="font-mono-tech text-[10px] font-bold text-sky-600 dark:text-cyan-400 block">${sub.code}</span>
                    <span class="text-[11px] font-bold text-slate-800 dark:text-slate-100 leading-tight block">${sub.title}</span>
                  </div>
                  <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 shrink-0 mt-0.5 transition-transform duration-200 rotate-180"></i>
                </button>
                <ul data-sub-items="${sub.code}" class="mt-2 pt-1.5 border-t border-slate-100 dark:border-slate-700/70 space-y-1">
                  ${sub.items.map(item => `
                    <li class="text-[10px] leading-snug text-slate-600 dark:text-slate-300 flex items-start gap-1">
                      <span class="text-sky-500 mt-0.5">•</span>
                      <span>${item}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    // Dictionary Table
    dictBody.innerHTML = WBS_DATA.map(phase => `
      <tr class="hover:bg-sky-50/50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer" data-select-wbs="${phase.code}">
        <td class="px-4 py-3 font-mono-tech font-bold text-sky-700 dark:text-cyan-400 whitespace-nowrap">${phase.code}</td>
        <td class="px-4 py-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">${phase.title}</td>
        <td class="px-4 py-3 min-w-[220px]">${phase.deliverables}</td>
        <td class="px-4 py-3 min-w-[220px]">${phase.acceptance}</td>
        <td class="px-4 py-3 whitespace-nowrap">
          <span class="inline-flex text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${phase.role}</span>
        </td>
      </tr>
    `).join('');

    const selectPhase = (code) => {
      const phase = WBS_DATA.find(p => p.code === code);
      if (!phase) return;
      $('#wbsDetailCode').textContent = phase.code;
      $('#wbsDetailTitle').textContent = phase.title;
      $('#wbsDetailRole').textContent = `Resp.: ${phase.role}`;
      $('#wbsDetailDesc').innerHTML = `<strong>Entregables:</strong> ${phase.deliverables} <span class="mx-1.5 opacity-40">|</span> <strong>Aceptación:</strong> ${phase.acceptance}`;
      $$('.wbs-card').forEach(btn => {
        btn.classList.toggle('ring-2', btn.dataset.selectWbs === code);
        btn.classList.toggle('ring-sky-500/40', btn.dataset.selectWbs === code);
      });
    };

    $$('[data-select-wbs]').forEach(el => {
      el.addEventListener('click', () => selectPhase(el.dataset.selectWbs));
    });

    // Toggle individual level-2 items
    $$('[data-toggle-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const list = $(`[data-sub-items="${btn.dataset.toggleSub}"]`);
        const icon = btn.querySelector('svg');
        if (list) {
          const isHidden = list.classList.toggle('hidden');
          if (icon) icon.classList.toggle('rotate-180', !isHidden);
        }
      });
    });

    // Expand / Collapse all level 3
    $('#wbsExpandAll')?.addEventListener('click', () => {
      $$('[data-sub-items]').forEach(el => el.classList.remove('hidden'));
      $$('[data-toggle-sub] svg').forEach(ic => ic.classList.add('rotate-180'));
    });
    $('#wbsCollapseAll')?.addEventListener('click', () => {
      $$('[data-sub-items]').forEach(el => el.classList.add('hidden'));
      $$('[data-toggle-sub] svg').forEach(ic => ic.classList.remove('rotate-180'));
    });

    selectPhase('1.0');
  }

  /* ------------------------------------------------------------------------
     INIT: ENTREGABLE 2 — PERT/CPM NETWORK & TABLE
     ------------------------------------------------------------------------ */
  const cpmResult = computeCPM(PERT_TASKS_RAW);
  let pertFilterCriticalOnly = false;
  let pertSelectedId = 'A';

  function renderPERTDiagram() {
    const wrapper = $('#pertSvgWrapper');
    if (!wrapper) return;

    const isDark = document.documentElement.classList.contains('dark');
    const W = 126;
    const H = 76;

    // Clean, crossing-free coordinates
    const pos = {
      A: { x: 86, y: 120 },
      C: { x: 254, y: 34 },
      B: { x: 254, y: 214 },
      D: { x: 422, y: 34 },
      E: { x: 422, y: 158 },
      H: { x: 422, y: 274 },
      F: { x: 590, y: 34 },
      G: { x: 758, y: 34 },
      I: { x: 926, y: 120 },
      J: { x: 1094, y: 120 },
      K: { x: 1262, y: 120 }
    };

    const critColor = '#dc2626';
    const normColor = isDark ? '#38bdf8' : '#0284c7';
    const textMain = isDark ? '#f1f5f9' : '#0f172a';
    const textMuted = isDark ? '#94a3b8' : '#475569';
    const cardBg = isDark ? '#0f172a' : '#ffffff';
    const headerBgCrit = isDark ? '#450a0a' : '#fef2f2';
    const headerBgNorm = isDark ? '#0c4a6e' : '#f0f9ff';
    const borderNorm = isDark ? '#334155' : '#cbd5e1';

    // Build edges
    const edges = [];
    cpmResult.tasks.forEach(t => {
      t.preds.forEach(pid => {
        const from = cpmResult.map.get(pid);
        const isEdgeCritical = from.critical && t.critical && from.ef === t.es;
        const p1 = pos[pid];
        const p2 = pos[t.id];
        let x1 = p1.x + W;
        let y1 = p1.y + H / 2;
        let x2 = p2.x;
        let y2 = p2.y + H / 2;
        let d = '';

        if (pid === 'H' && t.id === 'I') {
          // Sweeping clean bottom arc avoiding F and G
          d = `M ${x1} ${y1} L 830 ${y1} C 878 ${y1}, 884 ${y2 + 28}, ${x2} ${y2 + 16}`;
        } else if (Math.abs(y1 - y2) < 4) {
          d = `M ${x1} ${y1} L ${x2} ${y2}`;
        } else {
          // Offset entry slightly when merging
          if (pid === 'G' && t.id === 'I') y2 -= 12;
          if (pid === 'E' && t.id === 'F') y2 += 14;
          if (pid === 'D' && t.id === 'F') y2 -= 6;
          if (pid === 'A' && t.id === 'C') y1 -= 10;
          if (pid === 'A' && t.id === 'B') y1 += 10;
          const midX = (x1 + x2) / 2;
          d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
        }

        const dimmed = pertFilterCriticalOnly && !isEdgeCritical;
        edges.push(`
          <path d="${d}" fill="none"
            stroke="${isEdgeCritical ? 'url(#critGrad)' : normColor}"
            stroke-width="${isEdgeCritical ? 3 : 2}"
            stroke-dasharray="${isEdgeCritical ? 'none' : '5,3'}"
            marker-end="url(#${isEdgeCritical ? 'arrowCrit' : 'arrowNorm'})"
            class="${dimmed ? 'pert-dimmed' : ''}" />
        `);
      });
    });

    // Start & End Connectors
    const startX = 34, startY = 120 + H / 2;
    const endX = 1434, endY = 120 + H / 2;

    const nodes = cpmResult.tasks.map(t => {
      const { x, y } = pos[t.id];
      const isCrit = t.critical;
      const isSelected = t.id === pertSelectedId;
      const dimmed = pertFilterCriticalOnly && !isCrit;
      const lines = t.short.split('\n');
      const strokeColor = isSelected ? (isCrit ? '#ea580c' : '#06b6d4') : (isCrit ? critColor : borderNorm);
      const strokeWidth = isSelected ? 3 : (isCrit ? 2.2 : 1.4);
      const headerBg = isCrit ? headerBgCrit : headerBgNorm;

      return `
        <g class="pert-node ${isCrit ? 'is-critical' : ''} ${dimmed ? 'pert-dimmed' : ''}" data-pert-id="${t.id}" transform="translate(${x}, ${y})">
          <rect class="node-frame" width="${W}" height="${H}" rx="10" fill="${cardBg}" stroke="${strokeColor}" stroke-width="${strokeWidth}" />
          <!-- Top Band (ES | ID | EF) -->
          <path d="M 10 0 H ${W - 10} Q ${W} 0 ${W} 10 V 21 H 0 V 10 Q 0 0 10 0 Z" fill="${headerBg}" />
          <line x1="0" y1="21" x2="${W}" y2="21" stroke="${isCrit ? '#fca5a5' : borderNorm}" stroke-opacity="0.7" />
          <line x1="36" y1="0" x2="36" y2="21" stroke="${isCrit ? '#fca5a5' : borderNorm}" stroke-opacity="0.6" />
          <line x1="${W - 36}" y1="0" x2="${W - 36}" y2="21" stroke="${isCrit ? '#fca5a5' : borderNorm}" stroke-opacity="0.6" />
          <text x="18" y="14" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono, monospace" fill="${textMuted}">${t.es}</text>
          <text x="${W / 2}" y="14.5" text-anchor="middle" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="${isCrit ? critColor : normColor}">${t.id}</text>
          <text x="${W - 18}" y="14" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono, monospace" fill="${textMuted}">${t.ef}</text>

          <!-- Middle Label -->
          <text x="${W / 2}" y="34" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif" fill="${textMain}">${lines[0] || ''}</text>
          <text x="${W / 2}" y="46" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif" fill="${textMain}">${lines[1] || ''}</text>

          <!-- Bottom Band (LS | H/D | LF) -->
          <line x1="0" y1="54" x2="${W}" y2="54" stroke="${isCrit ? '#fca5a5' : borderNorm}" stroke-opacity="0.7" />
          <line x1="34" y1="54" x2="34" y2="${H}" stroke="${isCrit ? '#fca5a5' : borderNorm}" stroke-opacity="0.6" />
          <line x1="${W - 34}" y1="54" x2="${W - 34}" y2="${H}" stroke="${isCrit ? '#fca5a5' : borderNorm}" stroke-opacity="0.6" />
          <text x="17" y="68" text-anchor="middle" font-size="10" font-family="JetBrains Mono, monospace" fill="${textMuted}">${t.ls}</text>
          <text x="${W / 2}" y="68" text-anchor="middle" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="${isCrit ? critColor : textMain}">D:${t.duration} H:${t.slack}</text>
          <text x="${W - 17}" y="68" text-anchor="middle" font-size="10" font-family="JetBrains Mono, monospace" fill="${textMuted}">${t.lf}</text>
        </g>
      `;
    }).join('');

    wrapper.innerHTML = `
      <svg viewBox="0 0 1472 375" class="w-full h-auto select-none" role="img" aria-label="Diagrama de red PERT/CPM de actividades A a K con ruta crítica resaltada">
        <defs>
          <linearGradient id="critGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#dc2626" />
            <stop offset="100%" stop-color="#ea580c" />
          </linearGradient>
          <marker id="arrowCrit" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c" />
          </marker>
          <marker id="arrowNorm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${normColor}" />
          </marker>
        </defs>

        <!-- Start Milestone -->
        <line x1="${startX + 22}" y1="${startY}" x2="${pos.A.x}" y2="${startY}" stroke="url(#critGrad)" stroke-width="3" marker-end="url(#arrowCrit)" />
        <g transform="translate(${startX}, ${startY})">
          <circle r="22" fill="#003366" stroke="#06b6d4" stroke-width="2.5" />
          <text y="3" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif">INICIO</text>
        </g>

        <!-- End Milestone -->
        <line x1="${pos.K.x + W}" y1="${endY}" x2="${endX - 24}" y2="${endY}" stroke="url(#critGrad)" stroke-width="3" marker-end="url(#arrowCrit)" />
        <g transform="translate(${endX}, ${endY})">
          <circle r="22" fill="#dc2626" stroke="#fed7aa" stroke-width="2.5" />
          <text y="-2" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif">FIN</text>
          <text y="9" text-anchor="middle" font-size="8" font-weight="700" fill="#fef08a" font-family="JetBrains Mono, monospace">18s</text>
        </g>

        <!-- Edges -->
        ${edges.join('')}

        <!-- Nodes -->
        ${nodes}

        <!-- Bottom Axis Caption -->
        <text x="670" y="348" text-anchor="middle" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" fill="${textMuted}">
          Arco inferior: dependencia FS (Fin–Inicio) de H (App Web/Móvil, H=5 sem) hacia I (Integración IA + App) · Duración Total = 18 semanas
        </text>
      </svg>
    `;

    $$('[data-pert-id]', wrapper).forEach(node => {
      node.addEventListener('click', () => {
        pertSelectedId = node.dataset.pertId;
        updatePERTInspector(pertSelectedId);
        renderPERTDiagram();
      });
    });
  }

  function updatePERTInspector(id) {
    const t = cpmResult.map.get(id);
    if (!t) return;
    const idEl = $('#pertInspId');
    idEl.textContent = t.id;
    idEl.className = `w-9 h-9 rounded-lg text-white font-mono-tech font-bold flex items-center justify-center shrink-0 ${t.critical ? 'bg-rose-600' : 'bg-sky-600'}`;
    $('#pertInspName').textContent = t.name;
    const badge = $('#pertInspBadge');
    badge.textContent = t.critical ? 'Ruta Crítica' : `Holgura: ${t.slack} sem`;
    badge.className = t.critical
      ? 'text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
      : 'text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300';
    $('#pertInspMeta').textContent = `Fase ${t.phase} · Duración: ${t.duration} sem · ES: ${t.es} · EF: ${t.ef} · LS: ${t.ls} · LF: ${t.lf} · Holgura: ${t.slack} sem`;
    $('#pertInspPred').innerHTML = `Predecesoras: <strong>${t.preds.length ? t.preds.join(', ') : 'Ninguna (Inicio)'}</strong>`;
  }

  function initPERT() {
    const tbody = $('#pertTableBody');
    if (tbody) {
      tbody.innerHTML = cpmResult.tasks.map(t => `
        <tr class="cursor-pointer transition-colors ${t.critical ? 'bg-rose-50/40 dark:bg-rose-950/15 hover:bg-rose-50 dark:hover:bg-rose-950/30' : 'hover:bg-sky-50/50 dark:hover:bg-slate-800/60'}" data-pert-row="${t.id}">
          <td class="px-4 py-2.5 font-mono-tech font-extrabold ${t.critical ? 'text-rose-600 dark:text-rose-400' : 'text-sky-600 dark:text-cyan-400'}">${t.id}</td>
          <td class="px-4 py-2.5 font-semibold text-slate-900 dark:text-white min-w-[230px]">${t.name}</td>
          <td class="px-4 py-2.5 font-mono-tech text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">${t.phase}</td>
          <td class="px-4 py-2.5 text-center font-mono-tech text-xs">${t.preds.length ? t.preds.join(', ') : '—'}</td>
          <td class="px-4 py-2.5 text-center font-mono-tech font-bold">${t.duration}</td>
          <td class="px-4 py-2.5 text-center font-mono-tech">${t.es}</td>
          <td class="px-4 py-2.5 text-center font-mono-tech">${t.ef}</td>
          <td class="px-4 py-2.5 text-center font-mono-tech">${t.ls}</td>
          <td class="px-4 py-2.5 text-center font-mono-tech">${t.lf}</td>
          <td class="px-4 py-2.5 text-center font-mono-tech font-bold ${t.critical ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}">${t.slack}</td>
          <td class="px-4 py-2.5 text-center">
            ${t.critical
              ? '<span class="inline-flex text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">Sí · Crítica</span>'
              : '<span class="inline-flex text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">No</span>'}
          </td>
        </tr>
      `).join('');

      $$('[data-pert-row]', tbody).forEach(row => {
        row.addEventListener('click', () => {
          pertSelectedId = row.dataset.pertRow;
          updatePERTInspector(pertSelectedId);
          renderPERTDiagram();
        });
      });
    }

    const showAllBtn = $('#pertShowAllBtn');
    const critOnlyBtn = $('#pertCriticalOnlyBtn');

    showAllBtn?.addEventListener('click', () => {
      pertFilterCriticalOnly = false;
      showAllBtn.className = 'text-xs font-semibold px-3 py-2 rounded-lg bg-sky-600 text-white shadow-sm transition-colors';
      critOnlyBtn.className = 'text-xs font-semibold px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-700/70 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors';
      renderPERTDiagram();
    });

    critOnlyBtn?.addEventListener('click', () => {
      pertFilterCriticalOnly = true;
      critOnlyBtn.className = 'text-xs font-semibold px-3 py-2 rounded-lg bg-rose-600 text-white shadow-sm transition-colors';
      showAllBtn.className = 'text-xs font-semibold px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors';
      renderPERTDiagram();
    });

    updatePERTInspector('A');
    renderPERTDiagram();
  }

  /* ------------------------------------------------------------------------
     INIT: ENTREGABLE 3 — CUSTOMER JOURNEY MAP + EMOTION SVG CURVE
     ------------------------------------------------------------------------ */
  function buildEmotionSVG() {
    const isDark = document.documentElement.classList.contains('dark');
    const width = 870; // aligns across 5 equal columns (174px each)
    const height = 140;
    const colW = width / 5;
    const yForScore = (score) => 70 - score * 24; // -2 -> 118, 0 -> 70, +2 -> 22

    const pts = CJM_EMOTIONS.map((e, i) => ({
      ...e,
      x: colW * i + colW / 2,
      y: yForScore(e.score)
    }));

    // Smooth cubic bezier path through points
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }

    const areaD = `${d} L ${pts[pts.length - 1].x} ${height} L ${pts[0].x} ${height} Z`;
    const gridColor = isDark ? '#334155' : '#e2e8f0';
    const labelColor = isDark ? '#e2e8f0' : '#1e293b';

    return `
      <svg viewBox="0 0 ${width} ${height}" class="w-full h-[140px]" preserveAspectRatio="none" aria-label="Curva emocional del Administrador de Infraestructura">
        <defs>
          <linearGradient id="emoLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#dc2626" />
            <stop offset="28%" stop-color="#f59e0b" />
            <stop offset="55%" stop-color="#0284c7" />
            <stop offset="78%" stop-color="#4f46e5" />
            <stop offset="100%" stop-color="#059669" />
          </linearGradient>
          <linearGradient id="emoArea" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#dc2626" stop-opacity="0.14" />
            <stop offset="50%" stop-color="#0284c7" stop-opacity="0.14" />
            <stop offset="100%" stop-color="#059669" stop-opacity="0.16" />
          </linearGradient>
        </defs>

        <!-- Horizontal reference lines -->
        <line x1="0" y1="22" x2="${width}" y2="22" stroke="${gridColor}" stroke-dasharray="4,4" />
        <line x1="0" y1="70" x2="${width}" y2="70" stroke="${gridColor}" stroke-width="1.4" />
        <line x1="0" y1="118" x2="${width}" y2="118" stroke="${gridColor}" stroke-dasharray="4,4" />

        <!-- Vertical column separators -->
        ${[1, 2, 3, 4].map(i => `<line x1="${colW * i}" y1="0" x2="${colW * i}" y2="${height}" stroke="${gridColor}" stroke-opacity="0.6" />`).join('')}

        <!-- Area + Curve -->
        <path d="${areaD}" fill="url(#emoArea)" />
        <path d="${d}" fill="none" stroke="url(#emoLine)" stroke-width="3.5" stroke-linecap="round" />

        <!-- Points -->
        ${pts.map(p => `
          <g>
            <circle cx="${p.x}" cy="${p.y}" r="14" fill="${isDark ? '#0f172a' : '#ffffff'}" stroke="${p.color}" stroke-width="2.5" />
            <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="14">${p.icon}</text>
            <text x="${p.x}" y="${p.score >= 1.4 ? p.y + 29 : p.y - 20}" text-anchor="middle" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif" fill="${labelColor}">${p.label} (${p.score > 0 ? '+' + p.score : p.score})</text>
          </g>
        `).join('')}
      </svg>
    `;
  }

  function renderCJM() {
    const body = $('#cjmMatrixBody');
    if (!body) return;

    body.innerHTML = CJM_ROWS.map(row => {
      if (row.type === 'emotion') {
        return `
          <div class="grid grid-cols-[170px_1fr] border-b border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/30">
            <div class="p-4 flex flex-col justify-center gap-1.5">
              <div class="w-7 h-7 rounded-lg ${row.badgeClass} flex items-center justify-center">
                <i data-lucide="${row.icon}" class="w-4 h-4"></i>
              </div>
              <span class="text-xs font-bold text-slate-900 dark:text-white">${row.label}</span>
              <span class="text-[10px] text-slate-500 dark:text-slate-400">Escala: -2 a +2</span>
            </div>
            <div class="border-l border-slate-200 dark:border-slate-700 flex items-center overflow-hidden">
              ${buildEmotionSVG()}
            </div>
          </div>
        `;
      }

      return `
        <div class="grid grid-cols-[170px_repeat(5,1fr)] border-b border-slate-100 dark:border-slate-800 last:border-b-0">
          <div class="p-4 flex flex-col justify-start gap-1.5 bg-slate-50/40 dark:bg-slate-800/20">
            <div class="w-7 h-7 rounded-lg ${row.badgeClass} flex items-center justify-center">
              <i data-lucide="${row.icon}" class="w-4 h-4"></i>
            </div>
            <span class="text-xs font-bold text-slate-900 dark:text-white leading-snug">${row.label}</span>
          </div>
          ${row.cells.map(text => `
            <div class="cjm-col p-3.5 border-l border-slate-200/80 dark:border-slate-800 text-xs leading-relaxed text-slate-700 dark:text-slate-300 hover:bg-sky-50/40 dark:hover:bg-slate-800/40 ${row.italic ? 'italic text-slate-600 dark:text-slate-300 font-medium' : ''}">
              ${text}
            </div>
          `).join('')}
        </div>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     INIT: ENTREGABLE 4 — VIDEO PLAYER, EMBED LOADER & DEMO SIMULATOR
     ------------------------------------------------------------------------ */
  let simIndex = 0;
  let simTimer = null;

  function renderSimScene(idx) {
    const sc = STORYBOARD[idx];
    if (!sc) return;
    simIndex = idx;

    const toneMap = {
      rose: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
      amber: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
      slate: 'border-slate-400/40 bg-slate-500/15 text-slate-200',
      sky: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
      cyan: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
      indigo: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200',
      emerald: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
    };

    $('#simSceneTag').textContent = `ESCENA ${sc.scene}/6 · ${sc.time}`;
    $('#simSceneCounter').textContent = `Escena ${sc.scene} de ${STORYBOARD.length}`;
    $('#simProgressBar').style.width = `${((idx + 1) / STORYBOARD.length) * 100}%`;

    const content = $('#simStageContent');
    content.style.opacity = '0';
    setTimeout(() => {
      content.innerHTML = `
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 text-[11px] font-semibold px-3 py-1 rounded-full bg-cyan-400/15 text-cyan-200 border border-cyan-300/30">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> ${sc.highlight}
          </div>
          <h3 class="text-xl sm:text-3xl font-extrabold tracking-tight text-white">${sc.title}</h3>
          <p class="text-xs sm:text-base text-sky-100/90 leading-relaxed max-w-2xl italic">${sc.audio}</p>
          <div class="grid grid-cols-3 gap-2.5 sm:gap-4 pt-2 max-w-2xl">
            ${sc.metrics.map(m => `
              <div class="rounded-xl border ${toneMap[m.tone] || toneMap.sky} px-3 py-2.5 sm:px-4 sm:py-3 backdrop-blur-sm">
                <div class="text-[10px] uppercase tracking-wider opacity-80 font-semibold">${m.label}</div>
                <div class="text-sm sm:text-lg font-extrabold text-white mt-0.5 font-mono-tech">${m.value}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      content.style.opacity = '1';
      if (window.lucide) window.lucide.createIcons();
    }, 140);

    // Highlight active storyboard row
    $$('[data-sb-row]').forEach(row => {
      const active = Number(row.dataset.sbRow) === idx;
      row.classList.toggle('bg-sky-50', active);
      row.classList.toggle('dark:bg-sky-950/35', active);
    });
  }

  function setSimPlaying(playing) {
    const btn = $('#simPlayPauseBtn');
    if (playing) {
      if (simTimer) clearInterval(simTimer);
      simTimer = setInterval(() => {
        renderSimScene((simIndex + 1) % STORYBOARD.length);
      }, 4200);
      btn.innerHTML = '<i data-lucide="pause" class="w-3.5 h-3.5 fill-current"></i><span>Pausar</span>';
    } else {
      if (simTimer) {
        clearInterval(simTimer);
        simTimer = null;
      }
      btn.innerHTML = '<i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i><span>Reproducir</span>';
    }
    if (window.lucide) window.lucide.createIcons();
  }

  function toEmbedUrl(rawUrl) {
    try {
      const url = new URL(rawUrl.trim());
      if (url.hostname.includes('youtu.be')) {
        const vid = url.pathname.replace('/', '');
        return vid ? `https://www.youtube.com/embed/${vid}?rel=0` : '';
      }
      if (url.hostname.includes('youtube.com')) {
        if (url.pathname.includes('/embed/')) return rawUrl.trim();
        const vid = url.searchParams.get('v');
        return vid ? `https://www.youtube.com/embed/${vid}?rel=0` : '';
      }
      if (url.hostname.includes('drive.google.com')) {
        const match = url.pathname.match(/\/d\/([a-zA-Z0-9_-]+)/);
        if (match) return `https://drive.google.com/file/d/${match[1]}/preview`;
      }
      return rawUrl.trim();
    } catch {
      return '';
    }
  }

  function initVideo() {
    // Storyboard table
    const sbBody = $('#storyboardBody');
    if (sbBody) {
      sbBody.innerHTML = STORYBOARD.map((sc, idx) => `
        <tr class="cursor-pointer hover:bg-sky-50/50 dark:hover:bg-slate-800/60 transition-colors" data-sb-row="${idx}">
          <td class="px-4 py-3 font-mono-tech font-bold text-sky-700 dark:text-cyan-400 whitespace-nowrap">Escena ${sc.scene}<div class="text-[11px] font-sans font-semibold text-slate-600 dark:text-slate-300">${sc.title}</div></td>
          <td class="px-4 py-3 font-mono-tech text-xs whitespace-nowrap">${sc.time}</td>
          <td class="px-4 py-3 italic min-w-[260px]">${sc.audio}</td>
          <td class="px-4 py-3 min-w-[240px]">${sc.visual}</td>
        </tr>
      `).join('');

      $$('[data-sb-row]', sbBody).forEach(row => {
        row.addEventListener('click', () => {
          switchVideoTab('simulator');
          renderSimScene(Number(row.dataset.sbRow));
          $('#video')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    const switchVideoTab = (tabName) => {
      $$('.video-tab').forEach(btn => {
        const isActive = btn.dataset.videoTab === tabName;
        btn.className = isActive
          ? 'video-tab active-tab text-xs font-semibold px-3 py-1.5 rounded-lg bg-sky-600 text-white transition-colors'
          : 'video-tab text-xs font-semibold px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors';
      });
      $('#videoPanelSimulator').classList.toggle('hidden', tabName !== 'simulator');
      $('#videoPanelEmbed').classList.toggle('hidden', tabName !== 'embed');
      $('#videoPanelLocal').classList.toggle('hidden', tabName !== 'local');
      if (tabName !== 'simulator') setSimPlaying(false);
    };

    $$('.video-tab').forEach(btn => btn.addEventListener('click', () => switchVideoTab(btn.dataset.videoTab)));

    $('#simPrevBtn')?.addEventListener('click', () => {
      setSimPlaying(false);
      renderSimScene((simIndex - 1 + STORYBOARD.length) % STORYBOARD.length);
    });
    $('#simNextBtn')?.addEventListener('click', () => {
      setSimPlaying(false);
      renderSimScene((simIndex + 1) % STORYBOARD.length);
    });
    $('#simPlayPauseBtn')?.addEventListener('click', () => setSimPlaying(!simTimer));

    $('#launchDemoBtn')?.addEventListener('click', () => {
      switchVideoTab('simulator');
      renderSimScene(0);
      setSimPlaying(true);
      $('#videoPanelSimulator')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('Reproduciendo demo interactiva de SmartCampus AIoT', 'info');
    });

    // URL embed loader
    $('#loadVideoUrlBtn')?.addEventListener('click', () => {
      const raw = $('#videoUrlInput').value;
      const embed = toEmbedUrl(raw);
      if (!embed) {
        showToast('Ingresa un enlace válido de YouTube o Google Drive.', 'warning');
        return;
      }
      const iframe = $('#videoIframe');
      iframe.src = embed;
      iframe.classList.remove('hidden');
      $('#videoEmbedPlaceholder').classList.add('hidden');
      showToast('Video cargado correctamente en el reproductor.', 'success');
    });

    renderSimScene(0);
  }

  /* ------------------------------------------------------------------------
     INIT: ENTREGABLE 5 — LIKERT VALIDATION SURVEY
     ------------------------------------------------------------------------ */
  function initSurvey() {
    const container = $('#surveyQuestionsContainer');
    const form = $('#validationForm');
    if (!container || !form) return;

    let qNum = 1;
    container.innerHTML = SURVEY_DIMENSIONS.map(dim => `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-lg ${ACCENT_STYLES[dim.color] || ACCENT_STYLES.sky} border flex items-center justify-center">
              <i data-lucide="${dim.icon}" class="w-3.5 h-3.5"></i>
            </span>
            <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">${dim.title}</h3>
          </div>
          <span class="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">${dim.questions.length} ítems Likert</span>
        </div>

        <div class="space-y-3">
          ${dim.questions.map(q => {
            const currentNum = qNum++;
            return `
              <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <p class="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug lg:max-w-[58%]">
                  <span class="font-mono-tech font-bold text-sky-600 dark:text-cyan-400 mr-1.5">${currentNum}.</span>
                  ${q.text}
                </p>
                <div class="flex items-center gap-2 shrink-0" role="radiogroup" aria-label="Pregunta ${currentNum}">
                  ${[1, 2, 3, 4, 5].map(val => `
                    <label class="likert-option cursor-pointer">
                      <input type="radio" name="${q.id}" value="${val}" class="sr-only" />
                      <span class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-mono-tech text-xs sm:text-sm font-bold flex items-center justify-center hover:border-sky-400">
                        ${val}
                      </span>
                    </label>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    const allQuestionIds = SURVEY_DIMENSIONS.flatMap(d => d.questions.map(q => q.id));

    const updateProgress = () => {
      const answeredLikert = allQuestionIds.filter(id => form.querySelector(`input[name="${id}"]:checked`)).length;
      const open1 = $('#openQ1').value.trim().length > 0 ? 1 : 0;
      const open2 = $('#openQ2').value.trim().length > 0 ? 1 : 0;
      const pct = Math.round(((answeredLikert + open1 + open2) / 12) * 100);
      $('#surveyProgressText').textContent = `${answeredLikert} / 10 ítems Likert · ${open1 + open2} / 2 abiertas`;
      $('#surveyProgressBar').style.width = `${pct}%`;
    };

    form.addEventListener('change', updateProgress);
    $('#openQ1').addEventListener('input', updateProgress);
    $('#openQ2').addEventListener('input', updateProgress);

    const renderResults = (answers, isSample = false) => {
      const panel = $('#surveyResultsPanel');
      panel.classList.remove('hidden');

      let totalSum = 0;
      let totalCount = 0;

      const dimHTML = SURVEY_DIMENSIONS.map(dim => {
        const vals = dim.questions.map(q => answers[q.id]);
        const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
        totalSum += vals.reduce((a, b) => a + b, 0);
        totalCount += vals.length;
        const userPct = (avg / 5) * 100;
        const benchPct = (dim.benchmark / 5) * 100;

        return `
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <span class="font-bold text-slate-800 dark:text-slate-100">${dim.title}</span>
              <span class="font-mono-tech text-xs">
                <strong class="text-sky-600 dark:text-cyan-400">${avg.toFixed(2)}</strong>
                <span class="text-slate-400 mx-1">vs</span>
                <span class="text-slate-500 dark:text-slate-400">Ref. ${dim.benchmark.toFixed(2)}</span>
              </span>
            </div>
            <div class="space-y-1">
              <div class="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div class="h-full rounded-full bg-gradient-to-r from-[#003876] to-cyan-400 transition-all duration-700" style="width: ${userPct}%"></div>
              </div>
              <div class="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div class="h-full rounded-full bg-slate-400/70 dark:bg-slate-500 transition-all duration-700" style="width: ${benchPct}%"></div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      const overall = totalSum / totalCount;
      $('#resultsOverallScore').innerHTML = `${overall.toFixed(2)} <span class="text-sm font-medium text-slate-500">/ 5.0</span>`;

      const badge = $('#resultsVerdictBadge');
      if (overall >= 4.2) {
        badge.textContent = 'Alta aceptación · Prototipo Validado';
        badge.className = 'inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 mt-1';
      } else if (overall >= 3.4) {
        badge.textContent = 'Aceptación media · Ajustes menores';
        badge.className = 'inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 mt-1';
      } else {
        badge.textContent = 'Requiere iteración de mejoras';
        badge.className = 'inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300 mt-1';
      }

      $('#resultsMetaSubtitle').textContent = isSample
        ? 'Visualizando datos simulados de ejemplo (n = 24 evaluadores ficticios de referencia). Barra azul: resultado · Barra gris: benchmark.'
        : `Evaluación simulada de ${$('#respondentRole').value} (${$('#respondentSite').value}). Barra azul: tu respuesta · Barra gris: piloto de referencia (n = 24).`;

      $('#resultsDimensionsChart').innerHTML = dimHTML;

      const q1Text = $('#openQ1').value.trim() || 'Integración con reportes de facturación eléctrica y vista comparativa por edificio.';
      const q2Text = $('#openQ2').value.trim() || 'Inversión inicial en sensores IoT y capacitación operativa del personal de mantenimiento.';

      $('#resultsOpenSummary').innerHTML = `
        <div class="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5">
          <div class="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-1">11. Prioridad futura</div>
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtml(q1Text)}</p>
        </div>
        <div class="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5">
          <div class="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">12. Principal barrera</div>
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtml(q2Text)}</p>
        </div>
      `;

      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    const fillDemo = () => {
      const sample = { q1: 5, q2: 4, q3: 5, q4: 5, q5: 4, q6: 5, q7: 4, q8: 4, q9: 5, q10: 5 };
      Object.entries(sample).forEach(([name, val]) => {
        const input = form.querySelector(`input[name="${name}"][value="${val}"]`);
        if (input) input.checked = true;
      });
      $('#openQ1').value = 'Integración con alertas por WhatsApp y un módulo de huella de carbono mensual por facultad o piso.';
      $('#openQ2').value = 'Capacitación inicial de técnicos y cobertura de red Wi-Fi/LoRa en sótanos y cuartos de máquinas.';
      updateProgress();
      showToast('Ejemplo autocompletado. Presiona "Simular envío" para ver resultados.', 'info');
    };

    $('#surveyFillDemoBtn')?.addEventListener('click', fillDemo);

    $('#surveyResetBtn')?.addEventListener('click', () => {
      form.reset();
      $('#surveyResultsPanel').classList.add('hidden');
      updateProgress();
      showToast('Cuestionario reiniciado.', 'info');
    });

    $('#showSampleResultsBtn')?.addEventListener('click', () => {
      const sample = { q1: 5, q2: 4, q3: 5, q4: 5, q5: 4, q6: 5, q7: 4, q8: 4, q9: 5, q10: 5 };
      renderResults(sample, true);
      showToast('Mostrando resultados de ejemplo del piloto.', 'info');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const answers = {};
      let missing = 0;
      allQuestionIds.forEach(id => {
        const checked = form.querySelector(`input[name="${id}"]:checked`);
        if (checked) answers[id] = Number(checked.value);
        else missing++;
      });

      if (missing > 0) {
        showToast(`Faltan ${missing} preguntas Likert por responder. Puedes usar "Autocompletar ejemplo".`, 'warning');
        return;
      }

      renderResults(answers, false);
      showToast('¡Envío simulado completado! Revisa el resumen de validación abajo.', 'success');
    });

    updateProgress();
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initShell();
    initWBS();
    initPERT();
    renderCJM();
    initVideo();
    initSurvey();
    if (window.lucide) window.lucide.createIcons();
  });
})();
