import axios from "axios";
import { Form } from "../interfaces/FormInterface";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// Definición de áreas de carrera para orientación vocacional
export interface CareerArea {
  id: string;
  name: string;
  careers: string[];
  description: string;
}

export const careerAreas: CareerArea[] = [
  {
    id: 'engineering',
    name: 'Ingeniería y Tecnología',
    careers: ['Ingeniería de Sistemas', 'Ingeniería Civil', 'Ingeniería Industrial', 'Ingeniería Electrónica'],
    description: 'Carreras enfocadas en resolver problemas técnicos y desarrollar soluciones innovadoras'
  },
  {
    id: 'health',
    name: 'Ciencias de la Salud',
    careers: ['Medicina', 'Enfermería', 'Fisioterapia', 'Psicología'],
    description: 'Carreras dedicadas al cuidado y bienestar de las personas'
  },
  {
    id: 'social',
    name: 'Ciencias Sociales y Humanas',
    careers: ['Derecho', 'Trabajo Social', 'Antropología', 'Sociología'],
    description: 'Carreras enfocadas en el estudio y mejora de la sociedad'
  },
  {
    id: 'business',
    name: 'Administración y Negocios',
    careers: ['Administración de Empresas', 'Contaduría', 'Marketing', 'Economía'],
    description: 'Carreras orientadas a la gestión empresarial y económica'
  },
  {
    id: 'education',
    name: 'Educación y Pedagogía',
    careers: ['Licenciatura en Matemáticas', 'Licenciatura en Español', 'Pedagogía Infantil'],
    description: 'Carreras dedicadas a la formación y enseñanza'
  },
  {
    id: 'arts',
    name: 'Artes y Comunicación',
    careers: ['Comunicación Social', 'Diseño Gráfico', 'Artes Visuales', 'Periodismo'],
    description: 'Carreras creativas y de expresión artística'
  }
];

// Datos de prueba para cuando no hay API configurada
const mockForms: Form[] = [
  {
    id: 1,
    name_form: "Test Académico Integral de Orientación Vocacional",
    description_form: "Evaluación completa de habilidades académicas en múltiples áreas para determinar fortalezas y recomendar carreras",
    questions: [
      // MATEMÁTICAS (8 preguntas)
      {
        id: 1,
        question_text: "Si x + 5 = 12, ¿cuál es el valor de x?",
        form_id: 1,
        choices: [
          { id: 1, choice_text: "5", is_correct: false, question_id: 1 },
          { id: 2, choice_text: "7", is_correct: true, question_id: 1 },
          { id: 3, choice_text: "8", is_correct: false, question_id: 1 },
          { id: 4, choice_text: "17", is_correct: false, question_id: 1 }
        ]
      },
      {
        id: 2,
        question_text: "¿Cuál es el área de un triángulo con base 8 cm y altura 6 cm?",
        form_id: 1,
        choices: [
          { id: 5, choice_text: "24 cm²", is_correct: true, question_id: 2 },
          { id: 6, choice_text: "48 cm²", is_correct: false, question_id: 2 },
          { id: 7, choice_text: "14 cm²", is_correct: false, question_id: 2 },
          { id: 8, choice_text: "28 cm²", is_correct: false, question_id: 2 }
        ]
      },
      {
        id: 101,
        question_text: "¿Cuál es la derivada de f(x) = 3x² + 2x - 1?",
        form_id: 1,
        choices: [
          { id: 401, choice_text: "6x + 2", is_correct: true, question_id: 101 },
          { id: 402, choice_text: "3x + 2", is_correct: false, question_id: 101 },
          { id: 403, choice_text: "6x² + 2x", is_correct: false, question_id: 101 },
          { id: 404, choice_text: "6x - 1", is_correct: false, question_id: 101 }
        ]
      },
      {
        id: 102,
        question_text: "Si log₂(8) = x, ¿cuál es el valor de x?",
        form_id: 1,
        choices: [
          { id: 405, choice_text: "2", is_correct: false, question_id: 102 },
          { id: 406, choice_text: "3", is_correct: true, question_id: 102 },
          { id: 407, choice_text: "4", is_correct: false, question_id: 102 },
          { id: 408, choice_text: "8", is_correct: false, question_id: 102 }
        ]
      },
      {
        id: 103,
        question_text: "¿Cuál es la probabilidad de obtener dos caras al lanzar una moneda dos veces?",
        form_id: 1,
        choices: [
          { id: 409, choice_text: "1/2", is_correct: false, question_id: 103 },
          { id: 410, choice_text: "1/4", is_correct: true, question_id: 103 },
          { id: 411, choice_text: "1/3", is_correct: false, question_id: 103 },
          { id: 412, choice_text: "2/3", is_correct: false, question_id: 103 }
        ]
      },
      {
        id: 104,
        question_text: "En una progresión aritmética, si a₁ = 3 y d = 4, ¿cuál es a₅?",
        form_id: 1,
        choices: [
          { id: 413, choice_text: "15", is_correct: false, question_id: 104 },
          { id: 414, choice_text: "19", is_correct: true, question_id: 104 },
          { id: 415, choice_text: "23", is_correct: false, question_id: 104 },
          { id: 416, choice_text: "27", is_correct: false, question_id: 104 }
        ]
      },
      {
        id: 105,
        question_text: "¿Cuál es el volumen de un cilindro con radio 3 cm y altura 5 cm? (π ≈ 3.14)",
        form_id: 1,
        choices: [
          { id: 417, choice_text: "45 cm³", is_correct: false, question_id: 105 },
          { id: 418, choice_text: "141.3 cm³", is_correct: true, question_id: 105 },
          { id: 419, choice_text: "94.2 cm³", is_correct: false, question_id: 105 },
          { id: 420, choice_text: "188.4 cm³", is_correct: false, question_id: 105 }
        ]
      },
      {
        id: 106,
        question_text: "Si sen(θ) = 3/5 y θ está en el primer cuadrante, ¿cuál es cos(θ)?",
        form_id: 1,
        choices: [
          { id: 421, choice_text: "4/5", is_correct: true, question_id: 106 },
          { id: 422, choice_text: "3/4", is_correct: false, question_id: 106 },
          { id: 423, choice_text: "5/4", is_correct: false, question_id: 106 },
          { id: 424, choice_text: "5/3", is_correct: false, question_id: 106 }
        ]
      },
      // LENGUAJE Y LITERATURA (8 preguntas)
        {
          id: 3,
          question_text: "¿Cuál es la función del lenguaje predominante en la frase: '¡Qué hermoso día!'?",
          form_id: 1,
          choices: [
            { id: 9, choice_text: "Referencial", is_correct: false, question_id: 3 },
            { id: 10, choice_text: "Expresiva", is_correct: true, question_id: 3 },
            { id: 11, choice_text: "Conativa", is_correct: false, question_id: 3 },
            { id: 12, choice_text: "Fática", is_correct: false, question_id: 3 }
          ]
        },
        {
          id: 4,
          question_text: "¿Cuál de las siguientes palabras es un hiperónimo de 'rosa', 'clavel' y 'tulipán'?",
          form_id: 1,
          choices: [
            { id: 13, choice_text: "Planta", is_correct: false, question_id: 4 },
            { id: 14, choice_text: "Flor", is_correct: true, question_id: 4 },
            { id: 15, choice_text: "Jardín", is_correct: false, question_id: 4 },
            { id: 16, choice_text: "Naturaleza", is_correct: false, question_id: 4 }
          ]
        },
        {
          id: 107,
          question_text: "En el verso 'Verde que te quiero verde' de García Lorca, ¿qué figura literaria predomina?",
          form_id: 1,
          choices: [
            { id: 425, choice_text: "Metáfora", is_correct: false, question_id: 107 },
            { id: 426, choice_text: "Anáfora", is_correct: true, question_id: 107 },
            { id: 427, choice_text: "Hipérbole", is_correct: false, question_id: 107 },
            { id: 428, choice_text: "Sinestesia", is_correct: false, question_id: 107 }
          ]
        },
        {
          id: 108,
          question_text: "¿Cuál es la estructura correcta de un texto argumentativo?",
          form_id: 1,
          choices: [
            { id: 429, choice_text: "Introducción - Desarrollo - Conclusión", is_correct: false, question_id: 108 },
            { id: 430, choice_text: "Tesis - Argumentos - Conclusión", is_correct: true, question_id: 108 },
            { id: 431, choice_text: "Planteamiento - Nudo - Desenlace", is_correct: false, question_id: 108 },
            { id: 432, choice_text: "Causa - Efecto - Solución", is_correct: false, question_id: 108 }
          ]
        },
        {
          id: 109,
          question_text: "¿Qué tipo de narrador se presenta en: 'Juan caminaba por la calle pensando en sus problemas'?",
          form_id: 1,
          choices: [
            { id: 433, choice_text: "Primera persona", is_correct: false, question_id: 109 },
            { id: 434, choice_text: "Tercera persona omnisciente", is_correct: true, question_id: 109 },
            { id: 435, choice_text: "Segunda persona", is_correct: false, question_id: 109 },
            { id: 436, choice_text: "Tercera persona observador", is_correct: false, question_id: 109 }
          ]
        },
        {
          id: 110,
          question_text: "¿Cuál de estas oraciones presenta un complemento directo?",
          form_id: 1,
          choices: [
            { id: 437, choice_text: "María llegó temprano", is_correct: false, question_id: 110 },
            { id: 438, choice_text: "Carlos estudia matemáticas", is_correct: true, question_id: 110 },
            { id: 439, choice_text: "El niño corre rápidamente", is_correct: false, question_id: 110 },
            { id: 440, choice_text: "Llueve mucho", is_correct: false, question_id: 110 }
          ]
        },
        {
          id: 111,
          question_text: "¿Qué movimiento literario se caracteriza por la exaltación de los sentimientos y la naturaleza?",
          form_id: 1,
          choices: [
            { id: 441, choice_text: "Neoclasicismo", is_correct: false, question_id: 111 },
            { id: 442, choice_text: "Romanticismo", is_correct: true, question_id: 111 },
            { id: 443, choice_text: "Realismo", is_correct: false, question_id: 111 },
            { id: 444, choice_text: "Modernismo", is_correct: false, question_id: 111 }
          ]
        },
        {
          id: 112,
          question_text: "¿Cuál es la diferencia principal entre un ensayo y un artículo de opinión?",
          form_id: 1,
          choices: [
            { id: 445, choice_text: "El ensayo es más extenso y reflexivo", is_correct: true, question_id: 112 },
            { id: 446, choice_text: "El artículo siempre es objetivo", is_correct: false, question_id: 112 },
            { id: 447, choice_text: "El ensayo no puede ser subjetivo", is_correct: false, question_id: 112 },
            { id: 448, choice_text: "No hay diferencias significativas", is_correct: false, question_id: 112 }
          ]
        },
        // CIENCIAS NATURALES (8 preguntas)
        {
          id: 113,
          question_text: "¿Cuál es la función principal de los ribosomas en la célula?",
          form_id: 1,
          choices: [
            { id: 449, choice_text: "Síntesis de proteínas", is_correct: true, question_id: 113 },
            { id: 450, choice_text: "Respiración celular", is_correct: false, question_id: 113 },
            { id: 451, choice_text: "Fotosíntesis", is_correct: false, question_id: 113 },
            { id: 452, choice_text: "División celular", is_correct: false, question_id: 113 }
          ]
        },
        {
          id: 114,
          question_text: "¿Qué ley de Newton establece que 'a toda acción corresponde una reacción igual y opuesta'?",
          form_id: 1,
          choices: [
            { id: 453, choice_text: "Primera ley", is_correct: false, question_id: 114 },
            { id: 454, choice_text: "Segunda ley", is_correct: false, question_id: 114 },
            { id: 455, choice_text: "Tercera ley", is_correct: true, question_id: 114 },
            { id: 456, choice_text: "Ley de gravitación universal", is_correct: false, question_id: 114 }
          ]
        },
        {
          id: 115,
          question_text: "¿Cuál es la fórmula química del agua?",
          form_id: 1,
          choices: [
            { id: 457, choice_text: "H₂O", is_correct: true, question_id: 115 },
            { id: 458, choice_text: "CO₂", is_correct: false, question_id: 115 },
            { id: 459, choice_text: "NaCl", is_correct: false, question_id: 115 },
            { id: 460, choice_text: "CH₄", is_correct: false, question_id: 115 }
          ]
        },
        {
          id: 116,
          question_text: "¿En qué proceso las plantas convierten la luz solar en energía química?",
          form_id: 1,
          choices: [
            { id: 461, choice_text: "Respiración", is_correct: false, question_id: 116 },
            { id: 462, choice_text: "Fotosíntesis", is_correct: true, question_id: 116 },
            { id: 463, choice_text: "Fermentación", is_correct: false, question_id: 116 },
            { id: 464, choice_text: "Digestión", is_correct: false, question_id: 116 }
          ]
        },
        {
          id: 117,
          question_text: "¿Cuál es la unidad básica de la herencia?",
          form_id: 1,
          choices: [
            { id: 465, choice_text: "Cromosoma", is_correct: false, question_id: 117 },
            { id: 466, choice_text: "Gen", is_correct: true, question_id: 117 },
            { id: 467, choice_text: "ADN", is_correct: false, question_id: 117 },
            { id: 468, choice_text: "Célula", is_correct: false, question_id: 117 }
          ]
        },
        {
          id: 118,
          question_text: "¿Qué tipo de enlace químico se forma cuando los átomos comparten electrones?",
          form_id: 1,
          choices: [
            { id: 469, choice_text: "Enlace iónico", is_correct: false, question_id: 118 },
            { id: 470, choice_text: "Enlace covalente", is_correct: true, question_id: 118 },
            { id: 471, choice_text: "Enlace metálico", is_correct: false, question_id: 118 },
            { id: 472, choice_text: "Enlace de hidrógeno", is_correct: false, question_id: 118 }
          ]
        },
        {
          id: 119,
          question_text: "¿Cuál es la velocidad de la luz en el vacío?",
          form_id: 1,
          choices: [
            { id: 473, choice_text: "300,000 km/s", is_correct: true, question_id: 119 },
            { id: 474, choice_text: "150,000 km/s", is_correct: false, question_id: 119 },
            { id: 475, choice_text: "500,000 km/s", is_correct: false, question_id: 119 },
            { id: 476, choice_text: "100,000 km/s", is_correct: false, question_id: 119 }
          ]
        },
        {
          id: 120,
          question_text: "¿Qué organelo celular es conocido como 'la central energética de la célula'?",
          form_id: 1,
          choices: [
            { id: 477, choice_text: "Núcleo", is_correct: false, question_id: 120 },
            { id: 478, choice_text: "Mitocondria", is_correct: true, question_id: 120 },
            { id: 479, choice_text: "Ribosoma", is_correct: false, question_id: 120 },
            { id: 480, choice_text: "Retículo endoplasmático", is_correct: false, question_id: 120 }
          ]
        },
        // CIENCIAS SOCIALES (6 preguntas)
        {
          id: 121,
          question_text: "¿En qué año se firmó la Declaración de Independencia de Colombia?",
          form_id: 1,
          choices: [
            { id: 481, choice_text: "1810", is_correct: false, question_id: 121 },
            { id: 482, choice_text: "1819", is_correct: true, question_id: 121 },
            { id: 483, choice_text: "1821", is_correct: false, question_id: 121 },
            { id: 484, choice_text: "1830", is_correct: false, question_id: 121 }
          ]
        },
        {
          id: 122,
          question_text: "¿Cuál es la capital de Australia?",
          form_id: 1,
          choices: [
            { id: 485, choice_text: "Sydney", is_correct: false, question_id: 122 },
            { id: 486, choice_text: "Melbourne", is_correct: false, question_id: 122 },
            { id: 487, choice_text: "Canberra", is_correct: true, question_id: 122 },
            { id: 488, choice_text: "Perth", is_correct: false, question_id: 122 }
          ]
        },
        {
          id: 123,
          question_text: "¿Qué sistema económico se caracteriza por la propiedad privada de los medios de producción?",
          form_id: 1,
          choices: [
            { id: 489, choice_text: "Socialismo", is_correct: false, question_id: 123 },
            { id: 490, choice_text: "Capitalismo", is_correct: true, question_id: 123 },
            { id: 491, choice_text: "Comunismo", is_correct: false, question_id: 123 },
            { id: 492, choice_text: "Feudalismo", is_correct: false, question_id: 123 }
          ]
        },
        {
          id: 124,
          question_text: "¿Cuál fue la principal causa de la Primera Guerra Mundial?",
          form_id: 1,
          choices: [
            { id: 493, choice_text: "El asesinato del archiduque Francisco Fernando", is_correct: true, question_id: 124 },
            { id: 494, choice_text: "La invasión de Polonia", is_correct: false, question_id: 124 },
            { id: 495, choice_text: "El ataque a Pearl Harbor", is_correct: false, question_id: 124 },
            { id: 496, choice_text: "La Revolución Rusa", is_correct: false, question_id: 124 }
          ]
        },
        {
          id: 125,
          question_text: "¿Qué cordillera atraviesa Colombia de norte a sur?",
          form_id: 1,
          choices: [
            { id: 497, choice_text: "Cordillera de los Himalayas", is_correct: false, question_id: 125 },
            { id: 498, choice_text: "Cordillera de los Andes", is_correct: true, question_id: 125 },
            { id: 499, choice_text: "Cordillera de los Alpes", is_correct: false, question_id: 125 },
            { id: 500, choice_text: "Cordillera del Atlas", is_correct: false, question_id: 125 }
          ]
        },
        {
          id: 126,
          question_text: "¿Cuál es la forma de gobierno de Colombia?",
          form_id: 1,
          choices: [
            { id: 501, choice_text: "Monarquía", is_correct: false, question_id: 126 },
            { id: 502, choice_text: "República democrática", is_correct: true, question_id: 126 },
            { id: 503, choice_text: "Dictadura", is_correct: false, question_id: 126 },
            { id: 504, choice_text: "Federación", is_correct: false, question_id: 126 }
          ]
        },
        // INGLÉS (6 preguntas)
        {
          id: 127,
          question_text: "What is the past tense of the verb 'go'?",
          form_id: 1,
          choices: [
            { id: 505, choice_text: "Goed", is_correct: false, question_id: 127 },
            { id: 506, choice_text: "Went", is_correct: true, question_id: 127 },
            { id: 507, choice_text: "Gone", is_correct: false, question_id: 127 },
            { id: 508, choice_text: "Going", is_correct: false, question_id: 127 }
          ]
        },
        {
          id: 128,
          question_text: "Choose the correct sentence:",
          form_id: 1,
          choices: [
            { id: 509, choice_text: "She don't like pizza", is_correct: false, question_id: 128 },
            { id: 510, choice_text: "She doesn't like pizza", is_correct: true, question_id: 128 },
            { id: 511, choice_text: "She not like pizza", is_correct: false, question_id: 128 },
            { id: 512, choice_text: "She no like pizza", is_correct: false, question_id: 128 }
          ]
        },
        {
          id: 129,
          question_text: "What does 'ubiquitous' mean?",
          form_id: 1,
          choices: [
            { id: 513, choice_text: "Rare", is_correct: false, question_id: 129 },
            { id: 514, choice_text: "Present everywhere", is_correct: true, question_id: 129 },
            { id: 515, choice_text: "Ancient", is_correct: false, question_id: 129 },
            { id: 516, choice_text: "Expensive", is_correct: false, question_id: 129 }
          ]
        },
        {
          id: 130,
          question_text: "Which is the correct comparative form of 'good'?",
          form_id: 1,
          choices: [
            { id: 517, choice_text: "Gooder", is_correct: false, question_id: 130 },
            { id: 518, choice_text: "More good", is_correct: false, question_id: 130 },
            { id: 519, choice_text: "Better", is_correct: true, question_id: 130 },
            { id: 520, choice_text: "Best", is_correct: false, question_id: 130 }
          ]
        },
        {
          id: 131,
          question_text: "Complete the sentence: 'If I _____ rich, I would travel the world.'",
          form_id: 1,
          choices: [
            { id: 521, choice_text: "am", is_correct: false, question_id: 131 },
            { id: 522, choice_text: "was", is_correct: false, question_id: 131 },
            { id: 523, choice_text: "were", is_correct: true, question_id: 131 },
            { id: 524, choice_text: "will be", is_correct: false, question_id: 131 }
          ]
        },
        {
          id: 132,
          question_text: "What is the meaning of the idiom 'break the ice'?",
          form_id: 1,
          choices: [
            { id: 525, choice_text: "To literally break ice", is_correct: false, question_id: 132 },
            { id: 526, choice_text: "To start a conversation", is_correct: true, question_id: 132 },
            { id: 527, choice_text: "To end a relationship", is_correct: false, question_id: 132 },
            { id: 528, choice_text: "To solve a problem", is_correct: false, question_id: 132 }
          ]
        },
        // PREGUNTAS VOCACIONALES
        {
          id: 4,
          question_text: "¿Cómo abordas la lectura de un texto complejo?",
          form_id: 1,
          choices: [
            { id: 13, choice_text: "Analizo la estructura y los argumentos principales", is_correct: true, question_id: 4 },
           { id: 14, choice_text: "Me enfoco en las emociones que transmite", is_correct: false, question_id: 4 },
           { id: 15, choice_text: "Busco información práctica y aplicable", is_correct: false, question_id: 4 },
           { id: 16, choice_text: "Identifico datos y hechos concretos", is_correct: false, question_id: 4 }
         ]
       },
       {
         id: 5,
         question_text: "¿Cómo prefieres comunicar tus ideas?",
         form_id: 1,
         choices: [
           { id: 17, choice_text: "A través de presentaciones orales dinámicas", is_correct: false, question_id: 5 },
           { id: 18, choice_text: "Mediante textos escritos bien estructurados", is_correct: true, question_id: 5 },
           { id: 19, choice_text: "Con ejemplos visuales y gráficos", is_correct: false, question_id: 5 },
           { id: 20, choice_text: "En conversaciones cara a cara", is_correct: false, question_id: 5 }
         ]
       },
      
      // Ciencias Naturales - Evalúa curiosidad científica y método analítico
       {
         id: 6,
         question_text: "¿Qué aspecto de las ciencias naturales te resulta más fascinante?",
         form_id: 1,
         choices: [
           { id: 21, choice_text: "Entender cómo funcionan los procesos biológicos", is_correct: true, question_id: 6 },
           { id: 22, choice_text: "Descubrir las leyes que rigen el universo", is_correct: false, question_id: 6 },
           { id: 23, choice_text: "Aplicar conocimientos para mejorar la salud", is_correct: false, question_id: 6 },
           { id: 24, choice_text: "Proteger y conservar el medio ambiente", is_correct: false, question_id: 6 }
         ]
       },
       {
         id: 7,
         question_text: "Ante un fenómeno natural desconocido, ¿cuál sería tu primera reacción?",
         form_id: 1,
         choices: [
           { id: 25, choice_text: "Formular hipótesis y diseñar experimentos", is_correct: true, question_id: 7 },
           { id: 26, choice_text: "Investigar qué han descubierto otros científicos", is_correct: false, question_id: 7 },
           { id: 27, choice_text: "Observar detalladamente y tomar notas", is_correct: false, question_id: 7 },
           { id: 28, choice_text: "Buscar aplicaciones prácticas del fenómeno", is_correct: false, question_id: 7 }
         ]
       },
       {
         id: 8,
         question_text: "¿Qué te motiva más en el estudio de las ciencias?",
         form_id: 1,
         choices: [
           { id: 29, choice_text: "La posibilidad de hacer descubrimientos", is_correct: false, question_id: 8 },
           { id: 30, choice_text: "Contribuir al bienestar de la humanidad", is_correct: true, question_id: 8 },
           { id: 31, choice_text: "Entender la complejidad del mundo natural", is_correct: false, question_id: 8 },
           { id: 32, choice_text: "Desarrollar nuevas tecnologías", is_correct: false, question_id: 8 }
         ]
       },
      
      // Ciencias Sociales - Evalúa interés por la sociedad y las relaciones humanas
       {
         id: 9,
         question_text: "¿Qué tema de ciencias sociales te genera mayor interés?",
         form_id: 1,
         choices: [
           { id: 33, choice_text: "Los conflictos sociales y sus soluciones", is_correct: true, question_id: 9 },
           { id: 34, choice_text: "La evolución de las civilizaciones", is_correct: false, question_id: 9 },
           { id: 35, choice_text: "Los sistemas políticos y económicos", is_correct: false, question_id: 9 },
           { id: 36, choice_text: "Las diferencias culturales entre pueblos", is_correct: false, question_id: 9 }
         ]
       },
       {
         id: 10,
         question_text: "¿Cómo prefieres abordar los problemas sociales?",
         form_id: 1,
         choices: [
           { id: 37, choice_text: "Analizando datos estadísticos y tendencias", is_correct: false, question_id: 10 },
           { id: 38, choice_text: "Trabajando directamente con las comunidades", is_correct: true, question_id: 10 },
           { id: 39, choice_text: "Estudiando casos históricos similares", is_correct: false, question_id: 10 },
           { id: 40, choice_text: "Desarrollando políticas públicas", is_correct: false, question_id: 10 }
         ]
       },
       {
         id: 11,
         question_text: "¿Qué habilidad consideras más importante para entender la sociedad?",
         form_id: 1,
         choices: [
           { id: 41, choice_text: "La capacidad de análisis crítico", is_correct: false, question_id: 11 },
           { id: 42, choice_text: "La empatía y comprensión humana", is_correct: true, question_id: 11 },
           { id: 43, choice_text: "El conocimiento de la historia", is_correct: false, question_id: 11 },
           { id: 44, choice_text: "La habilidad para comunicar ideas", is_correct: false, question_id: 11 }
         ]
       },
      
      // Inglés - Evalúa habilidades lingüísticas y comunicación internacional
       {
         id: 12,
         question_text: "¿Qué aspecto del inglés te resulta más atractivo?",
         form_id: 1,
         choices: [
           { id: 45, choice_text: "Poder comunicarme con personas de todo el mundo", is_correct: true, question_id: 12 },
           { id: 46, choice_text: "Acceder a literatura y medios en inglés", is_correct: false, question_id: 12 },
           { id: 47, choice_text: "Mejorar mis oportunidades profesionales", is_correct: false, question_id: 12 },
           { id: 48, choice_text: "Entender diferentes culturas anglófonas", is_correct: false, question_id: 12 }
         ]
       },
       {
         id: 13,
         question_text: "¿Cómo prefieres practicar tu inglés?",
         form_id: 1,
         choices: [
           { id: 49, choice_text: "Conversando con hablantes nativos", is_correct: true, question_id: 13 },
           { id: 50, choice_text: "Leyendo libros y artículos", is_correct: false, question_id: 13 },
           { id: 51, choice_text: "Viendo películas y series", is_correct: false, question_id: 13 },
           { id: 52, choice_text: "Escribiendo ensayos y textos", is_correct: false, question_id: 13 }
         ]
       },
       {
         id: 14,
         question_text: "¿En qué contexto te gustaría usar más el inglés?",
         form_id: 1,
         choices: [
           { id: 53, choice_text: "En negocios internacionales", is_correct: false, question_id: 14 },
           { id: 54, choice_text: "En intercambios culturales y educativos", is_correct: true, question_id: 14 },
           { id: 55, choice_text: "En investigación científica", is_correct: false, question_id: 14 },
           { id: 56, choice_text: "En turismo y viajes", is_correct: false, question_id: 14 }
         ]
       },
      
      // Filosofía - Evalúa pensamiento crítico y reflexivo
       {
         id: 15,
         question_text: "¿Qué pregunta filosófica te resulta más intrigante?",
         form_id: 1,
         choices: [
           { id: 57, choice_text: "¿Cuál es el sentido de la vida?", is_correct: true, question_id: 15 },
           { id: 58, choice_text: "¿Qué es la justicia?", is_correct: false, question_id: 15 },
           { id: 59, choice_text: "¿Cómo podemos conocer la verdad?", is_correct: false, question_id: 15 },
           { id: 60, choice_text: "¿Qué nos hace humanos?", is_correct: false, question_id: 15 }
         ]
       },
       {
         id: 16,
         question_text: "¿Cómo abordas los dilemas éticos complejos?",
         form_id: 1,
         choices: [
           { id: 61, choice_text: "Analizo las consecuencias de cada acción", is_correct: false, question_id: 16 },
           { id: 62, choice_text: "Reflexiono sobre mis valores personales", is_correct: true, question_id: 16 },
           { id: 63, choice_text: "Consulto diferentes perspectivas filosóficas", is_correct: false, question_id: 16 },
           { id: 64, choice_text: "Busco precedentes en casos similares", is_correct: false, question_id: 16 }
         ]
       },
       {
         id: 17,
         question_text: "¿Qué te motiva más en el estudio de la filosofía?",
         form_id: 1,
         choices: [
           { id: 65, choice_text: "Desarrollar mi capacidad de pensamiento crítico", is_correct: false, question_id: 17 },
           { id: 66, choice_text: "Encontrar respuestas a preguntas fundamentales", is_correct: true, question_id: 17 },
           { id: 67, choice_text: "Entender diferentes visiones del mundo", is_correct: false, question_id: 17 },
           { id: 68, choice_text: "Mejorar mi capacidad de argumentación", is_correct: false, question_id: 17 }
         ]
       },

       // NUEVAS PREGUNTAS VOCACIONALES - Gustos e Intereses Personales
       {
         id: 18,
         question_text: "¿Qué tipo de actividades disfrutas más en tu tiempo libre?",
         form_id: 1,
         choices: [
           { id: 69, choice_text: "Crear contenido digital, videos o diseños", is_correct: false, question_id: 18 },
           { id: 70, choice_text: "Leer sobre temas que me apasionan", is_correct: false, question_id: 18 },
           { id: 71, choice_text: "Hacer experimentos o proyectos prácticos", is_correct: false, question_id: 18 },
           { id: 72, choice_text: "Ayudar a otros con sus problemas", is_correct: false, question_id: 18 }
         ]
       },
       {
         id: 19,
         question_text: "¿Cuál de estas situaciones te emociona más?",
         form_id: 1,
         choices: [
           { id: 73, choice_text: "Descubrir cómo funciona algo nuevo", is_correct: false, question_id: 19 },
           { id: 74, choice_text: "Liderar un proyecto en equipo", is_correct: false, question_id: 19 },
           { id: 75, choice_text: "Expresar mis ideas de forma creativa", is_correct: false, question_id: 19 },
           { id: 76, choice_text: "Resolver un problema complejo", is_correct: false, question_id: 19 }
         ]
       },
       {
         id: 20,
         question_text: "¿En qué ambiente te sientes más cómodo trabajando?",
         form_id: 1,
         choices: [
           { id: 77, choice_text: "En un laboratorio o taller técnico", is_correct: false, question_id: 20 },
           { id: 78, choice_text: "En una oficina colaborativa con equipos", is_correct: false, question_id: 20 },
           { id: 79, choice_text: "Al aire libre o en contacto con la naturaleza", is_correct: false, question_id: 20 },
           { id: 80, choice_text: "En un estudio creativo o espacio artístico", is_correct: false, question_id: 20 }
         ]
       },
       {
         id: 21,
         question_text: "¿Qué te gustaría lograr con tu carrera profesional?",
         form_id: 1,
         choices: [
           { id: 81, choice_text: "Innovar y crear tecnologías que cambien el mundo", is_correct: false, question_id: 21 },
           { id: 82, choice_text: "Ayudar a mejorar la vida de las personas", is_correct: false, question_id: 21 },
           { id: 83, choice_text: "Generar impacto social y cultural positivo", is_correct: false, question_id: 21 },
           { id: 84, choice_text: "Construir empresas exitosas y generar empleo", is_correct: false, question_id: 21 }
         ]
       },
       {
         id: 22,
         question_text: "¿Cuál de estos temas te resulta más fascinante?",
         form_id: 1,
         choices: [
           { id: 85, choice_text: "Cómo funciona el cerebro humano", is_correct: false, question_id: 22 },
           { id: 86, choice_text: "El impacto de la tecnología en la sociedad", is_correct: false, question_id: 22 },
           { id: 87, choice_text: "Los misterios del universo y el espacio", is_correct: false, question_id: 22 },
           { id: 88, choice_text: "Las culturas y tradiciones del mundo", is_correct: false, question_id: 22 }
         ]
       },
       {
         id: 23,
         question_text: "¿Cómo prefieres aprender cosas nuevas?",
         form_id: 1,
         choices: [
           { id: 89, choice_text: "Experimentando y practicando directamente", is_correct: false, question_id: 23 },
           { id: 90, choice_text: "Leyendo y investigando a fondo", is_correct: false, question_id: 23 },
           { id: 91, choice_text: "Discutiendo con otros y compartiendo ideas", is_correct: false, question_id: 23 },
           { id: 92, choice_text: "Viendo ejemplos visuales y demostraciones", is_correct: false, question_id: 23 }
         ]
       },
       {
         id: 24,
         question_text: "¿Qué tipo de problemas te gusta resolver?",
         form_id: 1,
         choices: [
           { id: 93, choice_text: "Problemas técnicos y de ingeniería", is_correct: false, question_id: 24 },
           { id: 94, choice_text: "Conflictos entre personas o grupos", is_correct: false, question_id: 24 },
           { id: 95, choice_text: "Desafíos creativos y de diseño", is_correct: false, question_id: 24 },
           { id: 96, choice_text: "Problemas de salud y bienestar", is_correct: false, question_id: 24 }
         ]
       },
       {
         id: 25,
         question_text: "¿Cuál de estas actividades te genera más satisfacción?",
         form_id: 1,
         choices: [
           { id: 97, choice_text: "Enseñar algo nuevo a alguien", is_correct: false, question_id: 25 },
           { id: 98, choice_text: "Crear algo hermoso o funcional", is_correct: false, question_id: 25 },
           { id: 99, choice_text: "Analizar datos y encontrar patrones", is_correct: false, question_id: 25 },
           { id: 100, choice_text: "Organizar eventos o proyectos", is_correct: false, question_id: 25 }
         ]
       },
       {
         id: 26,
         question_text: "¿En qué tipo de proyecto te gustaría participar?",
         form_id: 1,
         choices: [
           { id: 101, choice_text: "Desarrollar una app que solucione un problema social", is_correct: false, question_id: 26 },
           { id: 102, choice_text: "Investigar una cura para una enfermedad", is_correct: false, question_id: 26 },
           { id: 103, choice_text: "Crear una campaña para concientizar sobre el medio ambiente", is_correct: false, question_id: 26 },
           { id: 104, choice_text: "Diseñar espacios que mejoren la calidad de vida", is_correct: false, question_id: 26 }
         ]
       },
       {
         id: 27,
         question_text: "¿Qué valoras más en una carrera profesional?",
         form_id: 1,
         choices: [
           { id: 105, choice_text: "La estabilidad económica y el prestigio", is_correct: false, question_id: 27 },
           { id: 106, choice_text: "La posibilidad de hacer una diferencia", is_correct: false, question_id: 27 },
           { id: 107, choice_text: "La libertad creativa y la flexibilidad", is_correct: false, question_id: 27 },
           { id: 108, choice_text: "El crecimiento personal y profesional continuo", is_correct: false, question_id: 27 }
         ]
       }
    ]
  }
];

export const getForms = async (): Promise<Form[]> => {
  console.log('BASE_URL:', BASE_URL);
  
  // Si no hay BASE_URL configurada, usar datos de prueba
  if (!BASE_URL) {
    console.log('No API configured, using mock data');
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockForms), 500); // Simular delay de red
    });
  }
  
  try {
    const response = await axios.get(`${BASE_URL}/forms`);
    return response.data;
  } catch (error) {
    console.error('Error fetching forms from API, falling back to mock data:', error);
    // Si falla la API, usar datos de prueba como respaldo
    return mockForms;
  }
};
