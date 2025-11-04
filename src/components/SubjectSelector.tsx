import { useState } from "react";
import Link from "next/link";

interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  estimatedTime: string;
  tips: string[];
  color: string;
  questionIds: number[]; // IDs de las preguntas relacionadas con esta materia
  careerAreas: string[]; // Áreas de carrera relacionadas
  vocationalInfo: string; // Información sobre orientación vocacional
}

interface SubjectSelectorProps {
  onStartTest: (selectedSubjects: string[]) => void;
}

const subjects: Subject[] = [
  {
    id: 'matematicas',
    name: 'Matemáticas',
    description: 'Álgebra, geometría, cálculo y estadística básica',
    icon: '📊',
    difficulty: 'Intermedio',
    estimatedTime: '45 min',
    tips: [
      'Repasa las fórmulas básicas de álgebra',
      'Practica problemas de geometría plana',
      'Revisa conceptos de probabilidad'
    ],
    color: 'from-blue-500 to-blue-600',
    questionIds: [1, 2],
    careerAreas: ['Ingeniería', 'Ciencias Exactas', 'Tecnología', 'Finanzas', 'Arquitectura'],
    vocationalInfo: 'Las matemáticas son fundamentales para carreras que requieren pensamiento lógico, análisis cuantitativo y resolución de problemas complejos.'
  },
  {
    id: 'lenguaje',
    name: 'Lenguaje',
    description: 'Comprensión lectora, gramática y análisis textual',
    icon: '📚',
    difficulty: 'Básico',
    estimatedTime: '40 min',
    tips: [
      'Lee textos variados para mejorar comprensión',
      'Practica identificar ideas principales',
      'Revisa reglas de ortografía y puntuación'
    ],
    color: 'from-green-500 to-green-600',
    questionIds: [3, 4, 5],
    careerAreas: ['Comunicación', 'Literatura', 'Periodismo', 'Derecho', 'Educación'],
    vocationalInfo: 'El dominio del lenguaje es esencial para carreras que involucran comunicación, análisis de textos y expresión escrita y oral.'
  },
  {
    id: 'ciencias',
    name: 'Ciencias Naturales',
    description: 'Biología, química, física y ciencias de la tierra',
    icon: '🔬',
    difficulty: 'Avanzado',
    estimatedTime: '50 min',
    tips: [
      'Repasa conceptos fundamentales de cada área',
      'Practica resolución de problemas científicos',
      'Estudia el método científico'
    ],
    color: 'from-purple-500 to-purple-600',
    questionIds: [6, 7, 8],
    careerAreas: ['Medicina', 'Biología', 'Química', 'Física', 'Ingeniería Ambiental'],
    vocationalInfo: 'Las ciencias naturales abren puertas a carreras en salud, investigación, medio ambiente y desarrollo tecnológico.'
  },
  {
    id: 'sociales',
    name: 'Ciencias Sociales',
    description: 'Historia, geografía, cívica y economía básica',
    icon: '🌍',
    difficulty: 'Básico',
    estimatedTime: '35 min',
    tips: [
      'Repasa eventos históricos importantes',
      'Estudia geografía de Colombia y el mundo',
      'Revisa conceptos de gobierno y democracia'
    ],
    color: 'from-orange-500 to-orange-600',
    questionIds: [9, 10, 11],
    careerAreas: ['Ciencias Políticas', 'Historia', 'Geografía', 'Antropología', 'Trabajo Social'],
    vocationalInfo: 'Las ciencias sociales son ideales para quienes buscan entender y transformar la sociedad, trabajar con comunidades y analizar fenómenos humanos.'
  },
  {
    id: 'ingles',
    name: 'Inglés',
    description: 'Gramática, vocabulario y comprensión de textos',
    icon: '🇺🇸',
    difficulty: 'Intermedio',
    estimatedTime: '30 min',
    tips: [
      'Practica vocabulario básico y intermedio',
      'Repasa tiempos verbales fundamentales',
      'Lee textos cortos en inglés'
    ],
    color: 'from-red-500 to-red-600',
    questionIds: [12, 13, 14],
    careerAreas: ['Relaciones Internacionales', 'Turismo', 'Traducción', 'Negocios Internacionales', 'Tecnología'],
    vocationalInfo: 'El inglés es una competencia transversal que amplía oportunidades en cualquier campo profesional y es esencial en el mundo globalizado.'
  },
  {
    id: 'filosofia',
    name: 'Filosofía',
    description: 'Lógica, ética, pensamiento crítico y argumentación',
    icon: '🤔',
    difficulty: 'Avanzado',
    estimatedTime: '40 min',
    tips: [
      'Practica análisis de argumentos',
      'Estudia corrientes filosóficas principales',
      'Desarrolla pensamiento crítico'
    ],
    color: 'from-indigo-500 to-indigo-600',
    questionIds: [15, 16, 17],
    careerAreas: ['Filosofía', 'Derecho', 'Psicología', 'Teología', 'Ciencias Políticas'],
    vocationalInfo: 'La filosofía desarrolla el pensamiento crítico y la capacidad de análisis, fundamentales para carreras que requieren reflexión profunda y argumentación.'
  },
  {
    id: 'vocacional',
    name: 'Orientación Vocacional',
    description: 'Descubre tus gustos, intereses y preferencias profesionales',
    icon: '🎯',
    difficulty: 'Básico',
    estimatedTime: '25 min',
    tips: [
      'Responde con honestidad sobre tus gustos reales',
      'Piensa en lo que realmente te emociona hacer',
      'Considera tus valores y aspiraciones personales'
    ],
    color: 'from-pink-500 to-pink-600',
    questionIds: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27],
    careerAreas: ['Autoconocimiento', 'Orientación Profesional', 'Desarrollo Personal'],
    vocationalInfo: 'Estas preguntas te ayudarán a identificar tus verdaderos intereses y preferencias para encontrar la carrera que mejor se adapte a tu personalidad y aspiraciones.'
  }
];

const SubjectSelector = ({ onStartTest }: SubjectSelectorProps) => {
  const handleStartTest = () => {
    if (selectedSubjects.length === 0) {
      alert('Por favor selecciona al menos una materia');
      return;
    }
    onStartTest(selectedSubjects);
  };
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState<'welcome' | 'selection' | 'tips'>('welcome');
  const [showTips, setShowTips] = useState<string | null>(null);

  const toggleSubject = (subjectId: string) => {
    setSelectedSubjects(prev => 
      prev.includes(subjectId) 
        ? prev.filter(id => id !== subjectId)
        : [...prev, subjectId]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Básico': return 'bg-green-100 text-green-800';
      case 'Intermedio': return 'bg-yellow-100 text-yellow-800';
      case 'Avanzado': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSelectedSubjects = () => {
    return subjects.filter(subject => selectedSubjects.includes(subject.id));
  };

  const getTotalTime = () => {
    return getSelectedSubjects().reduce((total, subject) => {
      const time = parseInt(subject.estimatedTime);
      return total + time;
    }, 0);
  };

  if (currentStep === 'welcome') {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <div className="bg-white w-full max-w-lg mx-4 p-8 rounded-2xl shadow-2xl">
          <div className="text-center space-y-6">
            <div className="text-6xl">🎯</div>
            <h2 className="text-2xl font-bold text-gray-900">¡Descubre tu Vocación!</h2>
            <div className="text-left space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Esta prueba de aptitud te ayudará a <strong>identificar tus fortalezas académicas</strong> y 
                descubrir qué carreras profesionales se alinean mejor con tus habilidades.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">🔍 ¿Qué evaluaremos?</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Tus aptitudes en diferentes áreas académicas</li>
                  <li>• Tus intereses y preferencias de estudio</li>
                  <li>• Tu perfil vocacional personalizado</li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-900 mb-2">🎓 Recibirás:</h3>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Recomendaciones de carreras personalizadas</li>
                  <li>• Análisis de tus fortalezas académicas</li>
                  <li>• Consejos para tu futuro profesional</li>
                </ul>
              </div>
            </div>
            <button
              onClick={() => setCurrentStep('selection')}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              🚀 Comenzar mi Evaluación Vocacional
            </button>
            <button
              onClick={() => {}}
              className="text-gray-500 hover:text-gray-700 text-sm"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'selection') {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
        <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Selecciona tus Materias</h2>
                <p className="text-gray-600">Elige las áreas que quieres evaluar ({selectedSubjects.length} seleccionadas)</p>
              </div>
              <button
                onClick={() => setCurrentStep('welcome')}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  selectedSubjects.includes(subject.id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => toggleSubject(subject.id)}
              >
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">{subject.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">{subject.name}</h3>
                      {selectedSubjects.includes(subject.id) && (
                        <div className="text-blue-500">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{subject.description}</p>
                    
                    {/* Información vocacional */}
                    <div className="mt-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg">
                      <p className="text-xs text-purple-800 font-medium mb-2">🎓 Orientación Vocacional:</p>
                      <p className="text-xs text-purple-700 mb-2">{subject.vocationalInfo}</p>
                      <div className="flex flex-wrap gap-1">
                        {subject.careerAreas.slice(0, 3).map((career, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
                          >
                            {career}
                          </span>
                        ))}
                        {subject.careerAreas.length > 3 && (
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                            +{subject.careerAreas.length - 3} más
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(subject.difficulty)}`}>
                          {subject.difficulty}
                        </span>
                        <span className="text-xs text-gray-500">⏱️ {subject.estimatedTime}</span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowTips(showTips === subject.id ? null : subject.id);
                        }}
                        className="text-blue-500 hover:text-blue-700 text-xs font-medium"
                      >
                        💡 Consejos
                      </button>
                    </div>
                    
                    {showTips === subject.id && (
                      <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-medium text-yellow-800 mb-2">Consejos para {subject.name}:</h4>
                        <ul className="text-sm text-yellow-700 space-y-1">
                          {subject.tips.map((tip, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-yellow-500 mr-2">•</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedSubjects.length > 0 && (
            <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-2xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-gray-900">
                    {selectedSubjects.length} materias seleccionadas
                  </p>
                  <p className="text-sm text-gray-600">
                    Tiempo estimado: {getTotalTime()} minutos
                  </p>
                </div>
                <button
                  onClick={() => setCurrentStep('tips')}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300"
                >
                  Ver Resumen y Consejos
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentStep === 'tips') {
    const selectedSubjectData = getSelectedSubjects();
    
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
        <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">
          <div className="sticky top-0 bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-t-2xl">
            <h2 className="text-2xl font-bold">¡Perfecto! Tu Prueba Está Lista</h2>
            <p className="opacity-90">Revisa el resumen y consejos finales antes de comenzar</p>
          </div>

          <div className="p-6 space-y-6">
            {/* Resumen */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h3 className="font-semibold text-blue-900 mb-2">📋 Resumen de tu Prueba</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-blue-700 font-medium">Materias:</span>
                  <span className="text-blue-900 ml-2">{selectedSubjects.length}</span>
                </div>
                <div>
                  <span className="text-blue-700 font-medium">Tiempo total:</span>
                  <span className="text-blue-900 ml-2">{getTotalTime()} minutos</span>
                </div>
              </div>
              <div className="mt-3">
                <span className="text-blue-700 font-medium">Áreas seleccionadas:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedSubjectData.map((subject) => (
                    <span
                      key={subject.id}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {subject.icon} {subject.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Orientación Vocacional */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
              <h3 className="font-semibold text-purple-900 mb-3">🎓 Tu Perfil Vocacional</h3>
              <p className="text-sm text-purple-800 mb-3">
                Las materias que seleccionaste revelan tus intereses hacia estas áreas profesionales:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Array.from(new Set(selectedSubjectData.flatMap(s => s.careerAreas))).slice(0, 8).map((career, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                    <span className="text-sm text-purple-700 font-medium">{career}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 p-3 bg-purple-100 rounded-lg">
                <p className="text-xs text-purple-800">
                  💡 <strong>Recuerda:</strong> Esta evaluación te ayudará a identificar tus fortalezas y recibir 
                  recomendaciones personalizadas de carreras que se alineen con tu perfil académico.
                </p>
              </div>
            </div>

            {/* Consejos Generales */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-900 mb-3">💡 Consejos Generales</h3>
              <ul className="space-y-2 text-sm text-yellow-800">
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">🕐</span>
                  Administra bien tu tiempo - tienes aproximadamente {Math.round(getTotalTime() / selectedSubjects.length)} minutos por materia
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">📖</span>
                  Lee cada pregunta cuidadosamente antes de responder
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">🎯</span>
                  Si no sabes una respuesta, elimina opciones incorrectas primero
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">✅</span>
                  Revisa tus respuestas si te sobra tiempo
                </li>
              </ul>
            </div>

            {/* Consejos por Materia */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">🎓 Consejos Específicos por Materia</h3>
              {selectedSubjectData.map((subject) => (
                <div key={subject.id} className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">{subject.icon}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">{subject.name}</h4>
                      <p className="text-sm text-gray-600">{subject.estimatedTime} • {subject.difficulty}</p>
                    </div>
                  </div>
                  <ul className="space-y-1 text-sm text-gray-700">
                    {subject.tips.map((tip, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-gray-400 mr-2">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-2xl">
            <div className="flex space-x-4">
              <button
                onClick={() => setCurrentStep('selection')}
                className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
              >
                ← Modificar Selección
              </button>
              <button
                onClick={handleStartTest}
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                🚀 ¡Comenzar Prueba!
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default SubjectSelector;