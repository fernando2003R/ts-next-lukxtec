'use client'
import React, { useState } from 'react'
import Link from 'next/link'

const PlanDeTrabajoPage = () => {
  const [planActivo, setPlanActivo] = useState<string>('academico')

  // Datos de ejemplo para planes de trabajo
  const planesAcademicos = [
    {
      id: 1,
      titulo: 'Plan de Preparación ICFES',
      descripcion: 'Estrategia completa para mejorar tu puntaje en las pruebas ICFES',
      duracion: '3 meses',
      progreso: 65,
      tareas: [
        { nombre: 'Matemáticas - Álgebra básica', completada: true },
        { nombre: 'Lectura crítica - Comprensión textual', completada: true },
        { nombre: 'Ciencias naturales - Física', completada: false },
        { nombre: 'Inglés - Gramática avanzada', completada: false }
      ]
    },
    {
      id: 2,
      titulo: 'Plan de Exploración Universitaria',
      descripcion: 'Investigación y análisis de universidades y carreras de interés',
      duracion: '2 meses',
      progreso: 40,
      tareas: [
        { nombre: 'Investigar 5 universidades objetivo', completada: true },
        { nombre: 'Comparar programas académicos', completada: false },
        { nombre: 'Visitar campus universitarios', completada: false },
        { nombre: 'Hablar con estudiantes actuales', completada: false }
      ]
    }
  ]

  const planesProfesionales = [
    {
      id: 3,
      titulo: 'Desarrollo de Habilidades Técnicas',
      descripcion: 'Fortalecimiento de competencias específicas para tu carrera',
      duracion: '6 meses',
      progreso: 30,
      tareas: [
        { nombre: 'Curso de programación básica', completada: true },
        { nombre: 'Certificación en Microsoft Office', completada: false },
        { nombre: 'Taller de comunicación efectiva', completada: false },
        { nombre: 'Proyecto personal de portafolio', completada: false }
      ]
    },
    {
      id: 4,
      titulo: 'Plan de Networking Profesional',
      descripcion: 'Construcción de red de contactos profesionales',
      duracion: '4 meses',
      progreso: 20,
      tareas: [
        { nombre: 'Crear perfil en LinkedIn', completada: true },
        { nombre: 'Asistir a 3 eventos de networking', completada: false },
        { nombre: 'Conectar con 20 profesionales', completada: false },
        { nombre: 'Participar en grupos profesionales', completada: false }
      ]
    }
  ]

  const planesActuales = planActivo === 'academico' ? planesAcademicos : planesProfesionales

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Plan de Trabajo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Organiza y planifica tu camino hacia el éxito académico y profesional
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setPlanActivo('academico')}
              className={`px-6 py-3 rounded-md font-medium transition duration-300 ${
                planActivo === 'academico'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Planes Académicos
            </button>
            <button
              onClick={() => setPlanActivo('profesional')}
              className={`px-6 py-3 rounded-md font-medium transition duration-300 ${
                planActivo === 'profesional'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Planes Profesionales
            </button>
          </div>
        </div>

        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {planesActuales.length}
            </div>
            <div className="text-gray-600">Planes Activos</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {Math.round(planesActuales.reduce((acc, plan) => acc + plan.progreso, 0) / planesActuales.length)}%
            </div>
            <div className="text-gray-600">Progreso Promedio</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {planesActuales.reduce((acc, plan) => acc + plan.tareas.length, 0)}
            </div>
            <div className="text-gray-600">Tareas Totales</div>
          </div>
        </div>

        {/* Lista de planes */}
        <div className="space-y-6">
          {planesActuales.map((plan) => (
            <div key={plan.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {plan.titulo}
                  </h3>
                  <p className="text-gray-600 mb-2">
                    {plan.descripcion}
                  </p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Duración: {plan.duracion}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">
                    {plan.progreso}%
                  </div>
                  <div className="text-sm text-gray-600">
                    Completado
                  </div>
                </div>
              </div>

              {/* Barra de progreso */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Progreso</span>
                  <span>{plan.progreso}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${plan.progreso}%` }}
                  ></div>
                </div>
              </div>

              {/* Lista de tareas */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Tareas:</h4>
                <div className="space-y-2">
                  {plan.tareas.map((tarea, index) => (
                    <div key={index} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={tarea.completada}
                        readOnly
                        className="h-4 w-4 text-blue-600 rounded border-gray-300 mr-3"
                      />
                      <span className={`${tarea.completada ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {tarea.nombre}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Editar plan
                  </button>
                  <button className="text-gray-600 hover:text-gray-800 text-sm">
                    Ver detalles
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA para crear nuevo plan */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">
            ¿Listo para crear un nuevo plan?
          </h2>
          <p className="text-lg mb-6">
            Organiza tus objetivos y alcanza tus metas académicas y profesionales
          </p>
          <div className="space-x-4">
            <Link 
              href="/plan-de-trabajo/crear-academico"
              className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition duration-300"
            >
              Crear Plan Académico
            </Link>
            <Link 
              href="/plan-de-trabajo/crear-profesional"
              className="inline-block border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition duration-300"
            >
              Crear Plan Profesional
            </Link>
          </div>
        </div>

        {/* Enlaces relacionados */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">Explora más herramientas para tu desarrollo:</p>
          <div className="space-x-4">
            <Link 
              href="/test"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Realizar Test Vocacional
            </Link>
            <span className="text-gray-400">•</span>
            <Link 
              href="/explorar-universidades"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Explorar Universidades
            </Link>
            <span className="text-gray-400">•</span>
            <Link 
              href="/Respuestas"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Ver Mis Resultados
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlanDeTrabajoPage