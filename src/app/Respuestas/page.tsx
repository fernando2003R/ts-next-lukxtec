'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { TestResultsService, type TestResult } from '@/services/testResultsService'

const RespuestasPage = () => {
  const [filtroTipo, setFiltroTipo] = useState<string>('Todos')
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [expandedResult, setExpandedResult] = useState<string | null>(null)

  // Cargar resultados del localStorage
  useEffect(() => {
    try {
      const results = TestResultsService.getTestResults()
      setTestResults(results)
    } catch (error) {
      console.error('Error al cargar resultados:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const respuestasFiltradas = filtroTipo === 'Todos' 
    ? testResults 
    : testResults.filter(respuesta => respuesta.tipo === filtroTipo)

  const tiposTest = ['Todos', 'Test Vocacional Integral', 'Test ICFES', 'Test de Personalidad']

  // Función para eliminar un resultado
  const handleDeleteResult = (id: string) => {
    try {
      TestResultsService.deleteTestResult(id)
      const updatedResults = TestResultsService.getTestResults()
      setTestResults(updatedResults)
    } catch (error) {
      console.error('Error al eliminar resultado:', error)
    }
  }

  // Función para alternar detalles expandidos
  const toggleExpandedResult = (id: string) => {
    setExpandedResult(expandedResult === id ? null : id)
  }

  // Obtener estadísticas
  const statistics = TestResultsService.getStatistics()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">Cargando tus resultados</h2>
          <p className="text-gray-600 mt-2">Obteniendo tus respuestas guardadas...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-8">
      {/* Botón de navegación al inicio */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Mis Respuestas y Resultados
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Revisa todos tus resultados de tests y encuentra las mejores recomendaciones para tu futuro académico
          </p>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-center">
            <label className="text-sm font-medium text-gray-700">
              Filtrar por tipo:
            </label>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {tiposTest.map(tipo => (
                <option key={tipo} value={tipo}>{tipo}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {statistics.totalTests}
            </div>
            <div className="text-gray-600">Tests Completados</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {statistics.averageScore}
            </div>
            <div className="text-gray-600">Puntaje Promedio</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {statistics.totalRecommendations}
            </div>
            <div className="text-gray-600">Recomendaciones</div>
          </div>
        </div>

        {/* Lista de respuestas */}
        <div className="space-y-6">
          {respuestasFiltradas.map((respuesta) => (
            <div key={respuesta.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {respuesta.tipo}
                  </h3>
                  <p className="text-gray-600">
                    Realizado el {new Date(respuesta.fecha).toLocaleDateString('es-ES')}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">
                    {respuesta.puntaje}
                  </div>
                  <div className="text-sm text-gray-600">
                    {respuesta.tipo === 'Test ICFES' ? 'Puntaje' : 'Puntos'}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Resultado:</h4>
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-medium text-blue-900 mb-2">
                    {respuesta.resultado}
                  </div>
                  <p className="text-blue-800">
                    {respuesta.descripcion}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Recomendaciones:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {respuesta.recomendaciones.map((recomendacion, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-800">{recomendacion}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detalles expandidos */}
              {expandedResult === respuesta.id && respuesta.detalles && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h5 className="font-semibold text-gray-900 mb-3">Detalles del Test:</h5>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Total de preguntas:</span> {respuesta.detalles.totalQuestions}
                    </div>
                    <div>
                      <span className="font-medium">Respuestas correctas:</span> {respuesta.detalles.correctAnswers}
                    </div>
                  </div>
                  
                  {respuesta.detalles.subjectScores && (
                    <div className="mt-3">
                      <h6 className="font-medium text-gray-800 mb-2">Puntajes por materia:</h6>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                        {Object.entries(respuesta.detalles.subjectScores).map(([subject, score]) => (
                          <div key={subject} className="bg-white p-2 rounded">
                            <span className="capitalize">{subject}:</span> <span className="font-medium">{score}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <button 
                    onClick={() => toggleExpandedResult(respuesta.id)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    {expandedResult === respuesta.id ? 'Ocultar detalles' : 'Ver detalles completos'}
                  </button>
                  <div className="space-x-2">
                    <button className="text-gray-600 hover:text-gray-800 text-sm">
                      Descargar PDF
                    </button>
                    <button 
                      onClick={() => handleDeleteResult(respuesta.id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {respuestasFiltradas.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No hay resultados
            </h3>
            <p className="text-gray-600 mb-6">
              No tienes tests completados de este tipo aún.
            </p>
            <Link 
              href="/test"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Realizar un Test
            </Link>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">
            ¿Quieres más recomendaciones personalizadas?
          </h2>
          <p className="text-lg mb-6">
            Realiza más tests para obtener recomendaciones más precisas sobre tu futuro académico
          </p>
          <div className="space-x-4">
            <Link 
              href="/test"
              className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition duration-300"
            >
              Realizar Test
            </Link>
            <Link 
              href="/explorar-universidades"
              className="inline-block border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition duration-300"
            >
              Explorar Universidades
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RespuestasPage