import { CareerArea, careerAreas } from './testService';

// Mapeo de materias a áreas de carrera
export const subjectToCareerMapping: Record<string, string[]> = {
  'matematicas': ['engineering', 'business'],
  'lenguaje': ['education', 'arts', 'social'],
  'ciencias': ['health', 'engineering'],
  'sociales': ['social', 'education'],
  'ingles': ['arts', 'business', 'education'],
  'filosofia': ['social', 'education', 'arts']
};

// Mapeo de respuestas vocacionales a áreas de carrera
export const vocationalResponseMapping: Record<number, Record<number, string[]>> = {
  18: { // ¿Qué tipo de actividades disfrutas más en tu tiempo libre?
    69: ['arts'], // Crear contenido digital, videos o diseños
    70: ['education', 'social'], // Leer sobre temas que me apasionan
    71: ['engineering', 'health'], // Hacer experimentos o proyectos prácticos
    72: ['health', 'social'] // Ayudar a otros con sus problemas
  },
  19: { // ¿Cuál de estas situaciones te emociona más?
    73: ['engineering', 'health'], // Descubrir cómo funciona algo nuevo
    74: ['business', 'social'], // Liderar un proyecto en equipo
    75: ['arts'], // Expresar mis ideas de forma creativa
    76: ['engineering', 'business'] // Resolver un problema complejo
  },
  20: { // ¿En qué ambiente te sientes más cómodo trabajando?
    77: ['engineering', 'health'], // En un laboratorio o taller técnico
    78: ['business', 'social'], // En una oficina colaborativa con equipos
    79: ['health', 'engineering'], // Al aire libre o en contacto con la naturaleza
    80: ['arts'] // En un estudio creativo o espacio artístico
  },
  21: { // ¿Qué te gustaría lograr con tu carrera profesional?
    81: ['engineering'], // Innovar y crear tecnologías que cambien el mundo
    82: ['health', 'social'], // Ayudar a mejorar la vida de las personas
    83: ['social', 'arts'], // Generar impacto social y cultural positivo
    84: ['business'] // Construir empresas exitosas y generar empleo
  },
  22: { // ¿Cuál de estos temas te resulta más fascinante?
    85: ['health'], // Cómo funciona el cerebro humano
    86: ['engineering', 'business'], // El impacto de la tecnología en la sociedad
    87: ['engineering'], // Los misterios del universo y el espacio
    88: ['social', 'arts'] // Las culturas y tradiciones del mundo
  },
  23: { // ¿Cómo prefieres aprender cosas nuevas?
    89: ['engineering', 'health'], // Experimentando y practicando directamente
    90: ['education', 'social'], // Leyendo y investigando a fondo
    91: ['social', 'business'], // Discutiendo con otros y compartiendo ideas
    92: ['arts', 'education'] // Viendo ejemplos visuales y demostraciones
  },
  24: { // ¿Qué tipo de problemas te gusta resolver?
    93: ['engineering'], // Problemas técnicos y de ingeniería
    94: ['social', 'education'], // Conflictos entre personas o grupos
    95: ['arts'], // Desafíos creativos y de diseño
    96: ['health'] // Problemas de salud y bienestar
  },
  25: { // ¿Cuál de estas actividades te genera más satisfacción?
    97: ['education'], // Enseñar algo nuevo a alguien
    98: ['arts', 'engineering'], // Crear algo hermoso o funcional
    99: ['business', 'engineering'], // Analizar datos y encontrar patrones
    100: ['business', 'social'] // Organizar eventos o proyectos
  },
  26: { // ¿En qué tipo de proyecto te gustaría participar?
    101: ['engineering', 'social'], // Desarrollar una app que solucione un problema social
    102: ['health'], // Investigar una cura para una enfermedad
    103: ['social', 'arts'], // Crear una campaña para concientizar sobre el medio ambiente
    104: ['arts', 'engineering'] // Diseñar espacios que mejoren la calidad de vida
  },
  27: { // ¿Qué valoras más en una carrera profesional?
    105: ['business'], // La estabilidad económica y el prestigio
    106: ['health', 'social'], // La posibilidad de hacer una diferencia
    107: ['arts'], // La libertad creativa y la flexibilidad
    108: ['education', 'business'] // El crecimiento personal y profesional continuo
  }
};

// Interfaz para el resultado de puntuación
export interface CareerScore {
  area: CareerArea;
  score: number;
  percentage: number;
  strengths: string[];
}

// Interfaz para el análisis completo
export interface VocationalAnalysis {
  strengths: Array<{
    area: string;
    description: string;
    score: number;
  }>;
  recommendedCareers: Array<{
    name: string;
    description: string;
    matchPercentage: number;
    majors: string[];
    fieldOfWork?: string;
    averageSalary?: string;
  }>;
  personalizedAdvice: string;
  subjectScores: Record<string, number>;
  totalQuestions: number;
  correctAnswers: number;
  overallPercentage: number;
}



// Función auxiliar para calcular el puntaje máximo posible por área
const calculateMaxScoreForArea = (areaId: string, selectedSubjects: string[]): number => {
  let maxScore = 0;
  selectedSubjects.forEach(subject => {
    const relatedAreas = subjectToCareerMapping[subject] || [];
    if (relatedAreas.includes(areaId)) {
      maxScore += 3; // Asumiendo 3 preguntas por materia
    }
  });
  return maxScore;
};

// Función para determinar fortalezas por área
const getStrengthsForArea = (
  areaId: string, 
  subjectScores: Record<string, number>, 
  selectedSubjects: string[]
): string[] => {
  const strengths: string[] = [];
  
  selectedSubjects.forEach(subject => {
    const relatedAreas = subjectToCareerMapping[subject] || [];
    if (relatedAreas.includes(areaId) && subjectScores[subject] > 1) {
      switch (subject) {
        case 'matematicas':
          strengths.push('Pensamiento lógico y analítico');
          break;
        case 'lenguaje':
          strengths.push('Comunicación efectiva');
          break;
        case 'ciencias':
          strengths.push('Curiosidad científica');
          break;
        case 'sociales':
          strengths.push('Comprensión social');
          break;
        case 'ingles':
          strengths.push('Comunicación internacional');
          break;
        case 'filosofia':
          strengths.push('Pensamiento crítico');
          break;
      }
    }
  });
  
  return [...new Set(strengths)]; // Eliminar duplicados
};

// Función para determinar perfil de personalidad
const determinePersonalityProfile = (
  careerScores: CareerScore[], 
  subjectScores: Record<string, number>
): string => {
  const topArea = careerScores[0];
  
  if (topArea.percentage < 30) {
    return "Explorador versátil: Tienes intereses diversos y podrías beneficiarte explorando múltiples campos antes de especializarte.";
  }
  
  switch (topArea.area.id) {
    case 'engineering':
      return "Innovador técnico: Tienes una mente analítica y disfrutas resolviendo problemas complejos con soluciones creativas.";
    case 'health':
      return "Cuidador empático: Te motiva ayudar a otros y tienes interés en el bienestar humano y la ciencia médica.";
    case 'social':
      return "Agente de cambio: Te preocupas por los problemas sociales y tienes habilidades para trabajar con personas.";
    case 'business':
      return "Líder estratégico: Tienes habilidades para la gestión, el análisis y la toma de decisiones empresariales.";
    case 'education':
      return "Mentor natural: Disfrutas compartir conocimientos y tienes habilidades para guiar el aprendizaje de otros.";
    case 'arts':
      return "Comunicador creativo: Tienes talento para la expresión y la comunicación a través de diferentes medios.";
    default:
      return "Perfil único: Tienes una combinación especial de habilidades que te permitirá destacar en múltiples campos.";
  }
};

// Función para generar consejos personalizados
export const generateCareerAdvice = (analysis: VocationalAnalysis): string[] => {
  const advice: string[] = [];
  const topRecommendation = analysis.recommendedCareers[0];
  
  // Consejo principal basado en la recomendación top
  if (topRecommendation) {
    advice.push(`Basado en tus resultados, las carreras en ${topRecommendation.name} podrían ser ideales para ti. ${topRecommendation.description}`);
  }
  
  // Consejos específicos por fortalezas
  if (analysis.subjectScores['Matemáticas'] >= 2) {
    advice.push("Tu fortaleza en matemáticas te abre puertas en ingeniería, ciencias exactas y análisis de datos.");
  }
  
  if (analysis.subjectScores['Lenguaje'] >= 2) {
    advice.push("Tus habilidades comunicativas son valiosas en educación, periodismo y relaciones públicas.");
  }
  
  if (analysis.subjectScores['Ciencias Naturales'] >= 2) {
    advice.push("Tu curiosidad científica te prepara para carreras en medicina, investigación y biotecnología.");
  }
  
  // Consejo sobre desarrollo
  if (analysis.overallPercentage < 60) {
    advice.push("Considera reforzar tus conocimientos en las áreas de mayor interés antes de tomar una decisión final.");
  } else {
    advice.push("Tienes una base sólida. Te recomendamos explorar programas universitarios en tus áreas de mayor afinidad.");
  }
  
  return advice;
};

// Función para analizar respuestas vocacionales
const analyzeVocationalResponses = (questions: any[]): Record<string, number> => {
  const careerAreaScores: Record<string, number> = {
    'arts': 0,
    'education': 0,
    'social': 0,
    'engineering': 0,
    'health': 0,
    'business': 0
  };

  // Analizar respuestas de preguntas vocacionales (IDs 18-27)
  questions.forEach(question => {
    if (question.id >= 18 && question.id <= 27 && question.selectedAnswer !== undefined) {
      const questionMapping = vocationalResponseMapping[question.id];
      if (questionMapping && questionMapping[question.selectedAnswer]) {
        const relatedAreas = questionMapping[question.selectedAnswer];
        relatedAreas.forEach(area => {
          careerAreaScores[area] = (careerAreaScores[area] || 0) + 1;
        });
      }
    }
  });

  return careerAreaScores;
};

// Función principal para analizar el perfil vocacional
export const analyzeVocationalProfile = (
  questions: any[],
  selectedSubjects: string[]
): VocationalAnalysis => {
  // Calcular puntajes de materias académicas basados en respuestas correctas
  const subjectScores: Record<string, number> = {};
  
  // Mapear materias a los nuevos IDs de preguntas del test integral
  const subjectQuestionIds: Record<string, number[]> = {
    'matematicas': [1, 2, 101, 102, 103, 104, 105, 106], // 8 preguntas de matemáticas
    'lenguaje': [3, 4, 107, 108, 109, 110, 111, 112], // 8 preguntas de lenguaje
    'ciencias': [113, 114, 115, 116, 117, 118, 119, 120], // 8 preguntas de ciencias naturales
    'sociales': [121, 122, 123, 124, 125, 126], // 6 preguntas de ciencias sociales
    'ingles': [127, 128, 129, 130, 131, 132], // 6 preguntas de inglés
    'vocacional': [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27] // 23 preguntas vocacionales
  };

  selectedSubjects.forEach(subject => {
    const questionIds = subjectQuestionIds[subject] || [];
    const subjectQuestions = questions.filter(q => questionIds.includes(q.id));
    const correctAnswers = subjectQuestions.filter(q => q.isCorrect).length;
    subjectScores[subject] = correctAnswers;
  });

  // Analizar respuestas vocacionales
  const vocationalScores = analyzeVocationalResponses(questions);

  const totalQuestions = questions.length;
  const academicQuestions = questions.filter(q => !subjectQuestionIds['vocacional'].includes(q.id));
  const correctAnswers = Object.values(subjectScores).reduce((sum, score) => sum + score, 0);
  const overallPercentage = academicQuestions.length > 0 
    ? Math.round((correctAnswers / academicQuestions.length) * 100) 
    : 0;

  // Calcular fortalezas con los nombres correctos de las materias
  const subjectNames: Record<string, string> = {
    'matematicas': 'Matemáticas',
    'lenguaje': 'Lenguaje',
    'ciencias': 'Ciencias Naturales',
    'sociales': 'Ciencias Sociales',
    'ingles': 'Inglés',
    'vocacional': 'Orientación Vocacional'
  };

  const strengths = selectedSubjects.filter(subject => subject !== 'vocacional').map(subject => {
    const score = subjectScores[subject];
    const maxQuestions = subjectQuestionIds[subject]?.length || 1;
    const percentage = Math.round((score / maxQuestions) * 100);
    
    let description = '';
    switch (subject) {
      case 'matematicas':
        description = 'Excelente capacidad para el razonamiento lógico y resolución de problemas numéricos';
        break;
      case 'lenguaje':
        description = 'Habilidades destacadas en comunicación escrita y comprensión textual';
        break;
      case 'ciencias':
        description = 'Fuerte curiosidad científica y comprensión de fenómenos naturales';
        break;
      case 'sociales':
        description = 'Comprensión profunda de dinámicas sociales y procesos históricos';
        break;
      case 'ingles':
        description = 'Competencia en comunicación internacional y habilidades lingüísticas';
        break;
      default:
        description = 'Habilidades desarrolladas en esta área de conocimiento';
    }

    return {
      area: subjectNames[subject] || subject,
      description,
      score: percentage
    };
  }).filter(strength => strength.score >= 30).sort((a, b) => b.score - a.score);

  // Generar recomendaciones de carreras basadas en las fortalezas y preferencias vocacionales
  const recommendedCareers = generateCareerRecommendations(selectedSubjects, subjectScores, vocationalScores);

  // Generar consejo personalizado
  const personalizedAdvice = generatePersonalizedAdvice(strengths, recommendedCareers, overallPercentage);

  return {
    strengths,
    recommendedCareers,
    personalizedAdvice,
    subjectScores,
    totalQuestions,
    correctAnswers,
    overallPercentage
  };
};

// Función para generar recomendaciones de carreras
const generateCareerRecommendations = (
  selectedSubjects: string[],
  subjectScores: Record<string, number>,
  vocationalScores: Record<string, number>
) => {
  const recommendations: Array<{name: string, description: string, matchPercentage: number, majors: string[]}> = [];

  // Mapeo de materias a carreras específicas
  const careerMapping: Record<string, Array<{name: string, majors: string[], description: string}>> = {
    'Matemáticas': [
      {
        name: 'Ingeniería y Tecnología',
        majors: ['Ingeniería Civil', 'Ingeniería de Sistemas', 'Ingeniería Industrial', 'Ciencias de la Computación'],
        description: 'Carreras que requieren sólidas bases matemáticas para resolver problemas técnicos complejos'
      },
      {
        name: 'Ciencias Exactas',
        majors: ['Matemáticas', 'Física', 'Estadística', 'Actuaría'],
        description: 'Disciplinas que se centran en el análisis cuantitativo y la modelación matemática'
      }
    ],
    'Lenguaje': [
      {
        name: 'Comunicación y Humanidades',
        majors: ['Comunicación Social', 'Periodismo', 'Literatura', 'Lingüística'],
        description: 'Carreras enfocadas en la expresión, análisis y comunicación efectiva'
      },
      {
        name: 'Educación',
        majors: ['Licenciatura en Español', 'Pedagogía', 'Educación Infantil'],
        description: 'Formación para la enseñanza y desarrollo de habilidades comunicativas'
      }
    ],
    'Ciencias Naturales': [
      {
        name: 'Ciencias de la Salud',
        majors: ['Medicina', 'Enfermería', 'Biología', 'Química'],
        description: 'Carreras dedicadas al estudio de la vida y el bienestar humano'
      },
      {
        name: 'Investigación Científica',
        majors: ['Biología', 'Química', 'Biotecnología', 'Ciencias Ambientales'],
        description: 'Disciplinas enfocadas en la investigación y comprensión del mundo natural'
      }
    ],
    'Ciencias Sociales': [
      {
        name: 'Ciencias Sociales y Humanas',
        majors: ['Psicología', 'Sociología', 'Antropología', 'Trabajo Social'],
        description: 'Carreras centradas en el estudio del comportamiento humano y las sociedades'
      },
      {
        name: 'Derecho y Administración',
        majors: ['Derecho', 'Ciencias Políticas', 'Administración Pública'],
        description: 'Disciplinas relacionadas con la organización social y la justicia'
      }
    ],
    'Inglés': [
      {
        name: 'Idiomas y Comunicación Internacional',
        majors: ['Lenguas Modernas', 'Traducción', 'Relaciones Internacionales', 'Turismo'],
        description: 'Carreras que aprovechan las habilidades lingüísticas para la comunicación global'
      }
    ],
    'Filosofía': [
      {
        name: 'Humanidades y Pensamiento Crítico',
        majors: ['Filosofía', 'Historia', 'Teología', 'Ética'],
        description: 'Disciplinas que desarrollan el pensamiento crítico y la reflexión profunda'
      }
    ]
  };

  // Mapeo expandido de áreas vocacionales a carreras específicas
  const vocationalCareerMapping: Record<string, Array<{name: string, majors: string[], description: string, fieldOfWork: string, averageSalary: string}>> = {
    'arts': [
      {
        name: 'Diseño Gráfico y Comunicación Visual',
        majors: ['Diseño Gráfico', 'Comunicación Visual', 'Diseño Digital', 'Publicidad'],
        description: 'Creación de contenido visual para medios digitales e impresos',
        fieldOfWork: 'Agencias de publicidad, estudios de diseño, empresas de marketing digital',
        averageSalary: '$2,500,000 - $4,500,000 COP'
      },
      {
        name: 'Arquitectura y Diseño Espacial',
        majors: ['Arquitectura', 'Diseño de Interiores', 'Urbanismo', 'Paisajismo'],
        description: 'Diseño y planificación de espacios habitables y funcionales',
        fieldOfWork: 'Firmas de arquitectura, constructoras, entidades gubernamentales',
        averageSalary: '$3,000,000 - $6,000,000 COP'
      },
      {
        name: 'Artes Audiovisuales y Multimedia',
        majors: ['Comunicación Audiovisual', 'Cine y Televisión', 'Animación Digital', 'Producción Musical'],
        description: 'Creación de contenido para medios audiovisuales y entretenimiento',
        fieldOfWork: 'Productoras, canales de TV, plataformas digitales, estudios de grabación',
        averageSalary: '$2,800,000 - $5,500,000 COP'
      },
      {
        name: 'Bellas Artes y Expresión Artística',
        majors: ['Bellas Artes', 'Artes Plásticas', 'Escultura', 'Pintura'],
        description: 'Expresión artística a través de diferentes medios y técnicas tradicionales',
        fieldOfWork: 'Galerías, museos, talleres independientes, docencia',
        averageSalary: '$2,200,000 - $4,000,000 COP'
      }
    ],
    'education': [
      {
        name: 'Licenciatura en Educación Básica',
        majors: ['Licenciatura en Educación Básica', 'Pedagogía Infantil', 'Educación Preescolar'],
        description: 'Formación integral de niños y adolescentes en educación básica',
        fieldOfWork: 'Colegios públicos y privados, centros educativos, jardines infantiles',
        averageSalary: '$2,800,000 - $4,200,000 COP'
      },
      {
        name: 'Educación Especial y Inclusiva',
        majors: ['Educación Especial', 'Fonoaudiología', 'Terapia Ocupacional'],
        description: 'Atención especializada a personas con necesidades educativas especiales',
        fieldOfWork: 'Instituciones especializadas, colegios inclusivos, centros de rehabilitación',
        averageSalary: '$3,200,000 - $4,800,000 COP'
      },
      {
        name: 'Psicopedagogía y Orientación',
        majors: ['Psicopedagogía', 'Psicología Educativa', 'Orientación Escolar'],
        description: 'Apoyo psicológico y pedagógico en procesos de aprendizaje',
        fieldOfWork: 'Colegios, universidades, centros de apoyo académico',
        averageSalary: '$3,500,000 - $5,200,000 COP'
      },
      {
        name: 'Educación Superior y Investigación',
        majors: ['Licenciatura en Matemáticas', 'Licenciatura en Ciencias', 'Pedagogía Universitaria'],
        description: 'Docencia e investigación en educación superior',
        fieldOfWork: 'Universidades, centros de investigación, institutos técnicos',
        averageSalary: '$4,000,000 - $7,000,000 COP'
      }
    ],
    'social': [
      {
        name: 'Psicología Clínica y de la Salud',
        majors: ['Psicología', 'Psicología Clínica', 'Neuropsicología'],
        description: 'Diagnóstico y tratamiento de trastornos mentales y emocionales',
        fieldOfWork: 'Hospitales, clínicas, consultorios privados, centros de salud mental',
        averageSalary: '$3,500,000 - $6,500,000 COP'
      },
      {
        name: 'Trabajo Social y Desarrollo Comunitario',
        majors: ['Trabajo Social', 'Desarrollo Social', 'Gestión Social'],
        description: 'Intervención social para mejorar condiciones de vida comunitarias',
        fieldOfWork: 'ONG, entidades gubernamentales, fundaciones, organizaciones comunitarias',
        averageSalary: '$2,800,000 - $4,500,000 COP'
      },
      {
        name: 'Ciencias Políticas y Relaciones Internacionales',
        majors: ['Ciencias Políticas', 'Relaciones Internacionales', 'Gobierno y Políticas Públicas'],
        description: 'Análisis político, diplomacia y gestión de políticas públicas',
        fieldOfWork: 'Gobierno, embajadas, organizaciones internacionales, think tanks',
        averageSalary: '$4,000,000 - $7,500,000 COP'
      },
      {
        name: 'Antropología y Sociología',
        majors: ['Antropología', 'Sociología', 'Estudios Culturales'],
        description: 'Estudio de sociedades, culturas y comportamientos humanos',
        fieldOfWork: 'Universidades, museos, centros de investigación, consultorías sociales',
        averageSalary: '$3,200,000 - $5,800,000 COP'
      }
    ],
    'engineering': [
      {
        name: 'Ingeniería de Sistemas y Computación',
        majors: ['Ingeniería de Sistemas', 'Ingeniería de Software', 'Ciencias de la Computación'],
        description: 'Desarrollo de software, sistemas y soluciones tecnológicas',
        fieldOfWork: 'Empresas de tecnología, startups, bancos, consultorías IT',
        averageSalary: '$4,500,000 - $8,500,000 COP'
      },
      {
        name: 'Ingeniería Civil e Infraestructura',
        majors: ['Ingeniería Civil', 'Ingeniería de Transporte', 'Ingeniería Estructural'],
        description: 'Diseño y construcción de infraestructura y obras civiles',
        fieldOfWork: 'Constructoras, firmas de ingeniería, entidades públicas',
        averageSalary: '$4,000,000 - $7,200,000 COP'
      },
      {
        name: 'Ingeniería Industrial y Optimización',
        majors: ['Ingeniería Industrial', 'Ingeniería de Producción', 'Logística'],
        description: 'Optimización de procesos productivos y cadenas de suministro',
        fieldOfWork: 'Industrias manufactureras, empresas de logística, consultorías',
        averageSalary: '$4,200,000 - $7,800,000 COP'
      },
      {
        name: 'Ingeniería Mecánica y Automatización',
        majors: ['Ingeniería Mecánica', 'Ingeniería Mecatrónica', 'Automatización Industrial'],
        description: 'Diseño de máquinas, sistemas mecánicos y automatización',
        fieldOfWork: 'Industrias automotriz, manufacturera, petroquímica',
        averageSalary: '$4,300,000 - $7,500,000 COP'
      },
      {
        name: 'Ingeniería Ambiental y Sostenibilidad',
        majors: ['Ingeniería Ambiental', 'Ingeniería Sanitaria', 'Gestión Ambiental'],
        description: 'Protección del medio ambiente y desarrollo sostenible',
        fieldOfWork: 'Empresas ambientales, gobierno, consultorías ambientales',
        averageSalary: '$3,800,000 - $6,500,000 COP'
      }
    ],
    'health': [
      {
        name: 'Medicina General y Especializada',
        majors: ['Medicina', 'Medicina Interna', 'Cirugía', 'Pediatría'],
        description: 'Diagnóstico, tratamiento y prevención de enfermedades',
        fieldOfWork: 'Hospitales, clínicas, consultorios privados, centros de salud',
        averageSalary: '$6,000,000 - $15,000,000 COP'
      },
      {
        name: 'Enfermería y Cuidados de Salud',
        majors: ['Enfermería', 'Auxiliar de Enfermería', 'Enfermería Especializada'],
        description: 'Cuidado directo de pacientes y promoción de la salud',
        fieldOfWork: 'Hospitales, clínicas, centros de salud, atención domiciliaria',
        averageSalary: '$2,800,000 - $4,500,000 COP'
      },
      {
        name: 'Fisioterapia y Rehabilitación',
        majors: ['Fisioterapia', 'Terapia Física', 'Rehabilitación Deportiva'],
        description: 'Rehabilitación física y mejora de la movilidad',
        fieldOfWork: 'Clínicas de rehabilitación, centros deportivos, hospitales',
        averageSalary: '$3,200,000 - $5,500,000 COP'
      },
      {
        name: 'Nutrición y Dietética',
        majors: ['Nutrición y Dietética', 'Ciencias de la Alimentación'],
        description: 'Promoción de la salud a través de la alimentación',
        fieldOfWork: 'Hospitales, clínicas, consultorios, industria alimentaria',
        averageSalary: '$3,000,000 - $5,200,000 COP'
      },
      {
        name: 'Odontología y Salud Oral',
        majors: ['Odontología', 'Higiene Oral', 'Ortodoncia'],
        description: 'Cuidado y tratamiento de la salud bucal',
        fieldOfWork: 'Consultorios odontológicos, clínicas especializadas',
        averageSalary: '$4,500,000 - $8,500,000 COP'
      }
    ],
    'business': [
      {
        name: 'Administración de Empresas',
        majors: ['Administración de Empresas', 'Gestión Empresarial', 'MBA'],
        description: 'Gestión integral de organizaciones y recursos empresariales',
        fieldOfWork: 'Empresas privadas, multinacionales, consultorías, emprendimiento',
        averageSalary: '$3,500,000 - $8,000,000 COP'
      },
      {
        name: 'Economía y Finanzas',
        majors: ['Economía', 'Finanzas', 'Banca y Finanzas', 'Economía Internacional'],
        description: 'Análisis económico, gestión financiera e inversiones',
        fieldOfWork: 'Bancos, fondos de inversión, gobierno, consultorías económicas',
        averageSalary: '$4,000,000 - $9,500,000 COP'
      },
      {
        name: 'Marketing y Publicidad',
        majors: ['Marketing', 'Publicidad', 'Marketing Digital', 'Comunicación Corporativa'],
        description: 'Estrategias de mercadeo y comunicación comercial',
        fieldOfWork: 'Agencias de publicidad, empresas, consultorías de marketing',
        averageSalary: '$3,200,000 - $6,800,000 COP'
      },
      {
        name: 'Contaduría y Auditoría',
        majors: ['Contaduría Pública', 'Auditoría', 'Tributaria'],
        description: 'Gestión contable, fiscal y auditoría de organizaciones',
        fieldOfWork: 'Firmas contables, empresas, auditorías, asesorías tributarias',
        averageSalary: '$3,800,000 - $7,200,000 COP'
      },
      {
        name: 'Comercio Internacional y Negocios Globales',
        majors: ['Comercio Internacional', 'Negocios Internacionales', 'Logística Internacional'],
        description: 'Gestión de operaciones comerciales a nivel internacional',
        fieldOfWork: 'Empresas exportadoras, agencias aduaneras, multinacionales',
        averageSalary: '$4,200,000 - $8,500,000 COP'
      }
    ]
  };

  // Calcular puntajes normalizados para cada área vocacional
  const maxVocationalScore = Math.max(...Object.values(vocationalScores));
  const normalizedVocationalScores: Record<string, number> = {};
  
  Object.entries(vocationalScores).forEach(([area, score]) => {
    normalizedVocationalScores[area] = maxVocationalScore > 0 ? (score / maxVocationalScore) * 100 : 0;
  });

  // Calcular puntajes académicos normalizados
  const maxAcademicScore = Math.max(...Object.values(subjectScores));
  const normalizedAcademicScores: Record<string, number> = {};
  
  Object.entries(subjectScores).forEach(([subject, score]) => {
    normalizedAcademicScores[subject] = maxAcademicScore > 0 ? (score / maxAcademicScore) * 100 : 0;
  });

  // Generar recomendaciones basadas en puntajes vocacionales con mayor peso
  const sortedVocationalAreas = Object.entries(normalizedVocationalScores)
    .sort(([,a], [,b]) => b - a)
    .filter(([,score]) => score >= 20); // Solo considerar áreas con al menos 20% de afinidad

  sortedVocationalAreas.forEach(([area, normalizedScore]) => {
    const careers = vocationalCareerMapping[area] || [];
    careers.forEach(career => {
      // Calcular compatibilidad vocacional con bonificación por área dominante
      const isTopArea = area === sortedVocationalAreas[0]?.[0];
      const vocationalBonus = isTopArea ? 15 : 0; // Bonificación del 15% para el área dominante
      const vocationalMatch = Math.min(Math.round(normalizedScore + vocationalBonus), 100);
      
      recommendations.push({
        ...career,
        matchPercentage: vocationalMatch
      });
    });
  });

  // Generar recomendaciones basadas en materias académicas
  const sortedSubjects = Object.entries(normalizedAcademicScores)
    .sort(([,a], [,b]) => b - a)
    .filter(([,score]) => score >= 30); // Solo materias con al menos 30% de rendimiento
  
  sortedSubjects.forEach(([subject, normalizedScore]) => {
    const careerAreas = subjectToCareerMapping[subject] || [];
    careerAreas.forEach(areaId => {
      const careers = vocationalCareerMapping[areaId] || [];
      careers.forEach(career => {
        // Buscar si ya existe una recomendación similar para combinar puntajes
        const existingIndex = recommendations.findIndex(r => r.name === career.name);
        
        if (existingIndex >= 0) {
          // Combinar puntajes: 70% vocacional + 30% académico para mayor precisión
          const existingCareer = recommendations[existingIndex];
          const academicContribution = Math.round(normalizedScore * 0.3);
          const vocationalContribution = Math.round(existingCareer.matchPercentage * 0.7);
          const combinedMatch = Math.min(vocationalContribution + academicContribution, 100);
          
          recommendations[existingIndex] = {
            ...existingCareer,
            matchPercentage: combinedMatch
          };
        } else {
          // Nueva recomendación basada solo en rendimiento académico
          const academicMatch = Math.round(normalizedScore * 0.8); // Factor de 0.8 para académico puro
          if (academicMatch >= 25) {
            recommendations.push({
              ...career,
              matchPercentage: academicMatch
            });
          }
        }
      });
    });
  });

  // Aplicar algoritmo de ranking mejorado
  const rankedRecommendations = recommendations
    .filter((career, index, self) => 
      index === self.findIndex(c => c.name === career.name)
    )
    .map(career => {
      // Calcular puntaje final considerando múltiples factores
      let finalScore = career.matchPercentage;
      
      // Bonificación por diversidad de especializaciones
      const majorCount = career.majors.length;
      if (majorCount >= 4) {
        finalScore += 3; // Más opciones de especialización
      }
      
      return {
        ...career,
        finalScore: Math.min(finalScore, 100)
      };
    })
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, 6) // Top 6 para mayor variedad
    .map(({ finalScore, ...career }) => ({
      ...career,
      matchPercentage: finalScore
    }));

  if (rankedRecommendations.length === 0) {
    const areas = new Set<string>();
    selectedSubjects.forEach(subject => {
      (subjectToCareerMapping[subject] || []).forEach(a => areas.add(a));
    });

    const fallback: Array<{name: string, description: string, matchPercentage: number, majors: string[]}> = [];
    Array.from(areas).forEach(areaId => {
      const careers = vocationalCareerMapping[areaId] || [];
      careers.slice(0, 2).forEach(career => {
        if (!fallback.find(f => f.name === career.name)) {
          fallback.push({
            ...career,
            matchPercentage: 40
          });
        }
      });
    });

    return fallback.slice(0, 6);
  }

  return rankedRecommendations;
};

// Función para generar consejo personalizado
const generatePersonalizedAdvice = (
  strengths: any[],
  careers: any[],
  overallPercentage: number
): string => {
  if (strengths.length === 0) {
    return "Te recomendamos explorar diferentes áreas académicas para identificar tus verdaderas fortalezas. Considera tomar cursos introductorios en varias disciplinas antes de elegir una carrera.";
  }

  const topStrength = strengths[0];
  const topCareer = careers[0];

  let advice = `Tus resultados muestran una fuerte afinidad hacia ${topStrength.area}, lo que te posiciona bien para carreras en ${topCareer?.name || 'áreas relacionadas'}. `;

  if (overallPercentage >= 80) {
    advice += "Tu excelente desempeño general indica que tienes las habilidades necesarias para destacar en programas universitarios exigentes. ";
  } else if (overallPercentage >= 60) {
    advice += "Tu buen desempeño muestra potencial sólido, y con dedicación adicional podrás sobresalir en tu área de interés. ";
  } else {
    advice += "Aunque hay áreas de mejora, tus fortalezas identificadas son una excelente base para desarrollar. ";
  }

  advice += "Te sugerimos investigar universidades que ofrezcan programas sólidos en estas áreas y considerar hablar con profesionales del campo para obtener perspectivas reales sobre estas carreras.";

  return advice;
};