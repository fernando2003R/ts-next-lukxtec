'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CrearPlanAcademico() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nombrePlan: '',
    carreraDeseada: '',
    universidadObjetivo: '',
    fechaInicio: '',
    fechaObjetivo: '',
    nivelActual: '',
    materiasPrioritarias: '',
    metasCortoplazo: '',
    metasLargoplazo: '',
    horasEstudioDiario: '',
    presupuesto: '',
    observaciones: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí se implementaría la lógica para guardar el plan
    console.log('Plan académico creado:', formData)
    alert('¡Plan académico creado exitosamente!')
    router.push('/plan-de-trabajo')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Crear Plan Académico
            </h1>
            <p className="text-gray-600">
              Organiza tu camino hacia el éxito académico con un plan personalizado
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Información básica */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Información Básica
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre del Plan
                  </label>
                  <input
                    type="text"
                    name="nombrePlan"
                    value={formData.nombrePlan}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ej: Plan de Ingeniería 2024"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Carrera Deseada
                  </label>
                  <input
                    type="text"
                    name="carreraDeseada"
                    value={formData.carreraDeseada}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ej: Ingeniería de Sistemas"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Universidad Objetivo
                  </label>
                  <input
                    type="text"
                    name="universidadObjetivo"
                    value={formData.universidadObjetivo}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ej: Universidad Nacional"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nivel Académico Actual
                  </label>
                  <select
                    name="nivelActual"
                    value={formData.nivelActual}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Seleccionar nivel</option>
                    <option value="grado-9">Grado 9</option>
                    <option value="grado-10">Grado 10</option>
                    <option value="grado-11">Grado 11</option>
                    <option value="bachiller">Bachiller</option>
                    <option value="universitario">Universitario</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Cronograma */}
            <div className="bg-green-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Cronograma
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha de Inicio
                  </label>
                  <input
                    type="date"
                    name="fechaInicio"
                    value={formData.fechaInicio}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha Objetivo
                  </label>
                  <input
                    type="date"
                    name="fechaObjetivo"
                    value={formData.fechaObjetivo}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Horas de Estudio Diario
                  </label>
                  <select
                    name="horasEstudioDiario"
                    value={formData.horasEstudioDiario}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Seleccionar horas</option>
                    <option value="1-2">1-2 horas</option>
                    <option value="3-4">3-4 horas</option>
                    <option value="5-6">5-6 horas</option>
                    <option value="7+">7+ horas</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Presupuesto Mensual
                  </label>
                  <input
                    type="number"
                    name="presupuesto"
                    value={formData.presupuesto}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ej: 500000"
                  />
                </div>
              </div>
            </div>

            {/* Metas y Objetivos */}
            <div className="bg-purple-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Metas y Objetivos
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Materias Prioritarias
                  </label>
                  <input
                    type="text"
                    name="materiasPrioritarias"
                    value={formData.materiasPrioritarias}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ej: Matemáticas, Física, Química"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Metas a Corto Plazo (3-6 meses)
                  </label>
                  <textarea
                    name="metasCortoplazo"
                    value={formData.metasCortoplazo}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Describe tus objetivos a corto plazo..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Metas a Largo Plazo (1-2 años)
                  </label>
                  <textarea
                    name="metasLargoplazo"
                    value={formData.metasLargoplazo}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Describe tus objetivos a largo plazo..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Observaciones Adicionales
                  </label>
                  <textarea
                    name="observaciones"
                    value={formData.observaciones}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Cualquier información adicional relevante..."
                  />
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
              >
                Crear Plan Académico
              </button>
              <button
                type="button"
                onClick={() => router.push('/plan-de-trabajo')}
                className="flex-1 bg-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-400 transition duration-200"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}