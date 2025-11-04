'use client'
import React, { useMemo } from 'react'
import Link from 'next/link'

// Tipos de datos
interface InformacionInstitucional {
  mision: string
  vision: string
  historia: string
  valores: string[]
  acreditacion?: string
  fundacion: number
}

interface Universidad {
  nombre: string
  ciudad: string
  tipo: 'Pública' | 'Privada'
  puntajeMinimo: number
  informacion?: InformacionInstitucional
}

interface UniversidadConDepartamento extends Universidad {
  departamento: string
  zona: string
}

interface DepartamentoData {
  zona: string
  universidades: Universidad[]
}

// Datos de universidades organizadas por departamentos
const universidadesPorDepartamento: Record<string, DepartamentoData> = {
  "Antioquia": {
    zona: "Región Andina",
    universidades: [
      { 
        nombre: "Universidad de Antioquia", 
        ciudad: "Medellín", 
        tipo: "Pública", 
        puntajeMinimo: 280,
        informacion: {
          fundacion: 1803,
          mision: "Formar ciudadanos competentes y comprometidos con el desarrollo social, económico, científico, tecnológico y cultural de la región y del país, mediante la generación y transferencia de conocimiento en los diversos campos del saber.",
          vision: "Ser una universidad de excelencia académica e investigativa, reconocida nacional e internacionalmente por su contribución al desarrollo humano sostenible, la construcción de la paz y la equidad social.",
          historia: "Fundada en 1803, es una de las universidades más antiguas de Colombia. Ha sido pionera en la educación superior pública del país y referente en investigación científica y desarrollo tecnológico.",
          valores: ["Excelencia académica", "Compromiso social", "Pluralismo", "Respeto por la diversidad", "Transparencia", "Responsabilidad social"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Nacional de Colombia - Sede Medellín", 
        ciudad: "Medellín", 
        tipo: "Pública", 
        puntajeMinimo: 350,
        informacion: {
          fundacion: 1867,
          mision: "Contribuir a la elaboración y resignificación del proyecto de Nación, estudiar y enriquecer el patrimonio cultural, natural y ambiental del país, como universidad de la Nación forma a personas con capacidades y competencias que contribuyan al desarrollo del país.",
          vision: "Ser una universidad con reconocimiento nacional e internacional por la calidad y pertinencia de sus programas académicos, por su contribución a la construcción de la Nación, y por su compromiso con la paz y el desarrollo humano sostenible.",
          historia: "La sede Medellín fue fundada en 1867 como parte del sistema de la Universidad Nacional de Colombia. Es reconocida por su excelencia académica y su contribución al desarrollo científico y tecnológico de la región.",
          valores: ["Excelencia", "Ética", "Responsabilidad social", "Respeto por la diversidad", "Compromiso con la Nación", "Libertad de cátedra"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Pontificia Bolivariana", 
        ciudad: "Medellín", 
        tipo: "Privada", 
        puntajeMinimo: 300,
        informacion: {
          fundacion: 1936,
          mision: "Formar personas íntegras que transformen la sociedad, inspiradas en una concepción cristiana del mundo y de la vida, mediante procesos educativos integrales e innovadores, excelencia académica e investigación pertinente.",
          vision: "Ser una universidad católica, innovadora y sostenible, reconocida por la formación integral de personas que transforman la sociedad y por su contribución a la solución de problemas del entorno.",
          historia: "Fundada en 1936 por el Arzobispo de Medellín, Monseñor Tiberio de J. Salazar y Herrera. Es una universidad católica que ha mantenido su compromiso con la formación integral y los valores cristianos.",
          valores: ["Respeto por la vida", "Honestidad", "Compromiso", "Convivencia", "Excelencia", "Responsabilidad social"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad EAFIT", 
        ciudad: "Medellín", 
        tipo: "Privada", 
        puntajeMinimo: 320,
        informacion: {
          fundacion: 1960,
          mision: "Contribuir al progreso social, económico, científico y cultural del país, mediante el desarrollo de programas de pregrado y posgrado, y de investigación en un ambiente de pluralismo ideológico y excelencia académica.",
          vision: "EAFIT será una universidad reconocida internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación, su contribución al desarrollo del país y la formación de ciudadanos comprometidos con el progreso social.",
          historia: "Fundada en 1960 como Escuela de Administración y Finanzas del Instituto Tecnológico. Se ha consolidado como una de las universidades privadas más prestigiosas de Colombia, reconocida por su innovación y excelencia académica.",
          valores: ["Excelencia", "Integridad", "Respeto por las personas", "Espíritu emprendedor", "Responsabilidad social", "Compromiso con el entorno"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad CES", 
        ciudad: "Medellín", 
        tipo: "Privada", 
        puntajeMinimo: 290,
        informacion: {
          fundacion: 1977,
          mision: "Formar profesionales íntegros y competentes en ciencias de la salud, mediante procesos educativos de alta calidad, investigación pertinente e innovación, contribuyendo al desarrollo social y al mejoramiento de la calidad de vida.",
          vision: "Ser una universidad líder en ciencias de la salud, reconocida nacional e internacionalmente por la excelencia académica, la investigación de alto impacto y la formación de profesionales comprometidos con la transformación social.",
          historia: "Fundada en 1977, se ha especializado en ciencias de la salud. Es reconocida por su excelencia en programas de medicina, odontología y ciencias de la salud, con un enfoque en la investigación y la atención integral.",
          valores: ["Excelencia académica", "Integridad", "Compromiso social", "Innovación", "Respeto por la vida", "Responsabilidad"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Tecnológico de Antioquia", 
        ciudad: "Medellín", 
        tipo: "Pública", 
        puntajeMinimo: 250,
        informacion: {
          fundacion: 1983,
          mision: "Formar profesionales competentes y ciudadanos responsables, mediante programas académicos pertinentes y de calidad, investigación aplicada e innovación tecnológica, contribuyendo al desarrollo sostenible de la región y del país.",
          vision: "Ser una institución universitaria líder en educación tecnológica, reconocida por la calidad de sus programas, la pertinencia de su investigación aplicada y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1983, es una institución universitaria pública especializada en educación tecnológica. Se ha consolidado como referente en formación técnica y tecnológica de alta calidad en la región.",
          valores: ["Calidad", "Pertinencia", "Innovación", "Responsabilidad social", "Transparencia", "Respeto"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      }
    ]
  },
  "Bogotá D.C.": {
    zona: "Región Andina",
    universidades: [
      { 
        nombre: "Universidad Nacional de Colombia", 
        ciudad: "Bogotá", 
        tipo: "Pública", 
        puntajeMinimo: 380,
        informacion: {
          fundacion: 1867,
          mision: "Contribuir a la elaboración y resignificación del proyecto de Nación, estudiar y enriquecer el patrimonio cultural, natural y ambiental del país. Como Universidad de la Nación forma a personas con capacidades y competencias que contribuyan al desarrollo del país.",
          vision: "Ser una universidad con reconocimiento nacional e internacional por la calidad y pertinencia de sus programas académicos, por su contribución a la construcción de la Nación, y por su compromiso con la paz y el desarrollo humano sostenible.",
          historia: "Fundada en 1867, es la universidad más importante de Colombia y una de las más prestigiosas de América Latina. Ha sido cuna de grandes pensadores, científicos y líderes que han contribuido al desarrollo del país.",
          valores: ["Excelencia", "Ética", "Responsabilidad social", "Respeto por la diversidad", "Compromiso con la Nación", "Libertad de cátedra", "Pensamiento crítico"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad de los Andes", 
        ciudad: "Bogotá", 
        tipo: "Privada", 
        puntajeMinimo: 400,
        informacion: {
          fundacion: 1948,
          mision: "La Universidad de los Andes es una institución autónoma, independiente e innovadora que propicia el pluralismo, la tolerancia y el respeto de las ideas; busca la excelencia académica e imparte a sus estudiantes una formación crítica y ética para afianzar en ellos la conciencia de sus responsabilidades sociales y cívicas, así como su compromiso con el entorno.",
          vision: "La Universidad de los Andes será reconocida por su excelencia en educación superior y por su contribución al conocimiento a través de la investigación y la creación, manteniendo su compromiso con el país y su vocación internacional.",
          historia: "Fundada en 1948, es una universidad privada sin ánimo de lucro. Se ha consolidado como una de las instituciones de educación superior más prestigiosas de Colombia y América Latina, reconocida por su excelencia académica y su contribución a la investigación.",
          valores: ["Excelencia", "Pluralismo", "Tolerancia", "Integridad", "Responsabilidad social", "Innovación", "Compromiso con el país"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Pontificia Universidad Javeriana", 
        ciudad: "Bogotá", 
        tipo: "Privada", 
        puntajeMinimo: 350,
        informacion: {
          fundacion: 1623,
          mision: "Es una universidad católica, fundada y regentada por la Compañía de Jesús, que tiene como misión la formación integral de personas que sobresalgan por su alta calidad humana, ética, académica, profesional y por su responsabilidad social.",
          vision: "En el 2025 la Pontificia Universidad Javeriana es una universidad católica de excelencia, reconocida internacionalmente por la calidad de la formación integral que ofrece, por el pluralismo de pensamiento que la caracteriza y por su contribución a la solución de los problemas del país.",
          historia: "Fundada en 1623, es una de las universidades más antiguas de Colombia y América. Regentada por la Compañía de Jesús, ha sido pionera en la educación superior católica y ha formado a destacados líderes del país.",
          valores: ["Excelencia", "Integridad", "Responsabilidad social", "Respeto por la diversidad", "Compromiso con la justicia", "Servicio"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad del Rosario", 
        ciudad: "Bogotá", 
        tipo: "Privada", 
        puntajeMinimo: 360,
        informacion: {
          fundacion: 1653,
          mision: "Formar líderes íntegros, innovadores y emprendedores, comprometidos con el progreso social y el desarrollo sostenible, mediante la excelencia académica, la investigación pertinente y la responsabilidad social.",
          vision: "Ser una universidad de clase mundial, reconocida por su excelencia académica, investigación de alto impacto y formación de líderes que transformen positivamente la sociedad.",
          historia: "Fundada en 1653 por Fray Cristóbal de Torres, es una de las universidades más antiguas de América. Ha sido cuna de presidentes, juristas y líderes que han marcado la historia de Colombia, manteniendo su tradición de excelencia académica y compromiso social.",
          valores: ["Excelencia", "Integridad", "Respeto", "Pluralismo", "Responsabilidad social", "Innovación"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Externado de Colombia", 
        ciudad: "Bogotá", 
        tipo: "Privada", 
        puntajeMinimo: 330,
        informacion: {
          fundacion: 1886,
          mision: "Formar ciudadanos probos y competentes, comprometidos con la democracia, la justicia social y el desarrollo sostenible, mediante la excelencia académica, la investigación y la proyección social.",
          vision: "Ser una universidad líder en la formación de ciudadanos íntegros y en la generación de conocimiento pertinente para la construcción de una sociedad justa, democrática y sostenible.",
          historia: "Fundada en 1886 por Nicolás Pinzón Warlosten, ha sido pionera en la educación jurídica y social en Colombia. Se ha caracterizado por su compromiso con la democracia, los derechos humanos y la justicia social, formando líderes en diversas áreas del conocimiento.",
          valores: ["Democracia", "Justicia social", "Excelencia académica", "Integridad", "Pluralismo", "Responsabilidad social"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad La Salle", 
        ciudad: "Bogotá", 
        tipo: "Privada", 
        puntajeMinimo: 280,
        informacion: {
          fundacion: 1964,
          mision: "Educar integralmente a las personas mediante la generación y transferencia de conocimiento y cultura, inspirados en la visión cristiana del mundo y en la tradición educativa lasallista, para formar ciudadanos que contribuyan a la construcción de una sociedad justa y en paz.",
          vision: "Ser una universidad católica lasallista de alta calidad, reconocida por su excelencia académica, investigación pertinente y compromiso social, que forme líderes transformadores de la sociedad.",
          historia: "Fundada en 1964 por los Hermanos de las Escuelas Cristianas (Hermanos de La Salle), ha mantenido la tradición educativa lasallista centrada en la formación integral de la persona. Se ha consolidado como una institución de educación superior comprometida con la excelencia académica y la responsabilidad social.",
          valores: ["Fe", "Fraternidad", "Servicio", "Justicia", "Compromiso", "Excelencia académica"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Distrital Francisco José de Caldas", 
        ciudad: "Bogotá", 
        tipo: "Pública", 
        puntajeMinimo: 290,
        informacion: {
          fundacion: 1948,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible de Bogotá y la región, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo de Bogotá y Colombia.",
          historia: "Fundada en 1948, es la universidad pública del Distrito Capital de Bogotá. Ha sido fundamental en la democratización de la educación superior en la capital, ofreciendo programas de alta calidad en diversas áreas del conocimiento y contribuyendo al desarrollo científico, tecnológico y cultural de la ciudad.",
          valores: ["Excelencia académica", "Compromiso social", "Inclusión", "Innovación", "Transparencia", "Responsabilidad pública"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      }
    ]
  },
  "Valle del Cauca": {
    zona: "Región Pacífica",
    universidades: [
      { 
        nombre: "Universidad del Valle", 
        ciudad: "Cali", 
        tipo: "Pública", 
        puntajeMinimo: 320,
        informacion: {
          fundacion: 1945,
          mision: "Formar profesionales competentes, con valores éticos y compromiso social, que contribuyan al desarrollo sostenible de la región y del país, mediante la generación, aplicación y transferencia de conocimiento científico, tecnológico, artístico y humanístico.",
          vision: "Ser una universidad pública de excelencia, líder en la región pacífica colombiana, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su compromiso con el desarrollo social.",
          historia: "Fundada en 1945, es la principal universidad pública del suroccidente colombiano. Ha sido pionera en la educación superior en la región pacífica y se ha consolidado como centro de investigación y desarrollo científico.",
          valores: ["Excelencia académica", "Compromiso social", "Diversidad", "Transparencia", "Responsabilidad", "Innovación"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Icesi", 
        ciudad: "Cali", 
        tipo: "Privada", 
        puntajeMinimo: 340,
        informacion: {
          fundacion: 1979,
          mision: "Formar líderes competentes, innovadores y comprometidos con el desarrollo sostenible de la sociedad, mediante programas académicos de alta calidad, investigación pertinente y vínculos efectivos con el entorno.",
          vision: "Ser una universidad reconocida por su excelencia académica, innovación educativa y contribución al desarrollo empresarial y social de la región y del país.",
          historia: "Fundada en 1979, es una universidad privada sin ánimo de lucro que se ha destacado por su enfoque en la innovación, el emprendimiento y la formación de líderes empresariales.",
          valores: ["Excelencia", "Innovación", "Integridad", "Responsabilidad social", "Respeto", "Compromiso"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Pontificia Universidad Javeriana - Cali", 
        ciudad: "Cali", 
        tipo: "Privada", 
        puntajeMinimo: 330,
        informacion: {
          fundacion: 1970,
          mision: "Formar personas íntegras que sobresalgan por su alta calidad humana, ética, académica, profesional y por su responsabilidad social, inspiradas en los valores de la tradición ignaciana.",
          vision: "Ser una universidad católica de excelencia, reconocida por la calidad de la formación integral que ofrece y por su contribución a la solución de los problemas regionales y nacionales.",
          historia: "Fundada en 1970 como seccional de la Pontificia Universidad Javeriana de Bogotá. Mantiene la tradición educativa ignaciana y se ha consolidado como referente en educación superior en el suroccidente colombiano.",
          valores: ["Excelencia", "Integridad", "Responsabilidad social", "Respeto por la diversidad", "Compromiso con la justicia", "Servicio"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Autónoma de Occidente", 
        ciudad: "Cali", 
        tipo: "Privada", 
        puntajeMinimo: 300,
        informacion: {
          fundacion: 1969,
          mision: "Formar profesionales competentes y ciudadanos responsables, mediante programas académicos de alta calidad, investigación pertinente e innovación, contribuyendo al desarrollo sostenible de la región y del país.",
          vision: "Ser una universidad reconocida por su excelencia académica, innovación tecnológica y compromiso con el desarrollo regional y nacional.",
          historia: "Fundada en 1969, es una universidad privada que se ha especializado en programas de ingeniería, tecnología y ciencias aplicadas, con un fuerte énfasis en la innovación y el desarrollo tecnológico.",
          valores: ["Excelencia", "Innovación", "Responsabilidad", "Integridad", "Compromiso social", "Respeto"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad San Buenaventura", 
        ciudad: "Cali", 
        tipo: "Privada", 
        puntajeMinimo: 270,
        informacion: {
          fundacion: 1970,
          mision: "Formar personas íntegras inspiradas en el humanismo cristiano franciscano, competentes en sus disciplinas, comprometidas con el desarrollo sostenible y la construcción de una sociedad justa y fraterna.",
          vision: "Ser una universidad católica franciscana reconocida por la excelencia en la formación integral, la investigación pertinente y su compromiso con la transformación social.",
          historia: "Fundada en 1970, es una universidad católica franciscana que ha mantenido su compromiso con la formación integral basada en los valores franciscanos y el humanismo cristiano.",
          valores: ["Fraternidad", "Respeto por la vida", "Compromiso social", "Excelencia académica", "Integridad", "Servicio"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      }
    ]
  },
  "Atlántico": {
    zona: "Región Caribe",
    universidades: [
      { 
        nombre: "Universidad del Norte", 
        ciudad: "Barranquilla", 
        tipo: "Privada", 
        puntajeMinimo: 340,
        informacion: {
          fundacion: 1966,
          mision: "Formar líderes íntegros, innovadores y competentes, comprometidos con el desarrollo sostenible de la región Caribe y del país, mediante programas académicos de alta calidad, investigación pertinente y vínculos efectivos con el entorno.",
          vision: "Ser una universidad de clase mundial, reconocida por su excelencia académica, investigación de alto impacto y contribución al desarrollo de la región Caribe y de Colombia.",
          historia: "Fundada en 1966, es una universidad privada sin ánimo de lucro que se ha consolidado como la principal institución de educación superior del Caribe colombiano, reconocida por su excelencia académica e investigación.",
          valores: ["Excelencia", "Integridad", "Innovación", "Responsabilidad social", "Respeto", "Compromiso"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad del Atlántico", 
        ciudad: "Barranquilla", 
        tipo: "Pública", 
        puntajeMinimo: 280,
        informacion: {
          fundacion: 1946,
          mision: "Formar profesionales competentes y ciudadanos responsables, mediante programas académicos de calidad, investigación pertinente e interacción social, contribuyendo al desarrollo sostenible de la región Caribe y del país.",
          vision: "Ser una universidad pública de excelencia, líder en la región Caribe, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su compromiso con el desarrollo social.",
          historia: "Fundada en 1946, es la principal universidad pública del departamento del Atlántico. Ha sido fundamental en la formación de profesionales y el desarrollo científico y cultural de la región Caribe.",
          valores: ["Excelencia académica", "Compromiso social", "Transparencia", "Diversidad", "Responsabilidad", "Innovación"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Libre - Barranquilla", 
        ciudad: "Barranquilla", 
        tipo: "Privada", 
        puntajeMinimo: 260,
        informacion: {
          fundacion: 1923,
          mision: "Formar profesionales competentes, investigadores, críticos, líderes y emprendedores, comprometidos con el desarrollo sostenible, la democracia y la paz, mediante programas académicos de alta calidad.",
          vision: "Ser una universidad reconocida por su excelencia académica, investigación pertinente y compromiso con la formación integral de ciudadanos comprometidos con el desarrollo nacional.",
          historia: "La seccional Barranquilla de la Universidad Libre fue fundada en 1923. Es parte de una de las universidades privadas más antiguas de Colombia, con una tradición en la formación de profesionales comprometidos con el desarrollo social.",
          valores: ["Libertad", "Democracia", "Justicia", "Excelencia", "Responsabilidad social", "Integridad"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Corporación Universidad de la Costa", 
        ciudad: "Barranquilla", 
        tipo: "Privada", 
        puntajeMinimo: 250,
        informacion: {
          fundacion: 1970,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible de la región Caribe y del país, mediante programas académicos de calidad, investigación pertinente e innovación.",
          vision: "Ser una universidad reconocida por su calidad académica, investigación aplicada y contribución al desarrollo empresarial y social de la región Caribe.",
          historia: "Fundada en 1970, es una institución de educación superior que se ha enfocado en la formación de profesionales para el desarrollo de la región Caribe, con énfasis en programas técnicos y tecnológicos.",
          valores: ["Calidad", "Innovación", "Compromiso social", "Integridad", "Respeto", "Responsabilidad"],
          acreditacion: "Acreditación Institucional"
        }
      }
    ]
  },
  "Santander": {
    zona: "Región Andina",
    universidades: [
      { 
        nombre: "Universidad Industrial de Santander", 
        ciudad: "Bucaramanga", 
        tipo: "Pública", 
        puntajeMinimo: 350,
        informacion: {
          fundacion: 1948,
          mision: "Formar profesionales competentes, investigadores y ciudadanos comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo científico, tecnológico y social.",
          historia: "Fundada en 1948, es la principal universidad pública de Santander y una de las más prestigiosas de Colombia en ingeniería y ciencias. Ha sido pionera en investigación y desarrollo tecnológico en el país.",
          valores: ["Excelencia académica", "Integridad", "Responsabilidad social", "Innovación", "Compromiso", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Pontificia Bolivariana - Bucaramanga", 
        ciudad: "Bucaramanga", 
        tipo: "Privada", 
        puntajeMinimo: 320,
        informacion: {
          fundacion: 1936,
          mision: "Formar personas íntegras que transformen la sociedad, mediante la evangelización de la cultura, la búsqueda de la verdad a través de la investigación y el compromiso con el desarrollo humano y social.",
          vision: "Ser una universidad católica, reconocida por su excelencia educativa, investigación pertinente e innovación, que contribuye a la construcción de una sociedad justa y en paz.",
          historia: "La seccional Bucaramanga de la UPB fue fundada en 1936. Es parte de una de las universidades católicas más prestigiosas de Colombia, reconocida por su formación integral y compromiso social.",
          valores: ["Fe católica", "Excelencia", "Integridad", "Responsabilidad social", "Innovación", "Respeto"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Autónoma de Bucaramanga", 
        ciudad: "Bucaramanga", 
        tipo: "Privada", 
        puntajeMinimo: 300,
        informacion: {
          fundacion: 1952,
          mision: "Formar profesionales competentes, investigadores y líderes comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e innovación educativa.",
          vision: "Ser una universidad reconocida por su excelencia académica, investigación aplicada y contribución al desarrollo regional y nacional, formando ciudadanos íntegros y competentes.",
          historia: "Fundada en 1952, es una universidad privada que se ha destacado por su innovación educativa y programas de alta calidad. Ha sido pionera en la implementación de nuevas metodologías de enseñanza.",
          valores: ["Excelencia", "Innovación", "Integridad", "Responsabilidad social", "Compromiso", "Respeto"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Santo Tomás - Bucaramanga", 
        ciudad: "Bucaramanga", 
        tipo: "Privada", 
        puntajeMinimo: 280,
        informacion: {
          fundacion: 1580,
          mision: "Promover la formación integral de las personas en el campo de la educación superior mediante acciones y procesos de enseñanza-aprendizaje, investigación y proyección social, para que respondan de manera ética, creativa y crítica a las exigencias de la vida humana.",
          vision: "Ser una universidad católica reconocida por su excelencia educativa y su contribución al desarrollo humano integral, al avance científico y al progreso de la sociedad.",
          historia: "La seccional Bucaramanga de la Universidad Santo Tomás forma parte de la primera universidad de Colombia, fundada en 1580. Mantiene la tradición tomista de formación integral y compromiso social.",
          valores: ["Humanismo cristiano", "Excelencia académica", "Responsabilidad social", "Pluralismo", "Integridad", "Compromiso"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      }
    ]
  },
  "Cauca": {
    zona: "Región Pacífica",
    universidades: [
      { 
        nombre: "Universidad del Cauca", 
        ciudad: "Popayán", 
        tipo: "Pública", 
        puntajeMinimo: 300,
        informacion: {
          fundacion: 1827,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1827, es una de las universidades más antiguas de Colombia y la principal institución de educación superior del Cauca. Ha sido fundamental en el desarrollo académico y cultural del suroccidente colombiano.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Diversidad", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Fundación Universitaria de Popayán", 
          ciudad: "Popayán", 
          tipo: "Privada", 
          puntajeMinimo: 240,
          informacion: {
            fundacion: 1983,
            mision: "Formar profesionales integrales con excelencia académica, compromiso social y liderazgo, contribuyendo al desarrollo sostenible de la región y el país.",
            vision: "Ser reconocida como una institución de educación superior de alta calidad, líder en formación profesional e investigación en el suroccidente colombiano.",
            historia: "Fundada en 1983, la Fundación Universitaria de Popayán ha sido pionera en la educación superior privada en el Cauca, formando profesionales comprometidos con el desarrollo regional.",
            valores: ["Excelencia académica", "Compromiso social", "Integridad", "Innovación", "Responsabilidad"],
            acreditacion: "Registro calificado vigente"
          }
        },
        { 
          nombre: "Corporación Universitaria Comfacauca", 
          ciudad: "Popayán", 
          tipo: "Privada", 
          puntajeMinimo: 230,
          informacion: {
            fundacion: 1996,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo humano y social.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su compromiso con el desarrollo regional y nacional.",
            historia: "Creada en 1996 por la Caja de Compensación Familiar del Cauca, ha consolidado su presencia en la región ofreciendo programas técnicos, tecnológicos y profesionales.",
            valores: ["Calidad", "Compromiso social", "Innovación", "Ética", "Desarrollo humano"],
            acreditacion: "Registro calificado vigente"
          }
        }
    ]
  },
  "Risaralda": {
    zona: "Región Andina",
    universidades: [
      { 
        nombre: "Universidad Tecnológica de Pereira", 
        ciudad: "Pereira", 
        tipo: "Pública", 
        puntajeMinimo: 310,
        informacion: {
          fundacion: 1958,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e innovación tecnológica.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1958, es la principal universidad pública de Risaralda. Se ha consolidado como un referente en educación superior en la región del Eje Cafetero, destacándose por sus programas de ingeniería y tecnología.",
          valores: ["Excelencia académica", "Compromiso social", "Innovación", "Transparencia", "Responsabilidad", "Respeto"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad Católica Luis Amigó", 
          ciudad: "Pereira", 
          tipo: "Privada", 
          puntajeMinimo: 260,
          informacion: {
            fundacion: 1984,
            mision: "Evangelizar educando y educar evangelizando, mediante la formación integral de personas que contribuyan a la construcción de una sociedad justa y en paz.",
            vision: "Ser una universidad católica de alta calidad, reconocida nacional e internacionalmente por su excelencia académica y su compromiso social.",
            historia: "Fundada en 1984 por los Padres Terciarios Capuchinos, ha desarrollado una sólida tradición en educación superior con enfoque humanístico y cristiano.",
            valores: ["Fe", "Esperanza", "Caridad", "Justicia", "Paz", "Excelencia académica"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        },
        { 
          nombre: "Universidad Libre - Pereira", 
          ciudad: "Pereira", 
          tipo: "Privada", 
          puntajeMinimo: 250,
          informacion: {
            fundacion: 1973,
            mision: "Formar líderes para la construcción de una sociedad democrática, justa y en paz, mediante la educación integral de calidad al servicio de la comunidad.",
            vision: "Ser una universidad líder en educación superior, reconocida por su calidad académica, investigación e impacto social en la región cafetera.",
            historia: "Seccional de Pereira de la Universidad Libre de Colombia, establecida en 1973, ha contribuido significativamente a la formación profesional en el eje cafetero.",
            valores: ["Libertad de cátedra", "Pluralismo", "Democracia", "Justicia social", "Excelencia académica"],
            acreditacion: "Registro calificado vigente"
          }
        }
    ]
  },
  "Nariño": {
    zona: "Región Pacífica",
    universidades: [
      { 
        nombre: "Universidad de Nariño", 
        ciudad: "Pasto", 
        tipo: "Pública", 
        puntajeMinimo: 290,
        informacion: {
          fundacion: 1904,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1904, es la principal universidad pública de Nariño. Ha sido fundamental en el desarrollo educativo, científico y cultural del suroccidente colombiano y la región fronteriza con Ecuador.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Diversidad", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad Mariana", 
          ciudad: "Pasto", 
          tipo: "Privada", 
          puntajeMinimo: 240,
          informacion: {
            fundacion: 1969,
            mision: "Formar personas íntegras que contribuyan a la construcción de una sociedad justa, equitativa y en paz, desde los valores franciscanos.",
            vision: "Ser una universidad católica franciscana de alta calidad, reconocida por su excelencia académica y compromiso social en el suroccidente colombiano.",
            historia: "Fundada en 1969 por las Hermanas Franciscanas de María Inmaculada, ha sido pionera en la educación superior católica en Nariño.",
            valores: ["Fraternidad", "Servicio", "Humildad", "Paz", "Justicia", "Excelencia académica"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        },
        { 
          nombre: "Institución Universitaria CESMAG", 
          ciudad: "Pasto", 
          tipo: "Privada", 
          puntajeMinimo: 220,
          informacion: {
            fundacion: 1982,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo regional.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su aporte al desarrollo del suroccidente colombiano.",
            historia: "Creada en 1982, CESMAG ha consolidado su presencia en Nariño como una institución comprometida con la formación técnica y tecnológica de calidad.",
            valores: ["Calidad educativa", "Compromiso social", "Innovación", "Ética profesional", "Desarrollo regional"],
            acreditacion: "Registro calificado vigente"
          }
        }
    ]
  },
  "Magdalena": {
    zona: "Región Caribe",
    universidades: [
      { 
        nombre: "Universidad del Magdalena", 
        ciudad: "Santa Marta", 
        tipo: "Pública", 
        puntajeMinimo: 280,
        informacion: {
          fundacion: 1958,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1958, es la principal universidad pública del Magdalena. Ha sido fundamental en el desarrollo educativo, científico y cultural de la región Caribe, especialmente en Santa Marta y su área de influencia.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Diversidad", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad Cooperativa de Colombia - Santa Marta", 
          ciudad: "Santa Marta", 
          tipo: "Privada", 
          puntajeMinimo: 250,
          informacion: {
            fundacion: 1983,
            mision: "Formar profesionales integrales con sentido cooperativo y solidario, comprometidos con el desarrollo sostenible y la transformación social.",
            vision: "Ser una universidad cooperativa líder en educación superior, reconocida por su calidad académica y compromiso social en la región Caribe.",
            historia: "Seccional de Santa Marta de la Universidad Cooperativa de Colombia, establecida en 1983, ha contribuido al desarrollo educativo de la región Caribe.",
            valores: ["Cooperación", "Solidaridad", "Responsabilidad social", "Calidad académica", "Desarrollo sostenible"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        },
        { 
          nombre: "Corporación Unificada Nacional de Educación Superior", 
          ciudad: "Santa Marta", 
          tipo: "Privada", 
          puntajeMinimo: 230,
          informacion: {
            fundacion: 1982,
            mision: "Formar profesionales competentes y emprendedores, mediante procesos educativos innovadores que contribuyan al desarrollo regional y nacional.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su contribución al desarrollo empresarial y social.",
            historia: "Fundada en 1982, CUN ha expandido su presencia nacional con programas enfocados en la formación técnica, tecnológica y profesional.",
            valores: ["Innovación", "Emprendimiento", "Calidad educativa", "Compromiso social", "Desarrollo empresarial"],
            acreditacion: "Registro calificado vigente"
          }
        }
    ]
  },
  "La Guajira": {
    zona: "Región Caribe",
    universidades: [
      { 
        nombre: "Universidad de La Guajira", 
        ciudad: "Riohacha", 
        tipo: "Pública", 
        puntajeMinimo: 260,
        informacion: {
          fundacion: 1976,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1976, es la principal universidad pública de La Guajira. Ha sido fundamental en el desarrollo educativo y cultural de la región, especialmente en la formación de profesionales para el desarrollo de la península guajira.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Diversidad cultural", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Corporación Universitaria Minuto de Dios - Riohacha", 
          ciudad: "Riohacha", 
          tipo: "Privada", 
          puntajeMinimo: 240,
          informacion: {
            fundacion: 2005,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo humano y social.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su compromiso con el desarrollo de La Guajira.",
            historia: "Centro regional de UNIMINUTO establecido en 2005, ha contribuido significativamente a la educación superior en La Guajira con enfoque en desarrollo social.",
            valores: ["Desarrollo humano", "Compromiso social", "Calidad educativa", "Innovación", "Responsabilidad"],
            acreditacion: "Registro calificado vigente"
          }
        }
    ]
  },
  "Cesar": {
    zona: "Región Caribe",
    universidades: [
      { 
        nombre: "Universidad Popular del Cesar", 
        ciudad: "Valledupar", 
        tipo: "Pública", 
        puntajeMinimo: 270,
        informacion: {
          fundacion: 1973,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1973, es la principal universidad pública del Cesar. Ha sido fundamental en el desarrollo educativo, científico y cultural de la región, especialmente en Valledupar y su área de influencia.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Diversidad", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad de Santander - Valledupar", 
          ciudad: "Valledupar", 
          tipo: "Privada", 
          puntajeMinimo: 250,
          informacion: {
            fundacion: 1982,
            mision: "Formar profesionales competentes y líderes emprendedores, mediante procesos educativos de calidad que contribuyan al desarrollo regional.",
            vision: "Ser una universidad líder en educación superior, reconocida por su excelencia académica y su compromiso con el desarrollo del Cesar.",
            historia: "Seccional de Valledupar de la Universidad de Santander, establecida en 1982, ha sido fundamental en la formación profesional en el departamento del Cesar.",
            valores: ["Excelencia académica", "Liderazgo", "Emprendimiento", "Compromiso regional", "Innovación"],
            acreditacion: "Registro calificado vigente"
          }
        },
        { 
          nombre: "Fundación Universitaria del Área Andina - Valledupar", 
          ciudad: "Valledupar", 
          tipo: "Privada", 
          puntajeMinimo: 240,
          informacion: {
            fundacion: 1995,
            mision: "Formar profesionales integrales y competentes, mediante procesos educativos innovadores que contribuyan al desarrollo sostenible.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su aporte al desarrollo regional y nacional.",
            historia: "Seccional de Valledupar de la Fundación Universitaria del Área Andina, establecida en 1995, ha contribuido a la educación superior en el Cesar.",
            valores: ["Calidad educativa", "Innovación", "Desarrollo sostenible", "Compromiso social", "Excelencia"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        }
    ]
  },
  "Bolívar": {
    zona: "Región Caribe",
    universidades: [
      { 
        nombre: "Universidad de Cartagena", 
        ciudad: "Cartagena", 
        tipo: "Pública", 
        puntajeMinimo: 300,
        informacion: {
          fundacion: 1827,
          mision: "Formar profesionales competentes y ciudadanos responsables, mediante programas académicos de calidad, investigación pertinente e interacción social, contribuyendo al desarrollo sostenible de la región Caribe y del país.",
          vision: "Ser una universidad pública de excelencia, líder en la región Caribe, reconocida nacional e internacionalmente por la calidad de sus programas académicos y su contribución al desarrollo social y científico.",
          historia: "Fundada en 1827, es una de las universidades más antiguas de Colombia y la principal institución de educación superior pública de la región Caribe. Ha sido fundamental en el desarrollo académico y cultural de Cartagena.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Diversidad", "Transparencia", "Responsabilidad"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad Simón Bolívar", 
          ciudad: "Barranquilla", 
          tipo: "Privada", 
          puntajeMinimo: 280,
          informacion: {
            fundacion: 1972,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo humano y social.",
            vision: "Ser una universidad líder en educación superior, reconocida por su excelencia académica, investigación e innovación en la región Caribe.",
            historia: "Fundada en 1972, la Universidad Simón Bolívar ha sido pionera en la educación superior privada en Barranquilla, destacándose por su calidad académica.",
            valores: ["Excelencia académica", "Innovación", "Compromiso social", "Integridad", "Desarrollo humano"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        },
      { 
        nombre: "Universidad Tecnológica de Bolívar", 
        ciudad: "Cartagena", 
        tipo: "Privada", 
        puntajeMinimo: 320,
        informacion: {
          fundacion: 1970,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e innovación tecnológica.",
          vision: "Ser una universidad reconocida por su excelencia académica, investigación aplicada y contribución al desarrollo tecnológico y empresarial de la región Caribe y del país.",
          historia: "Fundada en 1970, es una universidad privada que se ha especializado en programas de ingeniería y tecnología. Es reconocida por su enfoque en la innovación y el emprendimiento.",
          valores: ["Excelencia", "Innovación", "Integridad", "Responsabilidad social", "Compromiso", "Emprendimiento"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad Rafael Núñez", 
          ciudad: "Cartagena", 
          tipo: "Privada", 
          puntajeMinimo: 250,
          informacion: {
            fundacion: 1967,
            mision: "Formar profesionales integrales y competentes, mediante procesos educativos de calidad que contribuyan al desarrollo regional y nacional.",
            vision: "Ser una universidad reconocida por su excelencia académica y su compromiso con el desarrollo sostenible de la región Caribe.",
            historia: "Fundada en 1967, la Universidad Rafael Núñez ha sido una institución pionera en la educación superior privada en Cartagena.",
            valores: ["Excelencia académica", "Compromiso social", "Integridad", "Innovación", "Desarrollo sostenible"],
            acreditacion: "Registro calificado vigente"
          }
        },
        { 
          nombre: "Corporación Universitaria Rafael Núñez", 
          ciudad: "Cartagena", 
          tipo: "Privada", 
          puntajeMinimo: 240,
          informacion: {
            fundacion: 1980,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos innovadores que contribuyan al desarrollo social.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su aporte al desarrollo de la región Caribe.",
            historia: "Establecida en 1980, CURN ha consolidado su presencia en Cartagena como una institución comprometida con la formación profesional de calidad.",
            valores: ["Calidad educativa", "Innovación", "Compromiso social", "Ética profesional", "Desarrollo regional"],
            acreditacion: "Registro calificado vigente"
          }
        }
    ]
  },
  "Córdoba": {
    zona: "Región Caribe",
    universidades: [
      { 
        nombre: "Universidad de Córdoba", 
        ciudad: "Montería", 
        tipo: "Pública", 
        puntajeMinimo: 280,
        informacion: {
          fundacion: 1966,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1966, es la principal universidad pública de Córdoba. Ha sido fundamental en el desarrollo educativo, científico y cultural de la región, especialmente en Montería y su área de influencia.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Diversidad", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad Pontificia Bolivariana - Montería", 
          ciudad: "Montería", 
          tipo: "Privada", 
          puntajeMinimo: 290,
          informacion: {
            fundacion: 1996,
            mision: "Formar personas íntegras que transformen la sociedad, mediante la evangelización de la cultura, la búsqueda de la verdad y la construcción de la paz.",
            vision: "Ser una universidad católica de excelencia en la formación integral de personas y en la generación de conocimiento al servicio de la humanidad.",
            historia: "Seccional de Montería de la Universidad Pontificia Bolivariana, establecida en 1996, ha contribuido significativamente a la educación superior en Córdoba.",
            valores: ["Fe católica", "Excelencia académica", "Formación integral", "Compromiso social", "Búsqueda de la verdad"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        },
        { 
          nombre: "Universidad del Sinú", 
          ciudad: "Montería", 
          tipo: "Privada", 
          puntajeMinimo: 250,
          informacion: {
            fundacion: 1974,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo regional.",
            vision: "Ser una universidad líder en educación superior, reconocida por su calidad académica y su compromiso con el desarrollo de Córdoba.",
            historia: "Fundada en 1974, la Universidad del Sinú ha sido pionera en la educación superior privada en Montería y el departamento de Córdoba.",
            valores: ["Calidad educativa", "Compromiso regional", "Innovación", "Ética profesional", "Desarrollo sostenible"],
            acreditacion: "Registro calificado vigente"
          }
        }
    ]
  },
  "Sucre": {
    zona: "Región Caribe",
    universidades: [
      { 
        nombre: "Universidad de Sucre", 
        ciudad: "Sincelejo", 
        tipo: "Pública", 
        puntajeMinimo: 270,
        informacion: {
          fundacion: 1977,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1977, es la principal universidad pública de Sucre. Ha sido fundamental en el desarrollo educativo, científico y cultural de la región, especialmente en Sincelejo y su área de influencia.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Diversidad", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Corporación Universitaria del Caribe", 
          ciudad: "Sincelejo", 
          tipo: "Privada", 
          puntajeMinimo: 240,
          informacion: {
            fundacion: 1995,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo regional.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su compromiso con el desarrollo de Sucre y la región Caribe.",
            historia: "Fundada en 1995, CECAR ha consolidado su presencia en Sucre como una institución comprometida con la formación profesional de calidad.",
            valores: ["Calidad educativa", "Compromiso regional", "Innovación", "Ética profesional", "Desarrollo sostenible"],
            acreditacion: "Registro calificado vigente"
          }
        }
    ]
  },
  "Meta": {
    zona: "Región Orinoquía",
    universidades: [
      { 
        nombre: "Universidad de los Llanos", 
        ciudad: "Villavicencio", 
        tipo: "Pública", 
        puntajeMinimo: 280,
        informacion: {
          fundacion: 1974,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1974, es la principal universidad pública de los Llanos Orientales. Ha sido fundamental en el desarrollo educativo, científico y cultural de la región de la Orinoquía colombiana.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Diversidad", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad Cooperativa de Colombia - Villavicencio", 
          ciudad: "Villavicencio", 
          tipo: "Privada", 
          puntajeMinimo: 260,
          informacion: {
            fundacion: 1985,
            mision: "Formar profesionales integrales con sentido cooperativo y solidario, comprometidos con el desarrollo sostenible y la transformación social.",
            vision: "Ser una universidad cooperativa líder en educación superior, reconocida por su calidad académica y compromiso social en los Llanos Orientales.",
            historia: "Seccional de Villavicencio de la Universidad Cooperativa de Colombia, establecida en 1985, ha contribuido al desarrollo educativo de los Llanos.",
            valores: ["Cooperación", "Solidaridad", "Responsabilidad social", "Calidad académica", "Desarrollo sostenible"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        },
        { 
          nombre: "Corporación Universitaria Minuto de Dios - Villavicencio", 
          ciudad: "Villavicencio", 
          tipo: "Privada", 
          puntajeMinimo: 240,
          informacion: {
            fundacion: 2000,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo humano y social.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su compromiso con el desarrollo de los Llanos Orientales.",
            historia: "Centro regional de UNIMINUTO establecido en 2000, ha contribuido significativamente a la educación superior en Meta con enfoque en desarrollo social.",
            valores: ["Desarrollo humano", "Compromiso social", "Calidad educativa", "Innovación", "Responsabilidad"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        }
    ]
  },
  "Boyacá": {
    zona: "Región Andina",
    universidades: [
      { 
        nombre: "Universidad Pedagógica y Tecnológica de Colombia", 
        ciudad: "Tunja", 
        tipo: "Pública", 
        puntajeMinimo: 300,
        informacion: {
          fundacion: 1953,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1953, es la principal universidad pública de Boyacá. Se ha destacado por su compromiso con la formación de educadores y profesionales en diversas áreas del conocimiento.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Innovación", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad de Boyacá", 
          ciudad: "Tunja", 
          tipo: "Privada", 
          puntajeMinimo: 270,
          informacion: {
            fundacion: 1979,
            mision: "Formar profesionales integrales y competentes, mediante procesos educativos de calidad que contribuyan al desarrollo regional y nacional.",
            vision: "Ser una universidad reconocida por su excelencia académica y su compromiso con el desarrollo sostenible de Boyacá y Colombia.",
            historia: "Fundada en 1979, la Universidad de Boyacá ha sido pionera en la educación superior privada en Tunja, destacándose en ciencias de la salud.",
            valores: ["Excelencia académica", "Compromiso social", "Integridad", "Innovación", "Desarrollo sostenible"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        },
        { 
          nombre: "Universidad Santo Tomás - Tunja", 
          ciudad: "Tunja", 
          tipo: "Privada", 
          puntajeMinimo: 260,
          informacion: {
            fundacion: 1996,
            mision: "Promover la formación integral de las personas en el campo de la educación superior mediante acciones y procesos de enseñanza-aprendizaje, investigación y proyección social.",
            vision: "Ser una universidad católica de excelencia educativa e investigativa, al servicio del país y de la Iglesia.",
            historia: "Seccional de Tunja de la Universidad Santo Tomás, establecida en 1996, ha contribuido significativamente a la educación superior en Boyacá.",
            valores: ["Humanismo cristiano", "Excelencia académica", "Responsabilidad social", "Integridad", "Búsqueda de la verdad"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        }
    ]
  },
  "Tolima": {
    zona: "Región Andina",
    universidades: [
      { 
        nombre: "Universidad del Tolima", 
        ciudad: "Ibagué", 
        tipo: "Pública", 
        puntajeMinimo: 290,
        informacion: {
          fundacion: 1945,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1945, es la principal universidad pública del Tolima. Ha sido fundamental en el desarrollo educativo, científico y cultural de la región central de Colombia.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Innovación", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad de Ibagué", 
        ciudad: "Ibagué", 
        tipo: "Privada", 
        puntajeMinimo: 310,
        informacion: {
          fundacion: 1980,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e innovación.",
          vision: "Ser una universidad reconocida por su excelencia académica, investigación aplicada y contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1980, es una universidad privada que se ha consolidado como una institución de alta calidad en la región del Tolima, reconocida por sus programas de pregrado y posgrado.",
          valores: ["Excelencia", "Integridad", "Innovación", "Responsabilidad social", "Compromiso", "Respeto"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Corporación Universitaria Minuto de Dios - Ibagué", 
          ciudad: "Ibagué", 
          tipo: "Privada", 
          puntajeMinimo: 250,
          informacion: {
            fundacion: 1998,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo humano y social.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su compromiso con el desarrollo del Tolima.",
            historia: "Centro regional de UNIMINUTO establecido en 1998, ha contribuido significativamente a la educación superior en Tolima con enfoque en desarrollo social.",
            valores: ["Desarrollo humano", "Compromiso social", "Calidad educativa", "Innovación", "Responsabilidad"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        }
    ]
  },
  "Huila": {
    zona: "Región Andina",
    universidades: [
      { 
        nombre: "Universidad Surcolombiana", 
        ciudad: "Neiva", 
        tipo: "Pública", 
        puntajeMinimo: 280,
        informacion: {
          fundacion: 1968,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1968, es la principal universidad pública del Huila. Ha sido fundamental en el desarrollo educativo, científico y cultural de la región surcolombiana.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Innovación", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Corporación Universitaria del Huila", 
          ciudad: "Neiva", 
          tipo: "Privada", 
          puntajeMinimo: 250,
          informacion: {
            fundacion: 1995,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo regional.",
            vision: "Ser una institución de educación superior reconocida por su calidad académica y su compromiso con el desarrollo del Huila.",
            historia: "Fundada en 1995, CORHUILA ha consolidado su presencia en el Huila como una institución comprometida con la formación profesional de calidad.",
            valores: ["Calidad educativa", "Compromiso regional", "Innovación", "Ética profesional", "Desarrollo sostenible"],
            acreditacion: "Registro calificado vigente"
          }
        },
        { 
          nombre: "Universidad Cooperativa de Colombia - Neiva", 
          ciudad: "Neiva", 
          tipo: "Privada", 
          puntajeMinimo: 240,
          informacion: {
            fundacion: 1987,
            mision: "Formar profesionales integrales con sentido cooperativo y solidario, comprometidos con el desarrollo sostenible y la transformación social.",
            vision: "Ser una universidad cooperativa líder en educación superior, reconocida por su calidad académica y compromiso social en el Huila.",
            historia: "Seccional de Neiva de la Universidad Cooperativa de Colombia, establecida en 1987, ha contribuido al desarrollo educativo del Huila.",
            valores: ["Cooperación", "Solidaridad", "Responsabilidad social", "Calidad académica", "Desarrollo sostenible"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        }
    ]
  },
  "Quindío": {
    zona: "Región Andina",
    universidades: [
      { 
        nombre: "Universidad del Quindío", 
        ciudad: "Armenia", 
        tipo: "Pública", 
        puntajeMinimo: 290,
        informacion: {
          fundacion: 1960,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1960, es la principal universidad pública del Quindío. Ha sido fundamental en el desarrollo educativo y científico de la región del Eje Cafetero.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Innovación", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad La Gran Colombia - Armenia", 
          ciudad: "Armenia", 
          tipo: "Privada", 
          puntajeMinimo: 270,
          informacion: {
            fundacion: 1995,
            mision: "Formar profesionales integrales y competentes, mediante procesos educativos de calidad que contribuyan al desarrollo regional y nacional.",
            vision: "Ser una universidad reconocida por su excelencia académica y su compromiso con el desarrollo sostenible del eje cafetero.",
            historia: "Seccional de Armenia de la Universidad La Gran Colombia, establecida en 1995, ha contribuido significativamente a la educación superior en Quindío.",
            valores: ["Excelencia académica", "Compromiso social", "Integridad", "Innovación", "Desarrollo sostenible"],
            acreditacion: "Registro calificado vigente"
          }
        },
        { 
          nombre: "Corporación Universitaria Alexander von Humboldt", 
          ciudad: "Armenia", 
          tipo: "Privada", 
          puntajeMinimo: 250,
          informacion: {
            fundacion: 1997,
            mision: "Formar profesionales competentes en ciencias ambientales y desarrollo sostenible, comprometidos con la conservación y el uso racional de los recursos naturales.",
            vision: "Ser una institución líder en educación ambiental y desarrollo sostenible, reconocida por su calidad académica e investigación.",
            historia: "Fundada en 1997, se especializa en ciencias ambientales y desarrollo sostenible, siendo pionera en educación ambiental en el eje cafetero.",
            valores: ["Sostenibilidad ambiental", "Innovación", "Compromiso social", "Calidad educativa", "Conservación"],
            acreditacion: "Registro calificado vigente"
          }
        }
    ]
  },
  "Caldas": {
    zona: "Región Andina",
    universidades: [
      { 
        nombre: "Universidad de Caldas", 
        ciudad: "Manizales", 
        tipo: "Pública", 
        puntajeMinimo: 300,
        informacion: {
          fundacion: 1943,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación y su contribución al desarrollo regional y nacional.",
          historia: "Fundada en 1943, es la principal universidad pública de Caldas. Ha sido fundamental en el desarrollo educativo y científico de la región del Eje Cafetero.",
          valores: ["Excelencia académica", "Compromiso social", "Integridad", "Innovación", "Responsabilidad", "Transparencia"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
        nombre: "Universidad Nacional de Colombia - Sede Manizales", 
        ciudad: "Manizales", 
        tipo: "Pública", 
        puntajeMinimo: 350,
        informacion: {
          fundacion: 1948,
          mision: "Contribuir a la elaboración y resignificación del proyecto de Nación, estudiar y enriquecer el patrimonio cultural, natural y ambiental del país, como universidad de la Nación forma a personas con capacidades y competencias que contribuyan al desarrollo del país.",
          vision: "Ser una universidad con reconocimiento nacional e internacional por la calidad y pertinencia de sus programas académicos, por su contribución a la construcción de la Nación, y por su compromiso con la paz y el desarrollo humano sostenible.",
          historia: "La sede Manizales fue fundada en 1948 como parte del sistema de la Universidad Nacional de Colombia. Es reconocida por su excelencia académica y su contribución al desarrollo científico y tecnológico de la región cafetera.",
          valores: ["Excelencia", "Ética", "Responsabilidad social", "Respeto por la diversidad", "Compromiso con la Nación", "Libertad de cátedra"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad Católica Luis Amigó - Manizales", 
          ciudad: "Manizales", 
          tipo: "Privada", 
          puntajeMinimo: 270,
          informacion: {
            fundacion: 1990,
            mision: "Evangelizar educando y educar evangelizando, mediante la formación integral de personas que contribuyan a la construcción de una sociedad justa y en paz.",
            vision: "Ser una universidad católica de alta calidad, reconocida nacional e internacionalmente por su excelencia académica y su compromiso social.",
            historia: "Seccional de Manizales de la Universidad Católica Luis Amigó, establecida en 1990, ha desarrollado una sólida tradición en educación superior con enfoque humanístico.",
            valores: ["Fe", "Esperanza", "Caridad", "Justicia", "Paz", "Excelencia académica"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        },
        { 
          nombre: "Universidad Autónoma de Manizales", 
          ciudad: "Manizales", 
          tipo: "Privada", 
          puntajeMinimo: 280,
          informacion: {
            fundacion: 1979,
            mision: "Formar profesionales competentes y ciudadanos responsables, mediante procesos educativos de calidad que contribuyan al desarrollo regional y nacional.",
            vision: "Ser una universidad reconocida por su excelencia académica, investigación e innovación en el eje cafetero y Colombia.",
            historia: "Fundada en 1979, la Universidad Autónoma de Manizales ha sido pionera en la educación superior privada en Caldas, destacándose en ciencias de la salud.",
            valores: ["Autonomía", "Excelencia académica", "Innovación", "Compromiso social", "Desarrollo sostenible"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        }
    ]
  },
  "Caquetá": {
    zona: "Región Amazonía",
    universidades: [
      { 
        nombre: "Universidad de la Amazonía", 
        ciudad: "Florencia", 
        tipo: "Pública", 
        puntajeMinimo: 270,
        informacion: {
          fundacion: 1971,
          mision: "Formar profesionales competentes e investigadores comprometidos con el desarrollo sostenible de la región amazónica, mediante programas académicos de alta calidad, investigación pertinente e interacción social efectiva.",
          vision: "Ser una universidad pública de excelencia, reconocida nacional e internacionalmente por la calidad de sus programas académicos, la pertinencia de su investigación amazónica y su contribución al desarrollo sostenible de la región.",
          historia: "Fundada en 1971, es la principal universidad pública de la región amazónica colombiana. Se ha especializado en el estudio y conservación de la biodiversidad amazónica y el desarrollo sostenible de la región.",
          valores: ["Excelencia académica", "Compromiso ambiental", "Integridad", "Diversidad", "Responsabilidad social", "Sostenibilidad"],
          acreditacion: "Acreditación Institucional de Alta Calidad"
        }
      },
      { 
          nombre: "Universidad Cooperativa de Colombia - Florencia", 
          ciudad: "Florencia", 
          tipo: "Privada", 
          puntajeMinimo: 240,
          informacion: {
            fundacion: 1990,
            mision: "Formar profesionales integrales con sentido cooperativo y solidario, comprometidos con el desarrollo sostenible y la transformación social.",
            vision: "Ser una universidad cooperativa líder en educación superior, reconocida por su calidad académica y compromiso social en la región amazónica.",
            historia: "Seccional de Florencia de la Universidad Cooperativa de Colombia, establecida en 1990, ha contribuido al desarrollo educativo de Caquetá y la región amazónica.",
            valores: ["Cooperación", "Solidaridad", "Responsabilidad social", "Calidad académica", "Desarrollo sostenible"],
            acreditacion: "Acreditación institucional de alta calidad"
          }
        }
    ]
  }
}

const UniversidadesPage = () => {
  // Calcular estadísticas generales
  const estadisticas = useMemo(() => {
    let totalUniversidades = 0
    let universidadesPublicas = 0
    let universidadesPrivadas = 0
    const universidadesPorRegion: Record<string, number> = {}
    
    Object.values(universidadesPorDepartamento).forEach(departamento => {
      totalUniversidades += departamento.universidades.length
      
      // Contar por región
      if (!universidadesPorRegion[departamento.zona]) {
        universidadesPorRegion[departamento.zona] = 0
      }
      universidadesPorRegion[departamento.zona] += departamento.universidades.length
      
      // Contar por tipo
      departamento.universidades.forEach(universidad => {
        if (universidad.tipo === 'Pública') {
          universidadesPublicas++
        } else {
          universidadesPrivadas++
        }
      })
    })
    
    return {
      total: totalUniversidades,
      publicas: universidadesPublicas,
      privadas: universidadesPrivadas,
      porRegion: universidadesPorRegion
    }
  }, [])

  // Organizar universidades por región
  const universidadesPorRegion = useMemo(() => {
    const regiones: Record<string, Array<{ departamento: string, data: DepartamentoData }>> = {}
    
    Object.entries(universidadesPorDepartamento).forEach(([departamento, data]) => {
      if (!regiones[data.zona]) {
        regiones[data.zona] = []
      }
      regiones[data.zona].push({ departamento, data })
    })
    
    return regiones
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Universidades de Colombia
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Información completa de todas las universidades registradas en nuestra base de datos. 
            Conoce las opciones educativas disponibles en todo el país.
          </p>
        </div>

        {/* Estadísticas Generales */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Estadísticas Generales</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">{estadisticas.total}</div>
              <div className="text-gray-600">Total Universidades</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">{estadisticas.publicas}</div>
              <div className="text-gray-600">Universidades Públicas</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">{estadisticas.privadas}</div>
              <div className="text-gray-600">Universidades Privadas</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-3xl font-bold text-orange-600">{Object.keys(universidadesPorDepartamento).length}</div>
              <div className="text-gray-600">Departamentos</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {Object.entries(estadisticas.porRegion).map(([region, cantidad]) => (
              <div key={region} className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-xl font-bold text-gray-800">{cantidad}</div>
                <div className="text-sm text-gray-600">{region}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Universidades por Región */}
        {Object.entries(universidadesPorRegion).map(([region, departamentos]) => (
          <div key={region} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-blue-500 pb-2">
              {region}
            </h2>
            
            {departamentos.map(({ departamento, data }) => (
              <div key={departamento} className="mb-8">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-lg mr-3">
                    {departamento}
                  </span>
                  <span className="text-sm text-gray-500">
                    ({data.universidades.length} universidades)
                  </span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.universidades.map((universidad, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition duration-300">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-lg font-bold text-gray-900 leading-tight">
                          {universidad.nombre}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          universidad.tipo === 'Pública' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {universidad.tipo}
                        </span>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <p className="text-gray-600">
                          <span className="font-medium">📍 Ciudad:</span> {universidad.ciudad}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-medium">📊 Puntaje mínimo:</span> {universidad.puntajeMinimo}
                        </p>
                        
                        {universidad.informacion && (
                          <>
                            <p className="text-gray-600">
                              <span className="font-medium">📅 Fundada en:</span> {universidad.informacion.fundacion}
                            </p>
                            
                            <div className="mt-3">
                              <p className="font-medium text-gray-700 mb-2">🎯 Misión:</p>
                              <p className="text-sm text-gray-600 leading-relaxed">
                                {universidad.informacion.mision.length > 150 
                                  ? `${universidad.informacion.mision.substring(0, 150)}...` 
                                  : universidad.informacion.mision}
                              </p>
                            </div>
                            
                            <div className="mt-3">
                              <p className="font-medium text-gray-700 mb-2">💎 Valores:</p>
                              <div className="flex flex-wrap gap-1">
                                {universidad.informacion.valores.slice(0, 3).map((valor, idx) => (
                                  <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                                    {valor}
                                  </span>
                                ))}
                                {universidad.informacion.valores.length > 3 && (
                                  <span className="text-xs text-blue-600">
                                    +{universidad.informacion.valores.length - 3} más
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            {universidad.informacion.acreditacion && (
                              <div className="mt-3">
                                <p className="font-medium text-gray-700 mb-2">🏆 Acreditación:</p>
                                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                                  {universidad.informacion.acreditacion}
                                </span>
                              </div>
                            )}
                          </>
                        )}
                        
                        {!universidad.informacion && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600 italic">
                              Información institucional detallada próximamente disponible
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex justify-between items-center">
                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                          universidad.puntajeMinimo >= 350 
                            ? 'bg-red-100 text-red-800' 
                            : universidad.puntajeMinimo >= 300 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {universidad.puntajeMinimo >= 350 ? 'Alto' : universidad.puntajeMinimo >= 300 ? 'Medio' : 'Accesible'}
                        </div>
                        <Link 
                          href={`/universidad/${encodeURIComponent(universidad.nombre)}`}
                          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300 text-sm inline-block text-center"
                        >
                          Ver Más
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default UniversidadesPage