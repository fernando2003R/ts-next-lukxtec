import type { VocationalAnalysis } from './careerRecommendationService';

export interface TestResult {
  id: string;
  tipo: string;
  fecha: string;
  puntaje: number;
  resultado: string;
  descripcion: string;
  recomendaciones: string[];
  detalles?: {
    totalQuestions: number;
    correctAnswers: number;
    subjectScores?: Record<string, number>;
    vocationalAnalysis?: VocationalAnalysis;
    selectedSubjects?: string[];
    difficulty?: 'basico' | 'intermedio' | 'avanzado';
    topAreas?: string[];
  };
}

const STORAGE_KEY = 'edp_test_results';

export class TestResultsService {
  // Obtener todos los resultados guardados
  static getTestResults(): TestResult[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error al obtener resultados de tests:', error);
      return [];
    }
  }

  // Guardar un nuevo resultado de test
  static saveTestResult(result: Omit<TestResult, 'id' | 'fecha'>): TestResult {
    const newResult: TestResult = {
      ...result,
      id: Date.now().toString(),
      fecha: new Date().toISOString()
    };

    try {
      const existingResults = this.getTestResults();
      const updatedResults = [newResult, ...existingResults];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedResults));
      return newResult;
    } catch (error) {
      console.error('Error al guardar resultado de test:', error);
      throw error;
    }
  }

  // Eliminar un resultado específico
  static deleteTestResult(id: string): void {
    try {
      const existingResults = this.getTestResults();
      const filteredResults = existingResults.filter(result => result.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredResults));
    } catch (error) {
      console.error('Error al eliminar resultado de test:', error);
      throw error;
    }
  }

  // Limpiar todos los resultados
  static clearAllResults(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error al limpiar resultados:', error);
      throw error;
    }
  }

  // Obtener estadísticas de los resultados
  static getStatistics(): {
    totalTests: number;
    averageScore: number;
    totalRecommendations: number;
    testsByType: Record<string, number>;
  } {
    const results = this.getTestResults();
    
    const testsByType: Record<string, number> = {};
    let totalScore = 0;
    let totalRecommendations = 0;

    results.forEach(result => {
      testsByType[result.tipo] = (testsByType[result.tipo] || 0) + 1;
      totalScore += result.puntaje;
      totalRecommendations += result.recomendaciones.length;
    });

    return {
      totalTests: results.length,
      averageScore: results.length > 0 ? Math.round(totalScore / results.length) : 0,
      totalRecommendations,
      testsByType
    };
  }

  // Convertir análisis vocacional a resultado de test
  static createTestResultFromVocationalAnalysis(
    analysis: VocationalAnalysis,
    selectedSubjects: string[]
  ): Omit<TestResult, 'id' | 'fecha'> {
    // Determinar el área principal basada en las fortalezas
    const mainStrength = analysis.strengths[0];
    const mainCareer = analysis.recommendedCareers[0];

    return {
      tipo: 'Test Vocacional Integral',
      puntaje: analysis.correctAnswers,
      resultado: mainStrength ? mainStrength.area : 'Perfil Multidisciplinario',
      descripcion: analysis.personalizedAdvice,
      recomendaciones: analysis.recommendedCareers.slice(0, 6).map(career => career.name),
      detalles: {
        totalQuestions: analysis.totalQuestions,
        correctAnswers: analysis.correctAnswers,
        subjectScores: analysis.subjectScores,
        vocationalAnalysis: analysis,
        selectedSubjects
      }
    };
  }

  // Crear resultado para test de ICFES
  static createICFESResult(
    score: number,
    totalQuestions: number,
    subjectScores: Record<string, number>
  ): Omit<TestResult, 'id' | 'fecha'> {
    const percentage = Math.round((score / totalQuestions) * 100);
    let resultado = '';
    let descripcion = '';
    let recomendaciones: string[] = [];

    if (percentage >= 80) {
      resultado = 'Puntaje Excelente';
      descripcion = 'Tu puntaje te permite acceder a las mejores universidades del país.';
      recomendaciones = [
        'Universidad Nacional de Colombia',
        'Universidad de los Andes',
        'Universidad del Rosario',
        'Universidad Javeriana'
      ];
    } else if (percentage >= 60) {
      resultado = 'Puntaje Alto';
      descripcion = 'Tu puntaje te permite acceder a universidades de alta calidad.';
      recomendaciones = [
        'Universidad del Valle',
        'Universidad de Antioquia',
        'Universidad Industrial de Santander',
        'Universidad del Norte'
      ];
    } else if (percentage >= 40) {
      resultado = 'Puntaje Medio';
      descripcion = 'Tu puntaje te permite acceder a varias universidades. Considera reforzar algunas áreas.';
      recomendaciones = [
        'Universidad de La Sabana',
        'Universidad EAFIT',
        'Universidad de Santander',
        'Universidad Metropolitana'
      ];
    } else {
      resultado = 'Puntaje Bajo';
      descripcion = 'Te recomendamos reforzar tus conocimientos y volver a presentar el test.';
      recomendaciones = [
        'Cursos de refuerzo en matemáticas',
        'Cursos de refuerzo en lenguaje',
        'Preparación ICFES',
        'Tutorías personalizadas'
      ];
    }

    return {
      tipo: 'Test ICFES',
      puntaje: score,
      resultado,
      descripcion,
      recomendaciones,
      detalles: {
        totalQuestions,
        correctAnswers: score,
        subjectScores
      }
    };
  }
}