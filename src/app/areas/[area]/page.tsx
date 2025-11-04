"use client";

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Carrera {
  nombre: string;
  facultad: string;
  duracion: string;
  modalidad: string;
  puntajeMinimo: number;
  nivel: string;
}

interface Universidad {
  nombre: string;
  ciudad: string;
  departamento: string;
  tipo: string;
  descripcion: string;
  carreras: Carrera[];
}

const areasData = {
  tecnologia: {
    title: "Tecnología",
    icon: "💻",
    color: "from-blue-500 to-blue-600",
    description: "Explora carreras en el mundo de la tecnología, programación, sistemas y desarrollo digital.",
    keywords: ["Sistemas", "Computación", "Software", "Tecnología", "Informática", "Electrónica", "Telecomunicaciones"]
  },
  salud: {
    title: "Salud",
    icon: "🏥",
    color: "from-green-500 to-green-600",
    description: "Descubre carreras dedicadas al cuidado de la salud y el bienestar humano.",
    keywords: ["Medicina", "Enfermería", "Odontología", "Fisioterapia", "Terapia", "Nutrición", "Salud", "Biomédica"]
  },
  derecho: {
    title: "Derecho",
    icon: "⚖️",
    color: "from-purple-500 to-purple-600",
    description: "Conoce las carreras relacionadas con la justicia, leyes y ciencias jurídicas.",
    keywords: ["Derecho", "Jurídicas", "Ciencias Políticas", "Criminología"]
  },
  arte: {
    title: "Arte y Diseño",
    icon: "🎨",
    color: "from-orange-500 to-orange-600",
    description: "Explora carreras creativas en arte, diseño y expresión visual.",
    keywords: ["Diseño", "Arte", "Artes", "Música", "Cine", "Televisión", "Gráfico", "Industrial", "Plásticas"]
  },
  ingenieria: {
    title: "Ingeniería",
    icon: "🔧",
    color: "from-red-500 to-red-600",
    description: "Descubre las diferentes ramas de la ingeniería y construcción.",
    keywords: ["Ingeniería", "Civil", "Industrial", "Mecánica", "Eléctrica", "Química", "Ambiental", "Petróleos", "Materiales", "Mecatrónica", "Alimentos"]
  },
  negocios: {
    title: "Negocios",
    icon: "💼",
    color: "from-indigo-500 to-indigo-600",
    description: "Explora carreras en administración, finanzas y mundo empresarial.",
    keywords: ["Administración", "Negocios", "Finanzas", "Economía", "Contaduría", "Marketing", "Empresariales"]
  },
  ciencias: {
    title: "Ciencias",
    icon: "🔬",
    color: "from-teal-500 to-teal-600",
    description: "Conoce carreras en ciencias naturales, investigación y desarrollo científico.",
    keywords: ["Biología", "Química", "Física", "Matemáticas", "Estadística", "Geología", "Ciencias", "Biotecnología", "Ambientales"]
  },
  educacion: {
    title: "Educación",
    icon: "📚",
    color: "from-pink-500 to-pink-600",
    description: "Descubre carreras dedicadas a la enseñanza y formación educativa.",
    keywords: ["Educación", "Licenciatura", "Pedagogía", "Enseñanza"]
  }
};

// Datos simulados de universidades (en una app real, esto vendría de una API)
const universidadesData: Record<string, Universidad> = {
  "Universidad Nacional de Colombia": {
    nombre: "Universidad Nacional de Colombia",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Pública",
    descripcion: "La universidad más importante de Colombia, reconocida por su excelencia académica y diversidad de programas.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 450, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Artes", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Artes", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Licenciatura en Matemáticas", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Pedagogía", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 375, nivel: "Pregrado" }
    ]
  },
  "Universidad de Antioquia": {
    nombre: "Universidad de Antioquia",
    ciudad: "Medellín",
    departamento: "Antioquia",
    tipo: "Pública",
    descripcion: "Una de las universidades públicas más prestigiosas de Colombia.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Facultad de Odontología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Artes Integradas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Educación", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias Exactas y Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Química", facultad: "Facultad de Ciencias Exactas y Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 315, nivel: "Pregrado" },
      { nombre: "Física", facultad: "Facultad de Ciencias Exactas y Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 325, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 335, nivel: "Pregrado" }
    ]
  },
  "Universidad Javeriana": {
    nombre: "Pontificia Universidad Javeriana",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada de prestigio con excelencia académica y formación integral.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Ciencias Jurídicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Ciencias Políticas y Relaciones Internacionales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 420, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Arquitectura y Diseño", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Diseño Industrial", facultad: "Facultad de Arquitectura y Diseño", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Arquitectura y Diseño", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Química", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 355, nivel: "Pregrado" },
      { nombre: "Matemáticas", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación Básica", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Licenciatura en Pedagogía Infantil", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 315, nivel: "Pregrado" }
    ]
  },
  "Universidad de los Andes": {
    nombre: "Universidad de los Andes",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada de élite reconocida por su excelencia académica e investigación.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 420, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 410, nivel: "Pregrado" },
      { nombre: "Administración", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Diseño", facultad: "Facultad de Arquitectura y Diseño", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Arquitectura y Diseño", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Arte", facultad: "Facultad de Artes y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Química", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 395, nivel: "Pregrado" },
      { nombre: "Física", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Matemáticas", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 385, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Pedagogía", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 365, nivel: "Pregrado" }
    ]
  },
  "Universidad Externado de Colombia": {
    nombre: "Universidad Externado de Colombia",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad especializada en ciencias sociales y jurídicas con gran tradición.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Finanzas, Gobierno y Relaciones Internacionales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Administración de Empresas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Economía", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 325, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación Preescolar", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" }
    ]
  },
  "Universidad del Rosario": {
    nombre: "Universidad del Rosario",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada con tradición en formación de líderes y excelencia académica.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Jurisprudencia", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Ciencia Política, Gobierno y Relaciones Internacionales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "Escuela de Medicina y Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 410, nivel: "Pregrado" },
      { nombre: "Administración de Negocios Internacionales", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Pedagogía", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 365, nivel: "Pregrado" }
    ]
  },
  "Universidad Libre": {
    nombre: "Universidad Libre",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada con amplia tradición en la formación jurídica en Colombia.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "6 años", modalidad: "Nocturna", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Derecho", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Contaduría Pública", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" }
    ]
  },
  "Universidad Santo Tomás": {
    nombre: "Universidad Santo Tomás",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad católica con formación integral y sólida tradición académica.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "6 años", modalidad: "Nocturna", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Gobierno y Relaciones Internacionales", facultad: "Facultad de Sociología", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Negocios Internacionales", facultad: "Facultad de Negocios Internacionales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 325, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación Preescolar", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" }
    ]
  },
  "Universidad de La Sabana": {
    nombre: "Universidad de La Sabana",
    ciudad: "Chía",
    departamento: "Cundinamarca",
    tipo: "Privada",
    descripcion: "Universidad privada reconocida por su calidad académica y formación integral.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho y Ciencias Políticas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Derecho y Ciencias Políticas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Administración de Instituciones de Servicios", facultad: "Escuela Internacional de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Escuela Internacional de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Escuela Internacional de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 345, nivel: "Pregrado" },
      { nombre: "Negocios Internacionales", facultad: "Escuela Internacional de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 355, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Licenciatura en Pedagogía Infantil", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 335, nivel: "Pregrado" }
    ]
  },
  "Universidad EAFIT": {
    nombre: "Universidad EAFIT",
    ciudad: "Medellín",
    departamento: "Antioquia",
    tipo: "Privada",
    descripcion: "Universidad privada de excelencia académica con enfoque en innovación.",
    carreras: [
      { nombre: "Derecho", facultad: "Escuela de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Escuela de Ciencias y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Administración de Negocios", facultad: "Escuela de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Escuela de Ciencias y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Pedagogía", facultad: "Escuela de Ciencias y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 345, nivel: "Pregrado" }
    ]
  },
  "Universidad Pontificia Bolivariana": {
    nombre: "Universidad Pontificia Bolivariana",
    ciudad: "Medellín",
    departamento: "Antioquia",
    tipo: "Privada",
    descripcion: "Universidad católica con tradición en formación integral y excelencia académica.",
    carreras: [
      { nombre: "Derecho", facultad: "Escuela de Derecho y Ciencias Políticas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Escuela de Derecho y Ciencias Políticas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Escuela de Economía, Administración y Negocios", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Escuela de Arquitectura y Diseño", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Diseño Industrial", facultad: "Escuela de Arquitectura y Diseño", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Escuela de Arquitectura y Diseño", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 355, nivel: "Pregrado" },
      { nombre: "Ingeniería de Telecomunicaciones", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" }
    ]
  },
  "Universidad del Valle": {
    nombre: "Universidad del Valle",
    ciudad: "Cali",
    departamento: "Valle del Cauca",
    tipo: "Pública",
    descripcion: "Universidad pública de gran prestigio en el suroccidente colombiano.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Humanidades", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "Facultad de Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Artes Integradas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Artes Plásticas", facultad: "Facultad de Artes Integradas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Artes Integradas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 345, nivel: "Pregrado" },
      { nombre: "Tecnología en Desarrollo de Software", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Tecnológico" }
    ]
  },
  "Universidad Icesi": {
    nombre: "Universidad Icesi",
    ciudad: "Cali",
    departamento: "Valle del Cauca",
    tipo: "Privada",
    descripcion: "Universidad privada reconocida por su calidad académica y enfoque empresarial.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho y Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Derecho y Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Administrativas y Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" }
    ]
  },
  "Universidad del Norte": {
    nombre: "Universidad del Norte",
    ciudad: "Barranquilla",
    departamento: "Atlántico",
    tipo: "Privada",
    descripcion: "Universidad privada líder en la región Caribe con excelencia académica.",
    carreras: [
      { nombre: "Derecho", facultad: "División de Humanidades y Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "División de Humanidades y Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "División de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Escuela de Negocios", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "División de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "División de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 355, nivel: "Pregrado" },
      { nombre: "Ingeniería de Computación", facultad: "División de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" }
    ]
  },
  "Universidad Simón Bolívar": {
    nombre: "Universidad Simón Bolívar",
    ciudad: "Barranquilla",
    departamento: "Atlántico",
    tipo: "Privada",
    descripcion: "Universidad privada con amplia oferta académica en la región Caribe.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "6 años", modalidad: "Nocturna", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Administración y Negocios", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Tecnología en Desarrollo de Software", facultad: "Facultad de Ingenierías", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Tecnológico" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 315, nivel: "Pregrado" }
    ]
  },
  "Universidad Sergio Arboleda": {
    nombre: "Universidad Sergio Arboleda",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada con enfoque en formación integral y excelencia académica.",
    carreras: [
      { nombre: "Derecho", facultad: "Escuela de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Escuela de Derecho", duracion: "6 años", modalidad: "Nocturna", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Escuela de Política y Relaciones Internacionales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Criminología", facultad: "Escuela de Derecho", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Escuela de Artes y Letras", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Comunicación Social", facultad: "Escuela de Artes y Letras", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" }
    ]
  },
  "Universidad Católica de Colombia": {
    nombre: "Universidad Católica de Colombia",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad católica con tradición en formación jurídica y humanística.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "6 años", modalidad: "Nocturna", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Diseño", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" }
    ]
  },
  "Universidad de Cartagena": {
    nombre: "Universidad de Cartagena",
    ciudad: "Cartagena",
    departamento: "Bolívar",
    tipo: "Pública",
    descripcion: "Universidad pública con tradición histórica en la región Caribe.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho y Ciencias Políticas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Derecho y Ciencias Políticas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" }
    ]
  },
  "Universidad de Caldas": {
    nombre: "Universidad de Caldas",
    ciudad: "Manizales",
    departamento: "Caldas",
    tipo: "Pública",
    descripcion: "Universidad pública regional con amplia tradición académica.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Medicina Veterinaria", facultad: "Facultad de Ciencias Agropecuarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Contables, Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Diseño Visual", facultad: "Facultad de Artes y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Artes Plásticas", facultad: "Facultad de Artes y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "Facultad de Ciencias para la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias para la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Ciencias para la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" }
    ]
  },
  "Universidad Católica Luis Amigó": {
    nombre: "Universidad Católica Luis Amigó",
    ciudad: "Medellín",
    departamento: "Antioquia",
    tipo: "Privada",
    descripcion: "Universidad católica con enfoque en formación integral y valores.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho y Ciencias Políticas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho y Ciencias Políticas", duracion: "6 años", modalidad: "Nocturna", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Derecho y Ciencias Políticas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Psicología y Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Terapia Ocupacional", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 315, nivel: "Pregrado" }
    ]
  },
  "Universidad de Nariño": {
    nombre: "Universidad de Nariño",
    ciudad: "Pasto",
    departamento: "Nariño",
    tipo: "Pública",
    descripcion: "Universidad pública del suroccidente colombiano con tradición regional.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho y Ciencias Políticas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Derecho y Ciencias Políticas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Zootecnia", facultad: "Facultad de Ciencias Pecuarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" }
    ]
  },
  "Universidad Tecnológica de Pereira": {
    nombre: "Universidad Tecnológica de Pereira",
    ciudad: "Pereira",
    departamento: "Risaralda",
    tipo: "Pública",
    descripcion: "Universidad pública tecnológica reconocida por su excelencia en ingeniería y tecnología.",
    carreras: [
      { nombre: "Ingeniería de Sistemas y Computación", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Tecnología en Desarrollo de Software", facultad: "Facultad de Tecnologías", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Tecnológico" },
      { nombre: "Tecnología en Sistemas de Información", facultad: "Facultad de Tecnologías", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Tecnológico" },
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" }
    ]
  },
  "Universidad Distrital Francisco José de Caldas": {
    nombre: "Universidad Distrital Francisco José de Caldas",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Pública",
    descripcion: "Universidad pública distrital especializada en ingeniería y tecnología.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Tecnología en Sistematización de Datos", facultad: "Facultad Tecnológica", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Tecnológico" },
      { nombre: "Tecnología en Electrónica", facultad: "Facultad Tecnológica", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Tecnológico" }
    ]
  },
  "Universidad Minuto de Dios": {
    nombre: "Universidad Minuto de Dios",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada con enfoque social y amplia cobertura nacional.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Ciencias de la Comunicación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Tecnología en Informática", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Tecnológico" },
      { nombre: "Tecnología en Desarrollo de Software", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Virtual", puntajeMinimo: 240, nivel: "Tecnológico" },
      { nombre: "Especialización en Desarrollo de Software", facultad: "Facultad de Ingeniería", duracion: "1 año", modalidad: "Virtual", puntajeMinimo: 0, nivel: "Especialización" }
    ]
  },
  "Universidad Cooperativa de Colombia": {
    nombre: "Universidad Cooperativa de Colombia",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad cooperativa con amplia cobertura nacional y programas tecnológicos.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Tecnología en Sistemas", facultad: "Facultad de Ingenierías", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Tecnológico" },
      { nombre: "Tecnología en Desarrollo de Software", facultad: "Facultad de Ingenierías", duracion: "3 años", modalidad: "Virtual", puntajeMinimo: 240, nivel: "Tecnológico" }
    ]
  },
  "Universidad Autónoma de Bucaramanga": {
    nombre: "Universidad Autónoma de Bucaramanga",
    ciudad: "Bucaramanga",
    departamento: "Santander",
    tipo: "Privada",
    descripcion: "Universidad privada reconocida por su calidad académica en el oriente colombiano.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Tecnología en Desarrollo de Sistemas", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Tecnológico" },
      { nombre: "Derecho", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" }
    ]
  },
  "Universidad de San Buenaventura": {
    nombre: "Universidad de San Buenaventura",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad franciscana con tradición en formación integral y tecnológica.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 315, nivel: "Pregrado" },
      { nombre: "Tecnología en Informática", facultad: "Facultad de Ingenierías", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Tecnológico" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Artes Integradas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Artes Plásticas", facultad: "Facultad de Artes Integradas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" }
    ]
  },
  "Universidad de Medellín": {
    nombre: "Universidad de Medellín",
    ciudad: "Medellín",
    departamento: "Antioquia",
    tipo: "Privada",
    descripcion: "Universidad privada con reconocimiento en ingeniería y tecnología.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Ingeniería en Informática", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 345, nivel: "Pregrado" },
      { nombre: "Tecnología en Informática", facultad: "Facultad de Ingenierías", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Tecnológico" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ciencias Políticas", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" }
    ]
  },
  "Universidad El Bosque": {
    nombre: "Universidad El Bosque",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada con programas innovadores en tecnología y salud.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 325, nivel: "Pregrado" },
      { nombre: "Tecnología en Sistemas", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Tecnológico" },
      { nombre: "Derecho", facultad: "Facultad de Jurisprudencia", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Criminología", facultad: "Facultad de Derecho", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación Preescolar", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación Especial", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 275, nivel: "Pregrado" }
    ]
  },
  "Universidad Antonio Nariño": {
    nombre: "Universidad Antonio Nariño",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada con programas de ingeniería y tecnología.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería de Sistemas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería Electrónica", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 295, nivel: "Pregrado" },
      { nombre: "Tecnología en Desarrollo de Software", facultad: "Facultad de Ingeniería de Sistemas", duracion: "3 años", modalidad: "Virtual", puntajeMinimo: 250, nivel: "Tecnológico" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Artes", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Artes", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" }
    ]
  },
  "Universidad Central": {
    nombre: "Universidad Central",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada con programas de calidad en ingeniería y tecnología.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería y Ciencias Básicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería y Ciencias Básicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 315, nivel: "Pregrado" },
      { nombre: "Tecnología en Informática", facultad: "Facultad de Ingeniería y Ciencias Básicas", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Tecnológico" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Ciencias Sociales, Humanidades y Arte", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Artes Visuales", facultad: "Facultad de Ciencias Sociales, Humanidades y Arte", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería y Ciencias Básicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería y Ciencias Básicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 325, nivel: "Pregrado" }
    ]
  },
  "Universidad de Ibagué": {
    nombre: "Universidad de Ibagué",
    ciudad: "Ibagué",
    departamento: "Tolima",
    tipo: "Privada",
    descripcion: "Universidad privada regional con programas de calidad en ingeniería.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 325, nivel: "Pregrado" },
      { nombre: "Tecnología en Desarrollo de Software", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Tecnológico" },
      { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 335, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecánica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" }
    ]
  },
  "Universidad CES": {
    nombre: "Universidad CES",
    ciudad: "Medellín",
    departamento: "Antioquia",
    tipo: "Privada",
    descripcion: "Universidad privada especializada en ciencias de la salud con alta calidad académica.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Facultad de Odontología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Enfermería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Psicología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Medicina Veterinaria", facultad: "Facultad de Medicina Veterinaria y Zootecnia", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Nutrición y Dietética", facultad: "Facultad de Ciencias de la Nutrición y los Alimentos", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Biomédica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Ingeniería de Alimentos", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" }
    ]
  },
  "Universidad de Córdoba": {
    nombre: "Universidad de Córdoba",
    ciudad: "Montería",
    departamento: "Córdoba",
    tipo: "Pública",
    descripcion: "Universidad pública regional con programas de salud y medicina veterinaria.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Medicina Veterinaria y Zootecnia", facultad: "Facultad de Medicina Veterinaria y Zootecnia", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Bacteriología", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación Básica", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Licenciatura en Ciencias Naturales", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 275, nivel: "Pregrado" }
    ]
  },
  "Universidad de Sucre": {
    nombre: "Universidad de Sucre",
    ciudad: "Sincelejo",
    departamento: "Sucre",
    tipo: "Pública",
    descripcion: "Universidad pública de la región Caribe con programas de salud y ciencias agropecuarias.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Bacteriología", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Medicina Veterinaria y Zootecnia", facultad: "Facultad de Ciencias Agropecuarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 275, nivel: "Pregrado" }
    ]
  },
  "Universidad Manuela Beltrán": {
    nombre: "Universidad Manuela Beltrán",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    tipo: "Privada",
    descripcion: "Universidad privada con programas de salud y formación profesional integral.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Facultad de Odontología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Bacteriología y Laboratorio Clínico", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas, Administrativas y Contables", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación Básica", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Licenciatura en Pedagogía Infantil", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 305, nivel: "Pregrado" }
    ]
  },
  "Universidad de Santander": {
    nombre: "Universidad de Santander",
    ciudad: "Bucaramanga",
    departamento: "Santander",
    tipo: "Privada",
    descripcion: "Universidad privada con programas de salud y medicina de calidad.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Facultad de Odontología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Negocios Internacionales", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Licenciatura en Pedagogía Infantil", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 295, nivel: "Pregrado" }
    ]
  },
  "Universidad de La Guajira": {
    nombre: "Universidad de La Guajira",
    ciudad: "Riohacha",
    departamento: "La Guajira",
    tipo: "Pública",
    descripcion: "Universidad pública de la región Caribe con programas de salud y formación profesional.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Ciencias Sociales y Humanas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Trabajo Social", facultad: "Facultad de Ciencias Sociales y Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Nutrición y Dietética", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 285, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 275, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Pedagogía", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 265, nivel: "Pregrado" }
    ]
  },
  "Universidad del Magdalena": {
    nombre: "Universidad del Magdalena",
    ciudad: "Santa Marta",
    departamento: "Magdalena",
    tipo: "Pública",
    descripcion: "Universidad pública de la región Caribe con programas de salud y ciencias naturales.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Ciencias de la Educación", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Bacteriología", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 285, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias Básicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Química", facultad: "Facultad de Ciencias Básicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 295, nivel: "Pregrado" },
      { nombre: "Ciencias Ambientales", facultad: "Facultad de Ciencias Básicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Empresariales y Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 285, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Ciencias Empresariales y Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 285, nivel: "Pregrado" },
      { nombre: "Licenciatura en Pedagogía Infantil", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" }
    ]
  },
  "Universidad de Pamplona": {
    nombre: "Universidad de Pamplona",
    ciudad: "Pamplona",
    departamento: "Norte de Santander",
    tipo: "Pública",
    descripcion: "Universidad pública con programas de salud y formación profesional en la región fronteriza.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 335, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 285, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 295, nivel: "Pregrado" },
      { nombre: "Terapia Ocupacional", facultad: "Facultad de Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Nutrición y Dietética", facultad: "Facultad de Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas y Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 275, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas y Empresariales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 275, nivel: "Pregrado" },
      { nombre: "Pedagogía", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" }
    ]
  },
  "Universidad Metropolitana": {
    nombre: "Universidad Metropolitana",
    ciudad: "Barranquilla",
    departamento: "Atlántico",
    tipo: "Privada",
    descripcion: "Universidad privada de la región Caribe con programas de salud de alta calidad.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Ciencias Sociales y Humanas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 315, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Negocios Internacionales", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 325, nivel: "Pregrado" },
      { nombre: "Marketing", facultad: "Facultad de Ciencias Económicas y Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 315, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 315, nivel: "Pregrado" },
      { nombre: "Licenciatura en Pedagogía Infantil", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" }
    ]
  }
};

export default function AreaPage() {
  const params = useParams();
  const router = useRouter();
  const area = params.area as string;
  const [carrerasEncontradas, setCarrerasEncontradas] = useState<Array<{carrera: Carrera, universidad: Universidad}>>([]);
  const [isLoading, setIsLoading] = useState(true);

  const areaInfo = areasData[area as keyof typeof areasData];

  useEffect(() => {
    if (!areaInfo) {
      router.push('/');
      return;
    }

    // Simular búsqueda de carreras
    const buscarCarreras = () => {
      const resultados: Array<{carrera: Carrera, universidad: Universidad}> = [];
      
      Object.values(universidadesData).forEach(universidad => {
        universidad.carreras.forEach(carrera => {
          const coincide = areaInfo.keywords.some(keyword => 
            carrera.nombre.toLowerCase().includes(keyword.toLowerCase()) ||
            carrera.facultad.toLowerCase().includes(keyword.toLowerCase())
          );
          
          if (coincide) {
            resultados.push({ carrera, universidad });
          }
        });
      });

      setCarrerasEncontradas(resultados);
      setIsLoading(false);
    };

    setTimeout(buscarCarreras, 500); // Simular delay de carga
  }, [area, areaInfo, router]);

  if (!areaInfo) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600 mx-auto"></div>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">Buscando carreras en {areaInfo.title}</h2>
          <p className="text-gray-600 mt-2">Explorando las mejores opciones para ti...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className={`bg-gradient-to-r ${areaInfo.color} text-white py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-6xl mb-4">{areaInfo.icon}</div>
            <h1 className="text-4xl font-bold mb-4">{areaInfo.title}</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">{areaInfo.description}</p>
            <div className="mt-6">
              <Link 
                href="/"
                className="inline-flex items-center px-6 py-3 bg-white text-gray-800 rounded-lg hover:bg-gray-100 transition duration-300 font-medium"
              >
                ← Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Estadísticas */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Carreras Encontradas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{carrerasEncontradas.length}</div>
                <div className="text-gray-600">Carreras disponibles</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{new Set(carrerasEncontradas.map(item => item.universidad.nombre)).size}</div>
                <div className="text-gray-600">Universidades</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">{new Set(carrerasEncontradas.map(item => item.carrera.modalidad)).size}</div>
                <div className="text-gray-600">Modalidades</div>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de carreras */}
        <div className="space-y-6">
          {carrerasEncontradas.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.carrera.nombre}</h3>
                    <p className="text-gray-600">{item.carrera.facultad}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      item.universidad.tipo === 'Pública' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {item.universidad.tipo}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-500">🏛️</span>
                    <span className="text-sm text-gray-700">{item.universidad.nombre}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-500">📍</span>
                    <span className="text-sm text-gray-700">{item.universidad.ciudad}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-500">⏱️</span>
                    <span className="text-sm text-gray-700">{item.carrera.duracion}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-500">📊</span>
                    <span className="text-sm text-gray-700">Min: {item.carrera.puntajeMinimo} pts</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">{item.carrera.modalidad}</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">{item.carrera.nivel}</span>
                  </div>
                  <Link 
                    href={`/universidad/${encodeURIComponent(item.universidad.nombre)}`}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition duration-300 font-medium"
                  >
                    Ver Universidad
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {carrerasEncontradas.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No se encontraron carreras</h3>
            <p className="text-gray-600">No hay carreras disponibles en esta área actualmente.</p>
          </div>
        )}
      </div>
    </div>
  );
}