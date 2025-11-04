import React from 'react'
import Link from 'next/link'

const PuntajeIcfesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Puntaje ICFES
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce todo sobre los puntajes ICFES y cómo influyen en tu ingreso a la universidad
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* What is ICFES */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              ¿Qué es el ICFES?
            </h2>
            <p className="text-gray-700 mb-4">
              El Instituto Colombiano para la Evaluación de la Educación (ICFES) es la entidad encargada de evaluar la educación en Colombia a través de las pruebas Saber 11°.
            </p>
            <p className="text-gray-700 mb-4">
              Estas pruebas miden las competencias desarrolladas por los estudiantes durante su educación media y son fundamentales para el acceso a la educación superior.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Áreas evaluadas:</h3>
              <ul className="text-blue-800 space-y-1">
                <li>• Lectura Crítica</li>
                <li>• Matemáticas</li>
                <li>• Ciencias Naturales</li>
                <li>• Sociales y Ciudadanas</li>
                <li>• Inglés</li>
              </ul>
            </div>
          </div>

          {/* Score Ranges */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Rangos de Puntaje
            </h2>
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold text-green-700">Excelente</h3>
                <p className="text-gray-600">400 - 500 puntos</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-semibold text-blue-700">Muy Bueno</h3>
                <p className="text-gray-600">350 - 399 puntos</p>
              </div>
              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-semibold text-yellow-700">Bueno</h3>
                <p className="text-gray-600">300 - 349 puntos</p>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="font-semibold text-orange-700">Regular</h3>
                <p className="text-gray-600">250 - 299 puntos</p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-semibold text-red-700">Bajo</h3>
                <p className="text-gray-600">0 - 249 puntos</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Consejos para Mejorar tu Puntaje
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Estudia Regularmente</h3>
              <p className="text-gray-600 text-sm">Dedica tiempo diario al estudio y repaso de todas las materias</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📝</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Practica con Simulacros</h3>
              <p className="text-gray-600 text-sm">Realiza pruebas de práctica para familiarizarte con el formato</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Gestiona tu Tiempo</h3>
              <p className="text-gray-600 text-sm">Aprende a distribuir el tiempo efectivamente durante la prueba</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">
            ¿Listo para Encontrar tu Universidad?
          </h2>
          <p className="text-lg mb-6">
            Descubre las mejores universidades y programas académicos según tu puntaje ICFES
          </p>
          <Link 
            href="/explorar-universidades"
            className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition duration-300"
          >
            Explorar Universidades
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PuntajeIcfesPage