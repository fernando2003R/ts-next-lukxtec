"use client";

import { useEffect, useMemo, useState } from "react";
import { analyzeVocationalProfile } from "@/services/careerRecommendationService";
import { TestResultsService } from "@/services/testResultsService";
import Link from "next/link";

// Pool de preguntas académicas con dificultad y IDs compatibles con careerRecommendationService
// Nota: Los IDs están alineados con subjectQuestionIds para cada materia
const QUESTION_POOL = [
  // Matemáticas
  { id: 101, subject: "matematicas", difficulty: "basico", text: "¿Cuál es el resultado de 2 + 2?", options: [ { label: "3", correct: false }, { label: "4", correct: true }, { label: "5", correct: false }, { label: "6", correct: false } ] },
  { id: 102, subject: "matematicas", difficulty: "basico", text: "Si f(x) = x^2, ¿cuánto vale f(3)?", options: [ { label: "6", correct: false }, { label: "9", correct: true }, { label: "12", correct: false }, { label: "3", correct: false } ] },
  { id: 103, subject: "matematicas", difficulty: "intermedio", text: "Deriva g(x)=3x^2", options: [ { label: "6x", correct: true }, { label: "3x", correct: false }, { label: "x^2", correct: false }, { label: "6x^2", correct: false } ] },
  { id: 104, subject: "matematicas", difficulty: "intermedio", text: "Resuelve: 3x + 5 = 17", options: [ { label: "x = 4", correct: true }, { label: "x = 3", correct: false }, { label: "x = 5", correct: false }, { label: "x = 2", correct: false } ] },
  { id: 105, subject: "matematicas", difficulty: "avanzado", text: "Límite: lim x->0 (sin x)/x", options: [ { label: "0", correct: false }, { label: "1", correct: true }, { label: "infinito", correct: false }, { label: "no existe", correct: false } ] },
  { id: 106, subject: "matematicas", difficulty: "avanzado", text: "Matriz 2x2 con determinante 0 es", options: [ { label: "singular", correct: true }, { label: "invertible", correct: false }, { label: "ortogonal", correct: false }, { label: "diagonalizable siempre", correct: false } ] },
  // Lenguaje
  { id: 107, subject: "lenguaje", difficulty: "basico", text: "Identifica el sinónimo de 'rápido'", options: [ { label: "lento", correct: false }, { label: "veloz", correct: true }, { label: "pausado", correct: false }, { label: "tranquilo", correct: false } ] },
  { id: 108, subject: "lenguaje", difficulty: "basico", text: "Selecciona la oración con buena ortografía", options: [ { label: "Hise la tarea temprano", correct: false }, { label: "Hice la tarea temprano", correct: true }, { label: "Hize la tarea temprano", correct: false }, { label: "Hico la tarea temprano", correct: false } ] },
  { id: 109, subject: "lenguaje", difficulty: "intermedio", text: "Elige el antónimo de 'preciso'", options: [ { label: "exacto", correct: false }, { label: "impreciso", correct: true }, { label: "concreto", correct: false }, { label: "acotado", correct: false } ] },
  { id: 110, subject: "lenguaje", difficulty: "intermedio", text: "¿Qué figura literaria compara usando 'como'?", options: [ { label: "metáfora", correct: false }, { label: "símil", correct: true }, { label: "hipérbole", correct: false }, { label: "ironía", correct: false } ] },
  { id: 111, subject: "lenguaje", difficulty: "avanzado", text: "Identifica el sujeto en: 'Corren los niños por el parque'", options: [ { label: "los niños", correct: true }, { label: "corren", correct: false }, { label: "por el parque", correct: false }, { label: "ninguno", correct: false } ] },
  { id: 112, subject: "lenguaje", difficulty: "avanzado", text: "Señala la oración correctamente puntuada", options: [ { label: "Llegó Juan pero María no.", correct: true }, { label: "Llegó Juan, pero María no", correct: false }, { label: "Llegó Juan pero, María no", correct: false }, { label: "Llegó Juan; pero María, no", correct: false } ] },
  // Ciencias
  { id: 113, subject: "ciencias", difficulty: "basico", text: "¿Cuál es el estado del agua a 100°C?", options: [ { label: "Sólido", correct: false }, { label: "Líquido", correct: false }, { label: "Gaseoso", correct: true }, { label: "Plasma", correct: false } ] },
  { id: 114, subject: "ciencias", difficulty: "basico", text: "¿Qué órgano bombea la sangre en el cuerpo?", options: [ { label: "Pulmones", correct: false }, { label: "Hígado", correct: false }, { label: "Corazón", correct: true }, { label: "Riñón", correct: false } ] },
  { id: 115, subject: "ciencias", difficulty: "intermedio", text: "¿Qué gas es esencial para la respiración celular?", options: [ { label: "CO2", correct: false }, { label: "O2", correct: true }, { label: "N2", correct: false }, { label: "H2", correct: false } ] },
  { id: 116, subject: "ciencias", difficulty: "intermedio", text: "Ley que explica F= m·a", options: [ { label: "1ª ley de Newton", correct: false }, { label: "2ª ley de Newton", correct: true }, { label: "3ª ley de Newton", correct: false }, { label: "Ley de Coulomb", correct: false } ] },
  { id: 117, subject: "ciencias", difficulty: "avanzado", text: "pH=7 indica una solución", options: [ { label: "ácida", correct: false }, { label: "básica", correct: false }, { label: "neutra", correct: true }, { label: "salina", correct: false } ] },
  { id: 118, subject: "ciencias", difficulty: "avanzado", text: "Molécula portadora de energía química en la célula", options: [ { label: "ADN", correct: false }, { label: "ATP", correct: true }, { label: "ARN", correct: false }, { label: "Glucosa", correct: false } ] },
  // Sociales
  { id: 121, subject: "sociales", difficulty: "basico", text: "¿Qué sistema político permite votar al pueblo?", options: [ { label: "Monarquía absoluta", correct: false }, { label: "Dictadura", correct: false }, { label: "Democracia", correct: true }, { label: "Oligarquía", correct: false } ] },
  { id: 122, subject: "sociales", difficulty: "basico", text: "Documento que establece leyes básicas de un país", options: [ { label: "Tratado", correct: false }, { label: "Constitución", correct: true }, { label: "Decreto", correct: false }, { label: "Código civil", correct: false } ] },
  { id: 123, subject: "sociales", difficulty: "intermedio", text: "Sistema económico basado en propiedad privada y mercado", options: [ { label: "Socialismo", correct: false }, { label: "Capitalismo", correct: true }, { label: "Feudalismo", correct: false }, { label: "Mercantilismo", correct: false } ] },
  { id: 124, subject: "sociales", difficulty: "intermedio", text: "Poder del Estado que crea leyes", options: [ { label: "Ejecutivo", correct: false }, { label: "Legislativo", correct: true }, { label: "Judicial", correct: false }, { label: "Electoral", correct: false } ] },
  { id: 125, subject: "sociales", difficulty: "avanzado", text: "Organización internacional creada tras la II Guerra Mundial", options: [ { label: "OTAN", correct: false }, { label: "ONU", correct: true }, { label: "UE", correct: false }, { label: "OEA", correct: false } ] },
  { id: 126, subject: "sociales", difficulty: "avanzado", text: "Teoría que explica movilidad social por méritos", options: [ { label: "Determinismo", correct: false }, { label: "Meritocracia", correct: true }, { label: "Materialismo", correct: false }, { label: "Funcionalismo", correct: false } ] },
  // Inglés
  { id: 127, subject: "ingles", difficulty: "basico", text: "Choose the correct verb form: She ___ to school every day.", options: [ { label: "go", correct: false }, { label: "goes", correct: true }, { label: "going", correct: false }, { label: "gone", correct: false } ] },
  { id: 128, subject: "ingles", difficulty: "basico", text: "Translate: 'libro'", options: [ { label: "pen", correct: false }, { label: "book", correct: true }, { label: "notebook", correct: false }, { label: "letter", correct: false } ] },
  { id: 129, subject: "ingles", difficulty: "intermedio", text: "Complete: They have ___ the task already.", options: [ { label: "do", correct: false }, { label: "did", correct: false }, { label: "done", correct: true }, { label: "doing", correct: false } ] },
  { id: 130, subject: "ingles", difficulty: "intermedio", text: "Choose the correct preposition: He is afraid ___ spiders.", options: [ { label: "of", correct: true }, { label: "to", correct: false }, { label: "for", correct: false }, { label: "at", correct: false } ] },
  { id: 131, subject: "ingles", difficulty: "avanzado", text: "Select the correct sentence (present perfect)", options: [ { label: "I have went", correct: false }, { label: "I have gone", correct: true }, { label: "I gone have", correct: false }, { label: "I have going", correct: false } ] },
  { id: 132, subject: "ingles", difficulty: "avanzado", text: "Choose the correct conditional: If I ___ money, I would travel.", options: [ { label: "have", correct: false }, { label: "had", correct: true }, { label: "has", correct: false }, { label: "having", correct: false } ] },
];

const areaToSubjects: Record<string, string[]> = {
  engineering: ["matematicas", "ciencias"],
  health: ["ciencias"],
  business: ["matematicas", "ingles"],
  arts: ["lenguaje", "ingles"],
  education: ["lenguaje"],
  social: ["sociales", "lenguaje"],
};

export default function AcademicSubjectsTestPage() {
  const [answers, setAnswers] = useState<Record<number, number>>({}); // qid -> option index
  const [vocationalAnswers, setVocationalAnswers] = useState<Record<number, number>>({});
  const [profile, setProfile] = useState<{ topAreas: string[] } | null>(null);
  const [difficulty, setDifficulty] = useState<"basico" | "intermedio" | "avanzado">("intermedio");
  const [result, setResult] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("lukxtec_orientacion_answers");
        if (raw) setVocationalAnswers(JSON.parse(raw));
      } catch {}
      try {
        const rawP = localStorage.getItem("lukxtec_psico_profile");
        if (rawP) {
          const parsed = JSON.parse(rawP);
          setProfile({ topAreas: parsed.topAreas || [] });
        }
      } catch {}
    }
  }, []);

  const displayQuestions = useMemo(() => {
    // Determinar cuántas preguntas por materia según dificultad y áreas top
    const topSubjects = new Set<string>();
    (profile?.topAreas || []).forEach((area) => {
      (areaToSubjects[area] || []).forEach((s) => topSubjects.add(s));
    });

    const bySubject: Record<string, any[]> = {};
    QUESTION_POOL.forEach((q) => {
      bySubject[q.subject] = bySubject[q.subject] || [];
      bySubject[q.subject].push(q);
    });

    const pick = (subject: string, count: number) => {
      // Filtrar por dificultad
      let pool = bySubject[subject] || [];
      const order = { basico: 0, intermedio: 1, avanzado: 2 } as const;
      pool = pool
        .filter((q) => {
          if (difficulty === "basico") return q.difficulty === "basico";
          if (difficulty === "intermedio") return q.difficulty !== "avanzado"; // básico + intermedio
          return true; // avanzado: todas
        })
        .sort((a, b) => a.id - b.id);
      return pool.slice(0, Math.min(count, pool.length));
    };

    const subjects = ["matematicas", "lenguaje", "ciencias", "sociales", "ingles"];
    const questions: any[] = [];

    subjects.forEach((s) => {
      const isTop = topSubjects.has(s);
      let count = 2; // base
      if (difficulty === "intermedio") count = isTop ? 4 : 2;
      if (difficulty === "avanzado") count = isTop ? 6 : 3;
      questions.push(...pick(s, count));
    });

    return questions;
  }, [profile, difficulty]);

  const selectAnswer = (qid: number, optIndex: number) => {
    setAnswers((prev) => ({ ...prev, [qid]: optIndex }));
  };

  const onSubmit = () => {
    if (Object.keys(answers).length < displayQuestions.length) {
      alert("Responde todas las preguntas de materias.");
      return;
    }
    setSubmitting(true);

    // Transformar respuestas académicas al formato esperado
    const academicQuestions = displayQuestions.map((q) => {
      const optIdx = answers[q.id];
      const chosen = q.options[optIdx];
      return { id: q.id, isCorrect: !!chosen?.correct };
    });

    // Transformar respuestas vocacionales guardadas
    const vocationalQuestions = Object.entries(vocationalAnswers).map(([qid, optId]) => ({
      id: Number(qid),
      selectedAnswer: Number(optId),
    }));

    const combinedQuestions = [...academicQuestions, ...vocationalQuestions];
    const selectedSubjects = ["matematicas", "lenguaje", "ciencias", "sociales", "ingles", "vocacional"];

    const analysis = analyzeVocationalProfile(combinedQuestions, selectedSubjects);
    setResult(analysis);

    try {
      TestResultsService.saveTestResult({
        tipo: "Test Académico + Vocacional",
        puntaje: analysis.correctAnswers || 0,
        resultado: analysis.recommendedCareers?.[0]?.name || "Perfil en construcción",
        descripcion: analysis.personalizedAdvice,
        recomendaciones: analysis.recommendedCareers.map((c: any) => c.name).slice(0, 6),
        detalles: {
          totalQuestions: analysis.totalQuestions,
          correctAnswers: analysis.correctAnswers,
          subjectScores: analysis.subjectScores,
          selectedSubjects,
          difficulty,
          topAreas: profile?.topAreas || [],
        },
      });
    } catch (e) {
      console.error("No fue posible guardar el resultado del test", e);
    }

    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-24 pb-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Test de Materias</h1>
        <p className="text-gray-600">Personalizamos preguntas según tus áreas de interés y dificultad seleccionada.</p>

        {profile && profile.topAreas.length > 0 && (
          <div className="mt-4 mb-4 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <p className="text-indigo-800 font-semibold">Tus áreas de interés</p>
            <p className="text-indigo-700 text-sm">{profile.topAreas.join(", ")}</p>
          </div>
        )}

        {/* Selector de dificultad */}
        <div className="flex items-center gap-3 mb-6">
          <p className="text-gray-700 font-medium">Dificultad:</p>
          <div className="flex gap-2">
            {(["basico", "intermedio", "avanzado"] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setDifficulty(lvl)}
                className={`px-3 py-1 rounded-md text-sm border ${
                  difficulty === lvl ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700"
                }`}
              >
                {lvl === "basico" ? "Básico" : lvl === "intermedio" ? "Intermedio" : "Avanzado"}
              </button>
            ))}
          </div>
        </div>

        {!result && (
          <div className="space-y-5">
            {displayQuestions.map((q) => (
              <div key={q.id} className="p-4 rounded-lg border bg-gray-50">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-gray-800 capitalize">{q.subject}</p>
                  <span className="text-xs px-2 py-1 rounded bg-gray-200 text-gray-700">{q.difficulty}</span>
                </div>
                <p className="text-gray-700 mb-3">{q.text}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => selectAnswer(q.id, idx)}
                      className={`px-3 py-2 rounded-md text-sm border transition ${
                        answers[q.id] === idx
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
          <div className="mt-4 space-y-6">
            <div>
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
                    <div className="mt-3">
                      <Link href="/explorar-universidades" className="text-blue-600 text-sm hover:underline">Ver universidades relacionadas</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800">Lista específica de carreras</h3>
              <ul className="list-disc pl-5 text-gray-700">
                {result.recommendedCareers.slice(0, 10).map((c: any, i: number) => (
                  <li key={i}>
                    {c.name}
                    {c.averageSalary ? (
                      <span className="text-gray-500"> — salario promedio {c.averageSalary}</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800">Resumen de tu perfil</h3>
              <ul className="list-disc pl-5 text-gray-700">
                {result.strengths.map((s: any, i: number) => (
                  <li key={i}>{s.area}: {s.description} — desempeño {s.score}%</li>
                ))}
              </ul>
              <p className="text-gray-700 mt-2">Consejo: {result.personalizedAdvice}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}