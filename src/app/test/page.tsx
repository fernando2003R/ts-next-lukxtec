"use client";

import TestBoard from "@/components/test/TestBoard";
import { useEffect, useState } from "react"
import Link from "next/link"

import { getForms } from "../../services/testService"
import { Form, Question } from "@/interfaces/FormInterface";
import Confetti from 'react-confetti';
import { useWindowSize } from "react-use";
import { analyzeVocationalProfile } from "@/services/careerRecommendationService";
import type { VocationalAnalysis } from "@/services/careerRecommendationService";
import { TestResultsService } from "@/services/testResultsService";

const Test = () => {
  const [forms, setForms] = useState<Form[]>([]);
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [vocationalAnalysis, setVocationalAnalysis] = useState<VocationalAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { width, height } = useWindowSize()

  // IDs de todas las preguntas académicas y vocacionales para el test integral
  const academicQuestionIds = [
    // Matemáticas
    1, 2, 101, 102, 103, 104, 105, 106,
    // Lenguaje  
    3, 4, 107, 108, 109, 110, 111, 112,
    // Ciencias Naturales
    113, 114, 115, 116, 117, 118, 119, 120,
    // Ciencias Sociales
    121, 122, 123, 124, 125, 126,
    // Inglés
    127, 128, 129, 130, 131, 132,
    // Preguntas vocacionales
    5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27
  ];

  const fetchForms = async () => {
    try {
      setIsLoading(true);
      const data = await getForms();
      setForms(data);
      
      // Filtrar automáticamente todas las preguntas académicas y vocacionales
      if (data.length > 0) {
        const filtered = data[0]?.questions?.filter(q => academicQuestionIds.includes(q.id)) || [];
        setAllQuestions(filtered);
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching forms:', error);
      setIsLoading(false);
    }
  };

  const changeQuestion = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(score + 1);
    }
    
    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < allQuestions.length) {
      setCurrentQuestionIndex(nextQuestion);
    } else {
      // Generar análisis vocacional con todas las materias
      const allSubjects = ['matematicas', 'lenguaje', 'ciencias', 'sociales', 'ingles', 'vocacional'];
      const analysis = analyzeVocationalProfile(allQuestions, allSubjects);
      setVocationalAnalysis(analysis);
      
      // Guardar el resultado del test
      try {
        const testResult = TestResultsService.createTestResultFromVocationalAnalysis(analysis, allSubjects);
        TestResultsService.saveTestResult(testResult);
        console.log('Resultado del test guardado exitosamente');
      } catch (error) {
        console.error('Error al guardar el resultado del test:', error);
      }
      
      setShowScore(true);
      setShowConfetti(true);
    }
  };

  const resetTest = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
    setShowConfetti(false);
    setVocationalAnalysis(null);
    // Reiniciar el test automáticamente
    if (forms.length > 0) {
      const filtered = forms[0]?.questions?.filter(q => academicQuestionIds.includes(q.id)) || [];
      setAllQuestions(filtered);
    }
  };



  useEffect(() => {
    fetchForms();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600 mx-auto"></div>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">Cargando Test Académico Integral</h2>
          <p className="text-gray-600 mt-2">Preparando tu evaluación completa...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Botón de navegación al inicio */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200 group"
          >
            <svg 
              className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-200" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver al Inicio
          </Link>
        </div>
      </div>

      <div className="p-4">
        {showConfetti && <Confetti width={width} height={height} />}
        
        {!showScore && allQuestions.length > 0 && (
          <div>
            <div className="text-center mb-6 mt-12 pt-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Test Académico Integral de Orientación Vocacional</h1>
              <p className="text-gray-600">Evaluación completa de habilidades académicas en múltiples áreas</p>
            </div>
          <TestBoard
            question={allQuestions[currentQuestionIndex]}
            onAnswer={changeQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={allQuestions.length}
          />
        </div>
      )}
      
      {showScore && vocationalAnalysis && (
         <div className="w-full max-w-4xl mx-auto">
           <div className="bg-white rounded-lg shadow-lg overflow-hidden">
             {/* Header */}
             <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 text-center">
               <h2 className="text-3xl font-bold mb-2">¡Análisis Vocacional Completado! 🎓</h2>
               <p className="text-lg opacity-90">Descubre tu perfil académico y las carreras ideales para ti</p>
             </div>

             {/* Resultados básicos */}
             <div className="p-6 bg-gray-50 border-b">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                 <div className="bg-white p-4 rounded-lg shadow">
                   <p className="text-sm text-gray-600">Materias Evaluadas</p>
                   <p className="text-2xl font-bold text-blue-600">6</p>
                   <p className="text-xs text-gray-500 mt-1">Matemáticas, Lenguaje, Ciencias, Sociales, Inglés, Vocacional</p>
                 </div>
                 <div className="bg-white p-4 rounded-lg shadow">
                   <p className="text-sm text-gray-600">Puntuación Total</p>
                   <p className="text-2xl font-bold text-green-600">{score} / {allQuestions.length}</p>
                 </div>
                 <div className="bg-white p-4 rounded-lg shadow">
                   <p className="text-sm text-gray-600">Porcentaje General</p>
                   <p className="text-2xl font-bold text-purple-600">{Math.round((score / allQuestions.length) * 100)}%</p>
                 </div>
               </div>
             </div>

             {/* Fortalezas identificadas */}
             <div className="p-6 border-b">
               <h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center">
                 💪 Tus Fortalezas Académicas
               </h3>
               <p className="text-gray-600 mb-4 leading-relaxed">
                 Basándose en tus respuestas y rendimiento en el test, hemos identificado las áreas académicas donde demuestras mayor aptitud y afinidad.
               </p>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {vocationalAnalysis.strengths.map((strength, index) => (
                   <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-4">
                     <h4 className="font-semibold text-green-800">{strength.area}</h4>
                     <p className="text-sm text-green-700 mt-1">{strength.description}</p>
                     <div className="mt-2">
                       <div className="bg-green-200 rounded-full h-2">
                         <div 
                           className="bg-green-500 h-2 rounded-full transition-all duration-300"
                           style={{ width: `${strength.score}%` }}
                         ></div>
                       </div>
                       <p className="text-xs text-green-600 mt-1">{strength.score}% de afinidad</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>

             {/* Recomendaciones de carreras */}
             <div className="p-6 border-b">
               <h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center">
                 🎯 Carreras Universitarias Recomendadas
               </h3>
               <p className="text-gray-600 mb-4 leading-relaxed">
                 Con base en tu perfil vocacional y fortalezas académicas, hemos seleccionado las carreras que mejor se alinean con tu potencial.
               </p>
               <div className="space-y-6">
                 {vocationalAnalysis.recommendedCareers.map((career, index) => (
                   <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 shadow-sm">
                     <div className="flex justify-between items-start mb-3">
                       <h4 className="font-bold text-blue-900 text-lg">{career.name}</h4>
                       <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                         {career.matchPercentage}% compatibilidad
                       </span>
                     </div>
                     
                     <p className="text-blue-800 mb-4 leading-relaxed">{career.description}</p>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                       <div>
                         <p className="text-sm font-semibold text-gray-700 mb-2">🎓 Carreras específicas:</p>
                         <div className="flex flex-wrap gap-2">
                           {career.majors.map((major, majorIndex) => (
                             <span key={majorIndex} className="bg-white text-blue-800 text-sm px-3 py-1 rounded-lg border border-blue-200">
                               {major}
                             </span>
                           ))}
                         </div>
                       </div>
                       
                       {career.fieldOfWork && (
                         <div>
                           <p className="text-sm font-semibold text-gray-700 mb-2">💼 Campo laboral:</p>
                           <p className="text-sm text-gray-600 bg-white p-3 rounded-lg border border-gray-200">
                             {career.fieldOfWork}
                           </p>
                         </div>
                       )}
                     </div>
                     
                     {career.averageSalary && (
                       <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                         <p className="text-sm font-semibold text-green-800 mb-1">💰 Rango salarial promedio:</p>
                         <p className="text-green-700 font-medium">{career.averageSalary}</p>
                       </div>
                     )}
                   </div>
                 ))}
               </div>
             </div>

             {/* Consejos personalizados */}
             <div className="p-6 border-b">
               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                 💡 Consejos Personalizados
               </h3>
               <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                 <p className="text-gray-700 leading-relaxed">{vocationalAnalysis.personalizedAdvice}</p>
               </div>
             </div>

             {/* Próximos pasos */}
             <div className="p-6">
               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                 🚀 Próximos Pasos Recomendados
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                 <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                   <h4 className="font-semibold text-purple-800 mb-2">Explora Universidades</h4>
                   <p className="text-sm text-purple-700">Investiga universidades que ofrezcan las carreras recomendadas</p>
                 </div>
                 <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                   <h4 className="font-semibold text-indigo-800 mb-2">Habla con Profesionales</h4>
                   <p className="text-sm text-indigo-700">Conecta con personas que trabajen en las áreas de tu interés</p>
                 </div>
               </div>
               
               <button
                 onClick={resetTest}
                 className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
               >
                 🔄 Realizar otra evaluación
               </button>
             </div>
           </div>
         </div>
       )}
      </div>
    </div>
  );
};

export default Test;