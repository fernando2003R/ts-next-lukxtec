"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Area = "arts" | "education" | "social" | "engineering" | "health" | "business";

type Question = {
  id: number;
  text: string;
  area: Area;
};

const QUESTIONS: Question[] = [
  { id: 1, text: "Disfruto crear contenido visual, dibujar o diseñar.", area: "arts" },
  { id: 2, text: "Me gusta enseñar o explicar temas a otras personas.", area: "education" },
  { id: 3, text: "Me motiva ayudar a personas y comprender sus emociones.", area: "social" },
  { id: 4, text: "Me intriga cómo funcionan las cosas y resolver problemas técnicos.", area: "engineering" },
  { id: 5, text: "Me interesa el bienestar humano y temas de salud.", area: "health" },
  { id: 6, text: "Me atrae liderar proyectos y tomar decisiones estratégicas.", area: "business" },
  { id: 7, text: "Prefiero actividades artísticas como música, cine o fotografía.", area: "arts" },
  { id: 8, text: "Disfruto preparar materiales educativos y guiar el aprendizaje.", area: "education" },
  { id: 9, text: "Me gusta participar en proyectos comunitarios o sociales.", area: "social" },
  { id: 10, text: "Me gustan los retos de lógica, construir o programar.", area: "engineering" },
  { id: 11, text: "Me interesa investigar sobre temas de biología o medicina.", area: "health" },
  { id: 12, text: "Me apasiona analizar datos y optimizar procesos.", area: "business" },
];

const LikertOptions = [
  { value: 1, label: "Totalmente en desacuerdo" },
  { value: 2, label: "En desacuerdo" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "De acuerdo" },
  { value: 5, label: "Totalmente de acuerdo" },
];

export default function PsychologicalTestPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);

  const setAnswer = (id: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const computeProfile = () => {
    const areaScores: Record<Area, number> = {
      arts: 0,
      education: 0,
      social: 0,
      engineering: 0,
      health: 0,
      business: 0,
    };

    QUESTIONS.forEach((q) => {
      const v = answers[q.id] ?? 0;
      areaScores[q.area] += v; // suma tipo Likert
    });

    // ordenar áreas por puntaje
    const ranked = Object.entries(areaScores)
      .sort((a, b) => b[1] - a[1])
      .map(([area, score]) => ({ area: area as Area, score }));

    return { areaScores, ranked, topAreas: ranked.slice(0, 2).map((r) => r.area) };
  };

  const onSubmit = () => {
    if (Object.keys(answers).length < QUESTIONS.length) {
      alert("Por favor responde todas las preguntas.");
      return;
    }
    setSubmitting(true);
    const profile = computeProfile();

    // Persistir para el segundo test
    if (typeof window !== "undefined") {
      localStorage.setItem("lukxtec_psico_profile", JSON.stringify(profile));
    }

    router.push("/test/orientacion");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-24 pb-10">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Test Psicológico de Preferencias</h1>
        <p className="text-gray-600 mb-6">Responde honestamente. Usaremos tus gustos para personalizar el test de orientación vocacional.</p>

        <div className="space-y-5">
          {QUESTIONS.map((q) => (
            <div key={q.id} className="p-4 rounded-lg border bg-gray-50">
              <p className="font-medium text-gray-800 mb-3">{q.text}</p>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {LikertOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setAnswer(q.id, opt.value)}
                    className={`px-3 py-2 rounded-md text-sm border transition ${
                      answers[q.id] === opt.value
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onSubmit}
            disabled={submitting}
            className="inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2 text-white font-semibold shadow hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50"
          >
            {submitting ? "Procesando..." : "Continuar al Test Vocacional"}
          </button>
        </div>
      </div>
    </div>
  );
}