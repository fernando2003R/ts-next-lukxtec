import React, { useState } from 'react'
import { Choice } from '../../interfaces/FormInterface';

interface Props {
  choices: Choice[],
  onAnswer: (option: number) => void;
  isDisabled: boolean;
  selectedAnswer?: number;
  correctAnswer?: number;
}

const TestOptions: React.FC<Props> = ({ onAnswer, choices, isDisabled, selectedAnswer, correctAnswer }) => {
  const options = [
    { id: 1, text: "Opción A", color: "bg-red-500", hoverColor: "hover:bg-red-600" },
    { id: 2, text: "Opción B", color: "bg-blue-500", hoverColor: "hover:bg-blue-600" },
    { id: 3, text: "Opción C", color: "bg-yellow-500", hoverColor: "hover:bg-yellow-600" },
    { id: 4, text: "Opción D", color: "bg-green-500", hoverColor: "hover:bg-green-600" },
  ];

  const getButtonStyle = (choice: Choice, index: number) => {
    // Si ya se respondió, mostrar feedback
    if (selectedAnswer !== undefined && correctAnswer !== undefined) {
      if (choice.id === correctAnswer) {
        return 'bg-green-500 border-4 border-green-300'; // Respuesta correcta
      } else if (choice.id === selectedAnswer) {
        return 'bg-red-500 border-4 border-red-300'; // Respuesta incorrecta seleccionada
      } else {
        return 'bg-gray-400'; // Otras opciones
      }
    }
    
    // Estado normal
    if (isDisabled) {
      return 'bg-gray-300 cursor-not-allowed';
    }
    
    return `${options[index]?.color || 'bg-gray-500'} ${options[index]?.hoverColor || 'hover:bg-gray-600'}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"> 
      {choices.map((choice, index) => (
        <button
          key={choice.id}
          onClick={() => !isDisabled && onAnswer(choice.id)}
          className={`
            flex items-center justify-center text-white text-lg font-bold p-6 rounded-xl 
            transition-all duration-300 transform hover:scale-105 shadow-lg
            ${getButtonStyle(choice, index)}
            ${!isDisabled ? 'cursor-pointer' : 'cursor-not-allowed'}
          `}
          disabled={isDisabled}
        >
          <div className="text-center">
            <div className="text-sm opacity-75 mb-1">
              {String.fromCharCode(65 + index)} {/* A, B, C, D */}
            </div>
            <div className="leading-tight">
              {choice.choice_text}
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}

export default TestOptions