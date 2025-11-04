'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CrearPlanProfesional() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nombrePlan: '',
    carreraProfesional: '',
    nivelExperiencia: '',
    areaInteres: '',
    empresaObjetivo: '',
    salarioObjetivo: '',
    fechaInicio: '',
    fechaObjetivo: '',
    habilidadesActuales: '',
    habilidadesDesarrollar: '',
    certificacionesObjetivo: '',
    metasCortoplazo: '',
    metasLargoplazo: '',
    presupuestoFormacion: '',
    tiempoDisponible: '',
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
    console.log('Plan profesional creado:', formData)
    alert('¡Plan profesional creado exitosamente!')
    router.push('/plan-de-trabajo')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Crear Plan Profesional
            </h1>
            <p className="text-gray-600">
              Diseña tu carrera profesional con objetivos claros y estrategias efectivas
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Información básica */}
            <div className="bg-indigo-50 p-6 rounded-lg">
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Ej: Plan Desarrollador Full Stack 2024"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Carrera Profesional
                  </label>
                  <input
                    type="text"
                    name="carreraProfesional"
                    value={formData.carreraProfesional}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Ej: Desarrollador de Software"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nivel de Experiencia
                  </label>
                  <select
                    name="nivelExperiencia"
                    value={formData.nivelExperiencia}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  >
                    <option value="">Seleccionar nivel</option>
                    <option value="sin-experiencia">Sin experiencia</option>
                    <option value="junior">Junior (0-2 años)</option>
                    <option value="mid-level">Mid-level (2-5 años)</option>
                    <option value="senior">Senior (5+ años)</option>
                    <option value="lead">Lead/Manager</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Área de Interés
                  </label>
                  <select
                    name="areaInteres"
                    value={formData.areaInteres}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  >
                    <option value="">Seleccionar área</option>
                    <option value="tecnologia">Tecnología</option>
                    <option value="marketing">Marketing</option>
                    <option value="finanzas">Finanzas</option>
                    <option value="salud">Salud</option>
                    <option value="educacion">Educación</option>
                    <option value="ingenieria">Ingeniería</option>
                    <option value="diseno">Diseño</option>
                    <option value="ventas">Ventas</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Objetivos profesionales */}
            <div className="bg-emerald-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Objetivos Profesionales
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Empresa Objetivo
                  </label>
                  <input
                    type="text"
                    name="empresaObjetivo"
                    value={formData.empresaObjetivo}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="Ej: Google, Microsoft, Startup local"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Salario Objetivo (COP)
                  </label>
                  <input
                    type="number"
                    name="salarioObjetivo"
                    value={formData.salarioObjetivo}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="Ej: 5000000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha de Inicio
                  </label>
                  <input
                    type="date"
                    name="fechaInicio"
                    value={formData.fechaInicio}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Desarrollo de habilidades */}
            <div className="bg-orange-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Desarrollo de Habilidades
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Habilidades Actuales
                  </label>
                  <textarea
                    name="habilidadesActuales"
                    value={formData.habilidadesActuales}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Describe las habilidades que ya posees..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Habilidades a Desarrollar
                  </label>
                  <textarea
                    name="habilidadesDesarrollar"
                    value={formData.habilidadesDesarrollar}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Describe las habilidades que necesitas desarrollar..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Certificaciones Objetivo
                  </label>
                  <input
                    type="text"
                    name="certificacionesObjetivo"
                    value={formData.certificacionesObjetivo}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Ej: AWS, Google Cloud, PMP, etc."
                  />
                </div>
              </div>
            </div>

            {/* Planificación y recursos */}
            <div className="bg-pink-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Planificación y Recursos
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Presupuesto para Formación
                  </label>
                  <input
                    type="number"
                    name="presupuestoFormacion"
                    value={formData.presupuestoFormacion}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Ej: 2000000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tiempo Disponible Semanal
                  </label>
                  <select
                    name="tiempoDisponible"
                    value={formData.tiempoDisponible}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    required
                  >
                    <option value="">Seleccionar tiempo</option>
                    <option value="5-10">5-10 horas</option>
                    <option value="10-20">10-20 horas</option>
                    <option value="20-30">20-30 horas</option>
                    <option value="30+">30+ horas</option>
                  </select>
                </div>
              </div>
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Metas a Corto Plazo (3-6 meses)
                  </label>
                  <textarea
                    name="metasCortoplazo"
                    value={formData.metasCortoplazo}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Describe tus objetivos profesionales a corto plazo..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Metas a Largo Plazo (1-3 años)
                  </label>
                  <textarea
                    name="metasLargoplazo"
                    value={formData.metasLargoplazo}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Describe tus objetivos profesionales a largo plazo..."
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Cualquier información adicional relevante..."
                  />
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200"
              >
                Crear Plan Profesional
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