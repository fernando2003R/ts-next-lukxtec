"use client";

import React, { useEffect, useState } from 'react'
import TestOptions from './TestOptions'
import { Form, Question } from '@/interfaces/FormInterface';
import { useDispatch } from 'react-redux';
import { incrementCorrectAnswers } from '@/redux/features/userSlice';
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'

interface Props {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
}

const TestBoard: React.FC<Props> = ({ question, onAnswer, questionNumber, totalQuestions }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | undefined>(undefined);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { width, height } = useWindowSize();
  const dispatch = useDispatch();

  const handleAnswer = (optionId: number) => {
    if (selectedAnswer !== undefined) return; // Prevenir múltiples selecciones
    
    setSelectedAnswer(optionId);
    const correctChoice = question.choices.find(choice => choice.is_correct);
    
    // Verificar si es una pregunta académica (tiene respuestas correctas) o vocacional
    const isAcademicQuestion = question.choices.some(choice => choice.is_correct);
    
    if (isAcademicQuestion) {
      // Pregunta académica - evaluar correcto/incorrecto
      const correct = correctChoice?.id === optionId;
      setIsCorrect(correct);
      setShowResult(true);
      
      if (correct) {
        dispatch(incrementCorrectAnswers());
      }
    } else {
      // Pregunta vocacional - no hay respuestas correctas/incorrectas
      setIsCorrect(null); // null indica que no se evalúa como correcto/incorrecto
      setShowResult(true);
    }
  };

  const handleNextQuestion = () => {
    if (selectedAnswer !== undefined) {
      // Para preguntas académicas, pasar el resultado de correcto/incorrecto
      // Para preguntas vocacionales, pasar false (no afecta el puntaje)
      const isAcademicQuestion = question.choices.some(choice => choice.is_correct);
      onAnswer(isAcademicQuestion ? (isCorrect || false) : false);
      
      // Reset para la siguiente pregunta
      setSelectedAnswer(undefined);
      setIsCorrect(null);
      setShowResult(false);
    }
  };


  useEffect(() => {
    // Reset state when question changes
    setSelectedAnswer(undefined);
    setIsCorrect(null);
    setShowResult(false);
  }, [question.id])


  return (
    <div className="w-full max-w-4xl bg-white shadow-xl rounded-xl overflow-hidden">
      {/* Header con progreso */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Pregunta {questionNumber} de {totalQuestions}</h2>
          <div className="text-sm bg-white/20 px-3 py-1 rounded-full">
            {Math.round((questionNumber / totalQuestions) * 100)}% completado
          </div>
        </div>
        
        {/* Barra de progreso */}
        <div className="w-full bg-white/20 rounded-full h-2">
          <div 
            className="bg-white h-2 rounded-full transition-all duration-300"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Pregunta */}
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-gray-800 text-center mb-6 leading-relaxed">
          {question.question_text}
        </h3>

        {/* Opciones */}
        <TestOptions 
          onAnswer={handleAnswer} 
          choices={question.choices} 
          isDisabled={selectedAnswer !== undefined}
          selectedAnswer={selectedAnswer}
          correctAnswer={showResult ? question.choices.find(c => c.is_correct)?.id : undefined}
        />

        {/* Resultado */}
        {showResult && (
          <div className="mt-6 text-center">
            {isCorrect !== null ? (
              // Pregunta académica - mostrar correcto/incorrecto
              <div className={`inline-flex items-center px-4 py-2 rounded-lg font-semibold ${
                isCorrect 
                  ? 'bg-green-100 text-green-800 border border-green-200' 
                  : 'bg-red-100 text-red-800 border border-red-200'
              }`}>
                {isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto'}
              </div>
            ) : (
              // Pregunta vocacional - mostrar mensaje neutral
              <div className="inline-flex items-center px-4 py-2 rounded-lg font-semibold bg-blue-100 text-blue-800 border border-blue-200">
                📝 Respuesta registrada
              </div>
            )}
          </div>
        )}

        {/* Botón siguiente */}
        {showResult && (
          <div className="mt-6 text-center">
            <button
              onClick={handleNextQuestion}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              {questionNumber === totalQuestions ? '🏁 Finalizar Prueba' : 'Siguiente Pregunta →'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TestBoard