"use client";

import { useEffect, useState } from "react";
import { analyzeVocationalProfile } from "@/services/careerRecommendationService";
import { TestResultsService } from "@/services/testResultsService";

// Definición de preguntas vocacionales (IDs 18-27) con opciones mapeadas a los IDs
// usados en vocationalResponseMapping del careerRecommendationService
const VOCATIONAL_QUESTIONS = [
  {
    id: 18,
    text: "¿Qué tipo de actividades disfrutas más en tu tiempo libre?",
    options: [
      { id: 69, label: "Crear contenido digital, videos o diseños" },
      { id: 70, label: "Leer sobre temas que me apasionan" },
      { id: 71, label: "Hacer experimentos o proyectos prácticos" },
      { id: 72, label: "Ayudar a otros con sus problemas" },
    ],
  },
  {
    id: 19,
    text: "¿Cuál de estas situaciones te emociona más?",
    options: [
      { id: 73, label: "Descubrir cómo funciona algo nuevo" },
      { id: 74, label: "Liderar un proyecto en equipo" },
      { id: 75, label: "Expresar mis ideas de forma creativa" },
      { id: 76, label: "Resolver un problema complejo" },
    ],
  },
  {
    id: 20,
    text: "¿En qué ambiente te sientes más cómodo trabajando?",
    options: [
      { id: 77, label: "En un laboratorio o taller técnico" },
      { id: 78, label: "En una oficina colaborativa con equipos" },
      { id: 79, label: "Al aire libre o en contacto con la naturaleza" },
      { id: 80, label: "En un estudio creativo o espacio artístico" },
    ],
  },
  {
    id: 21,
    text: "¿Qué te gustaría lograr con tu carrera profesional?",
    options: [
      { id: 81, label: "Innovar y crear tecnologías que cambien el mundo" },
      { id: 82, label: "Ayudar a mejorar la vida de las personas" },
      { id: 83, label: "Generar impacto social y cultural positivo" },
      { id: 84, label: "Construir empresas exitosas y generar empleo" },
    ],
  },
  {
    id: 22,
    text: "¿Cuál de estos temas te resulta más fascinante?",
    options: [
      { id: 85, label: "Cómo funciona el cerebro humano" },
      { id: 86, label: "El impacto de la tecnología en la sociedad" },
      { id: 87, label: "Los misterios del universo y el espacio" },
      { id: 88, label: "Las culturas y tradiciones del mundo" },
    ],
  },
  {
    id: 23,
    text: "¿Cómo prefieres aprender cosas nuevas?",
    options: [
      { id: 89, label: "Experimentando y practicando directamente" },
      { id: 90, label: "Leyendo y investigando a fondo" },
      { id: 91, label: "Discutiendo con otros y compartiendo ideas" },
      { id: 92, label: "Viendo ejemplos visuales y demostraciones" },
    ],
  },
  {
    id: 24,
    text: "¿Qué tipo de problemas te gusta resolver?",
    options: [
      { id: 93, label: "Problemas técnicos y de ingeniería" },
      { id: 94, label: "Conflictos entre personas o grupos" },
      { id: 95, label: "Desafíos creativos y de diseño" },
      { id: 96, label: "Problemas de salud y bienestar" },
    ],
  },
  {
    id: 25,
    text: "¿Cuál de estas actividades te genera más satisfacción?",
    options: [
      { id: 97, label: "Enseñar algo nuevo a alguien" },
      { id: 98, label: "Crear algo hermoso o funcional" },
      { id: 99, label: "Analizar datos y encontrar patrones" },
      { id: 100, label: "Organizar eventos o proyectos" },
    ],
  },
  {
    id: 26,
    text: "¿En qué tipo de proyecto te gustaría participar?",
    options: [
      { id: 101, label: "Desarrollar una app que solucione un problema social" },
      { id: 102, label: "Investigar una cura para una enfermedad" },
      { id: 103, label: "Crear una campaña para concientizar sobre el medio ambiente" },
      { id: 104, label: "Diseñar espacios que mejoren la calidad de vida" },
    ],
  },
  {
    id: 27,
    text: "¿Qué valoras más en una carrera profesional?",
    options: [
      { id: 105, label: "La estabilidad económica y el prestigio" },
      { id: 106, label: "La posibilidad de hacer una diferencia" },
      { id: 107, label: "La libertad creativa y la flexibilidad" },
      { id: 108, label: "El crecimiento personal y profesional continuo" },
    ],
  },
];

export default function VocationalTestPage() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [profile, setProfile] = useState<{ topAreas: string[] } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const raw = localStorage.getItem("lukxtec_psico_profile");
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          setProfile({ topAreas: parsed.topAreas || [] });
        } catch {}
      }
    }
  }, []);

  const selectAnswer = (qid: number, optId: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qid]: optId }));
  };

  const onSubmit = () => {
    if (Object.keys(selectedAnswers).length < VOCATIONAL_QUESTIONS.length) {
      alert("Responde todas las preguntas del test de orientación.");
      return;
    }
    setSubmitting(true);

    try {
      if (typeof window !== "undefined") {
        localStorage.setItem("lukxtec_orientacion_answers", JSON.stringify(selectedAnswers));
      }
    } catch {}

    // Continuar al test de materias
    window.location.href = "/test/materias";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-24 pb-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Test de Orientación Vocacional</h1>
        <p className="text-gray-600 mb-6">Usamos tus gustos del test psicológico para personalizar este test.</p>

        {profile && profile.topAreas.length > 0 && (
          <div className="mb-6 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <p className="text-indigo-800 font-semibold">Tus áreas de interés</p>
            <p className="text-indigo-700 text-sm">{profile.topAreas.join(", ")}</p>
          </div>
        )}

        {!result && (
          <div className="space-y-5">
            {VOCATIONAL_QUESTIONS.map((q) => (
              <div key={q.id} className="p-4 rounded-lg border bg-gray-50">
                <p className="font-medium text-gray-800 mb-3">{q.text}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => selectAnswer(q.id, opt.id)}
                      className={`px-3 py-2 rounded-md text-sm border transition ${
                        selectedAnswers[q.id] === opt.id
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-6 flex justify-end">
              <button
                onClick={onSubmit}
                disabled={submitting}
                className="inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2 text-white font-semibold shadow hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50"
              >
                {submitting ? "Analizando..." : "Ver recomendaciones"}
              </button>
            </div>
          </div>
        )}

        {result && (
          <div className="mt-4">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Carreras recomendadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.recommendedCareers.map((c: any, idx: number) => (
                <div key={idx} className="p-4 rounded-lg border bg-gray-50">
                  <p className="font-semibold text-gray-800">{c.name}</p>
                  <p className="text-gray-600 text-sm mt-1">{c.description}</p>
                  {c.majors && (
                    <p className="text-gray-700 text-sm mt-2">Programas: {c.majors.join(", ")}</p>
                  )}
                  <p className="text-indigo-700 text-sm mt-2">Compatibilidad: {c.matchPercentage}%</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}