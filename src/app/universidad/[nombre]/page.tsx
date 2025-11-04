'use client'
import React, { useState, useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

// Tipos de datos
interface Carrera {
  nombre: string
  facultad: string
  duracion: string
  modalidad: 'Presencial' | 'Virtual' | 'Semipresencial'
  puntajeMinimo: number
  nivel: 'Pregrado' | 'Posgrado' | 'Técnico' | 'Tecnológico'
}

interface UniversidadDetalle {
  nombre: string
  ciudad: string
  departamento: string
  zona: string
  tipo: 'Pública' | 'Privada'
  descripcion: string
  carreras: Carrera[]
}

// Base de datos de universidades con sus carreras
const universidadesDetalle: Record<string, UniversidadDetalle> = {
  "Universidad Nacional de Colombia": {
    nombre: "Universidad Nacional de Colombia",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    zona: "Región Andina",
    tipo: "Pública",
    descripcion: "La Universidad Nacional de Colombia es la principal institución de educación superior del país, reconocida por su excelencia académica y investigación.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Ciencias Humanas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Artes", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Ingeniería Química", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Comunicación Social", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecánica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería Eléctrica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Enfermería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Facultad de Odontología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Veterinaria", facultad: "Facultad de Medicina Veterinaria", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Farmacia", facultad: "Facultad de Ciencias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Trabajo Social", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Sociología", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Filosofía", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Historia", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Geografía", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Matemáticas", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Física", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Química", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Estadística", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Geología", facultad: "Facultad de Ciencias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería Agrícola", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Zootecnia", facultad: "Facultad de Medicina Veterinaria", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Agronomía", facultad: "Facultad de Ciencias Agrarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería Forestal", facultad: "Facultad de Ciencias Agrarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Artes", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Diseño Industrial", facultad: "Facultad de Artes", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Música", facultad: "Facultad de Artes", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Artes Plásticas", facultad: "Facultad de Artes", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Cine y Televisión", facultad: "Facultad de Artes", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Lingüística", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Literatura", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Antropología", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      // Más Ingenierías
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería de Telecomunicaciones", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería Biomédica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Ingeniería de Materiales", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería Ambiental", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Ingeniería de Petróleos", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecatrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería de Alimentos", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Ingeniería Catastral y Geodesia", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      // Más Ciencias de la Salud
      { nombre: "Fisioterapia", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Terapia Ocupacional", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Fonoaudiología", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Nutrición y Dietética", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" }
    ]
  },
  "Universidad de los Andes": {
    nombre: "Universidad de los Andes",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    zona: "Región Andina",
    tipo: "Privada",
    descripcion: "Universidad privada de alta calidad académica, reconocida internacionalmente por su excelencia en investigación y formación profesional.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 420, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas y Computación", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Economía", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 410, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 420, nivel: "Pregrado" },
      { nombre: "Administración", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Arquitectura y Diseño", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Ingeniería Biomédica", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 410, nivel: "Pregrado" },
      { nombre: "Diseño", facultad: "Facultad de Arquitectura y Diseño", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Matemáticas", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecánica", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Ingeniería Eléctrica", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Ingeniería Química", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Física", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Química", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Microbiología", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Geociencias", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ciencia Política", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Antropología", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Historia", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Filosofía", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Literatura", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Lenguas y Cultura", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Arte", facultad: "Facultad de Artes y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Historia del Arte", facultad: "Facultad de Artes y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Música", facultad: "Facultad de Artes y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Gobierno y Asuntos Públicos", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Finanzas y Relaciones Internacionales", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Marketing", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ingeniería Ambiental", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      // Más Ingenierías
      { nombre: "Ingeniería de Petróleos", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 410, nivel: "Pregrado" },
      { nombre: "Ingeniería de Materiales", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecatrónica", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 410, nivel: "Pregrado" },
      { nombre: "Ingeniería de Alimentos", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      // Más Ciencias de la Salud
      { nombre: "Enfermería", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      { nombre: "Terapia Ocupacional", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Nutrición y Dietética", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      // Más Ciencias Sociales
      { nombre: "Sociología", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Comunicación Social", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Periodismo", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      // Más Administración
      { nombre: "Contaduría Pública", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Negocios Internacionales", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
      // Más Ciencias
      { nombre: "Estadística", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Ciencias de la Computación", facultad: "Facultad de Ciencias", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" }
    ]
  },
  "Universidad de Antioquia": {
    nombre: "Universidad de Antioquia",
    ciudad: "Medellín",
    departamento: "Antioquia",
    zona: "Región Andina",
    tipo: "Pública",
    descripcion: "Una de las universidades públicas más prestigiosas de Colombia, con amplia tradición en investigación y formación integral.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Facultad de Odontología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Comunicaciones", facultad: "Facultad de Comunicaciones", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Enfermería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Veterinaria", facultad: "Facultad de Ciencias Agrarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Química", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecánica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Eléctrica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias Exactas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Química", facultad: "Facultad de Ciencias Exactas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Física", facultad: "Facultad de Ciencias Exactas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Matemáticas", facultad: "Facultad de Ciencias Exactas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Estadística", facultad: "Facultad de Ciencias Exactas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Farmacia", facultad: "Facultad de Química Farmacéutica", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Trabajo Social", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Sociología", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Antropología", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Historia", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Filosofía", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Literatura", facultad: "Facultad de Comunicaciones", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Periodismo", facultad: "Facultad de Comunicaciones", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Artes Plásticas", facultad: "Facultad de Artes", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Música", facultad: "Facultad de Artes", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Teatro", facultad: "Facultad de Artes", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Educación", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Nutrición y Dietética", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Fonoaudiología", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Terapia Ocupacional", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Bacteriología", facultad: "Facultad de Medicina", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería de Alimentos", facultad: "Facultad de Química Farmacéutica", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Sanitaria", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Ambiental", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Zootecnia", facultad: "Facultad de Ciencias Agrarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Agronomía", facultad: "Facultad de Ciencias Agrarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Ingeniería Forestal", facultad: "Facultad de Ciencias Agrarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      // Más Ingenierías
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería de Telecomunicaciones", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Biomédica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería de Materiales", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecatrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería de Petróleos", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Geológica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ingeniería de Minas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ingeniería Metalúrgica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      // Más Ciencias de la Salud
      { nombre: "Instrumentación Quirúrgica", facultad: "Facultad de Medicina", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Tecnológico" },
      { nombre: "Tecnología en Regencia de Farmacia", facultad: "Facultad de Química Farmacéutica", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Tecnológico" },
      // Más Ciencias Exactas
      { nombre: "Geología", facultad: "Facultad de Ciencias Exactas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Geografía", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" }
    ]
  },
  "Universidad del Valle": {
    nombre: "Universidad del Valle",
    ciudad: "Cali",
    departamento: "Valle del Cauca",
    zona: "Región Pacífica",
    tipo: "Pública",
    descripcion: "Universidad pública de alta calidad académica, reconocida por su excelencia en investigación y formación profesional.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Humanidades", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias de la Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Humanidades", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Química", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecánica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ingeniería Eléctrica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Artes Integradas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias de la Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Facultad de Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Fonoaudiología", facultad: "Facultad de Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Terapia Ocupacional", facultad: "Facultad de Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Bacteriología", facultad: "Facultad de Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Química", facultad: "Facultad de Ciencias Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Física", facultad: "Facultad de Ciencias Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Matemáticas", facultad: "Facultad de Ciencias Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Estadística", facultad: "Facultad de Ciencias Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Comunicación Social", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Trabajo Social", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Sociología", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Antropología", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Historia", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Filosofía", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Literatura", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Artes Visuales", facultad: "Facultad de Artes Integradas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Música", facultad: "Facultad de Artes Integradas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Artes Escénicas", facultad: "Facultad de Artes Integradas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      // Más Ingenierías
      { nombre: "Ingeniería Biomédica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería de Materiales", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ingeniería Ambiental", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería de Alimentos", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Topográfica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Ingeniería Sanitaria", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      // Más Ciencias de la Salud
      { nombre: "Nutrición y Dietética", facultad: "Facultad de Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Tecnología en Radiología", facultad: "Facultad de Salud", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Tecnológico" },
      // Más Ciencias Naturales
      { nombre: "Geología", facultad: "Facultad de Ciencias Naturales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Geografía", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Facultad de Artes Integradas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Educación", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Licenciatura en Matemáticas", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Licenciatura en Física", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Licenciatura en Química", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Licenciatura en Biología", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación Física", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Ingeniería de Alimentos", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Ingeniería Sanitaria", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Ingeniería Agrícola", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Tecnología en Sistemas", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Tecnológico" },
      { nombre: "Tecnología en Electrónica", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Tecnológico" },
      { nombre: "Tecnología en Alimentos", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 240, nivel: "Tecnológico" }
    ]
  },
  "Universidad del Magdalena": {
    nombre: "Universidad del Magdalena",
    ciudad: "Santa Marta",
    departamento: "Magdalena",
    zona: "Región Caribe",
    tipo: "Pública",
    descripcion: "Universidad pública comprometida con el desarrollo regional y la formación integral de profesionales competentes.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Humanidades", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Ingeniería Pesquera", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Ingeniería Ambiental", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Ingeniería Agronómica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Biología", facultad: "Facultad de Ciencias Básicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Química", facultad: "Facultad de Ciencias Básicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Física", facultad: "Facultad de Ciencias Básicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Matemáticas", facultad: "Facultad de Ciencias Básicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Antropología", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Historia", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Cine y Audiovisuales", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Música", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 240, nivel: "Pregrado" },
      { nombre: "Artes Visuales", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 240, nivel: "Pregrado" },
      { nombre: "Educación", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 240, nivel: "Pregrado" },
      { nombre: "Licenciatura en Matemáticas", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Licenciatura en Ciencias Naturales", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Licenciatura en Educación Física", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 240, nivel: "Pregrado" },
      // Más Ingenierías
      { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecánica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Ingeniería Química", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ingeniería de Alimentos", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Ingeniería Biomédica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      // Más Ciencias de la Salud
      { nombre: "Odontología", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Terapia Ocupacional", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Fonoaudiología", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Nutrición y Dietética", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      // Más Ciencias Básicas
      { nombre: "Estadística", facultad: "Facultad de Ciencias Básicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Geología", facultad: "Facultad de Ciencias Básicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Ciencias del Mar", facultad: "Facultad de Ciencias Básicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      // Más Humanidades y Sociales
      { nombre: "Sociología", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Filosofía", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Literatura", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Comunicación Social", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Trabajo Social", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      // Más Ciencias Empresariales
      { nombre: "Negocios Internacionales", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Mercadeo", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Finanzas", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      // Más Educación
      { nombre: "Licenciatura en Inglés", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Licenciatura en Español y Literatura", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 250, nivel: "Pregrado" },
      { nombre: "Licenciatura en Ciencias Sociales", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 240, nivel: "Pregrado" },
      { nombre: "Negocios Internacionales", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Hotelería y Turismo", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 260, nivel: "Pregrado" },
      { nombre: "Tecnología en Sistemas", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 240, nivel: "Tecnológico" },
      { nombre: "Tecnología en Electrónica", facultad: "Facultad de Ingeniería", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 240, nivel: "Tecnológico" }
    ]
  },

  "Universidad Pontificia Bolivariana": {
    nombre: "Universidad Pontificia Bolivariana",
    ciudad: "Medellín",
    departamento: "Antioquia",
    zona: "Región Andina",
    tipo: "Privada",
    descripcion: "Universidad privada católica de alta calidad, reconocida por su excelencia académica y formación integral.",
    carreras: [
      { nombre: "Medicina", facultad: "Escuela de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Escuela de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Escuela de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Escuela de Economía", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Escuela de Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Civil", facultad: "Escuela de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Escuela de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Ingeniería Mecánica", facultad: "Escuela de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Electrónica", facultad: "Escuela de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Escuela de Arquitectura y Diseño", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Diseño Gráfico", facultad: "Escuela de Arquitectura y Diseño", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Diseño Industrial", facultad: "Escuela de Arquitectura y Diseño", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Comunicación Social", facultad: "Escuela de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Publicidad", facultad: "Escuela de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Escuela de Economía", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Escuela de Economía", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Escuela de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Escuela de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Escuela de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Trabajo Social", facultad: "Escuela de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
      { nombre: "Filosofía", facultad: "Escuela de Teología, Filosofía y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
      { nombre: "Teología", facultad: "Escuela de Teología, Filosofía y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Educación", facultad: "Escuela de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
      { nombre: "Negocios Internacionales", facultad: "Escuela de Economía", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Marketing", facultad: "Escuela de Economía", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" }
    ]
  },

  "Universidad del Rosario": {
    nombre: "Universidad del Rosario",
    ciudad: "Bogotá",
    departamento: "Cundinamarca",
    zona: "Región Andina",
    tipo: "Privada",
    descripcion: "Universidad privada de prestigio, reconocida por su excelencia académica y tradición en la formación de líderes.",
    carreras: [
      { nombre: "Medicina", facultad: "Escuela de Medicina y Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Facultad de Jurisprudencia", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Escuela de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Economía", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Escuela de Medicina y Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Biomédica", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Finanzas y Comercio Internacional", facultad: "Escuela de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ciencia Política", facultad: "Facultad de Ciencia Política", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Relaciones Internacionales", facultad: "Facultad de Ciencia Política", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Periodismo", facultad: "Escuela de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Sociología", facultad: "Escuela de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Escuela de Medicina y Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Fonoaudiología", facultad: "Escuela de Medicina y Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Terapia Ocupacional", facultad: "Escuela de Medicina y Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Escuela de Medicina y Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Bacteriología", facultad: "Escuela de Medicina y Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Instrumentación Quirúrgica", facultad: "Escuela de Medicina y Ciencias de la Salud", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Tecnológico" },
      { nombre: "Matemáticas Aplicadas", facultad: "Escuela de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" }
    ]
  },

  "Universidad Nacional de Colombia - Sede Medellín": {
    nombre: "Universidad Nacional de Colombia - Sede Medellín",
    ciudad: "Medellín",
    departamento: "Antioquia",
    zona: "Región Andina",
    tipo: "Pública",
    descripcion: "La sede Medellín de la Universidad Nacional de Colombia es reconocida por su excelencia académica en ingeniería, ciencias y arquitectura.",
    carreras: [
      { nombre: "Ingeniería Civil", facultad: "Facultad de Minas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Ingeniería de Minas", facultad: "Facultad de Minas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ingeniería Química", facultad: "Facultad de Minas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Minas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ingeniería Forestal", facultad: "Facultad de Ciencias Agropecuarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Zootecnia", facultad: "Facultad de Ciencias Agropecuarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Ingeniería Agrícola", facultad: "Facultad de Ciencias Agropecuarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Geología", facultad: "Facultad de Minas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Ingeniería de Materiales", facultad: "Facultad de Minas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" }
    ]
  },

  "Universidad Nacional de Colombia - Sede Manizales": {
    nombre: "Universidad Nacional de Colombia - Sede Manizales",
    ciudad: "Manizales",
    departamento: "Caldas",
    zona: "Región Andina",
    tipo: "Pública",
    descripcion: "La sede Manizales de la Universidad Nacional se destaca en ingeniería, administración y ciencias exactas.",
    carreras: [
      { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería y Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Ingeniería Química", facultad: "Facultad de Ingeniería y Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería y Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Gestión Cultural y Comunicativa", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Matemáticas", facultad: "Facultad de Ciencias Exactas y Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Física", facultad: "Facultad de Ciencias Exactas y Naturales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Arquitectura", facultad: "Facultad de Ingeniería y Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" }
    ]
  },

  "Universidad EAFIT": {
    nombre: "Universidad EAFIT",
    ciudad: "Medellín",
    departamento: "Antioquia",
    zona: "Región Andina",
    tipo: "Privada",
    descripcion: "Universidad EAFIT es una institución privada reconocida por su excelencia en ingeniería, administración y ciencias aplicadas.",
    carreras: [
      { nombre: "Ingeniería de Sistemas", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Ingeniería Civil", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Ingeniería Industrial", facultad: "Escuela de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Administración de Negocios", facultad: "Escuela de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Escuela de Economía y Finanzas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Escuela de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Derecho", facultad: "Escuela de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Escuela de Ciencias y Humanidades", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Comunicación Social", facultad: "Escuela de Ciencias y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Diseño de Producto", facultad: "Escuela de Arquitectura y Diseño", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" }
    ]
  },

  "Universidad CES": {
    nombre: "Universidad CES",
    ciudad: "Medellín",
    departamento: "Antioquia",
    zona: "Región Andina",
    tipo: "Privada",
    descripcion: "Universidad CES es reconocida por su excelencia en ciencias de la salud y programas biomédicos.",
    carreras: [
      { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
      { nombre: "Odontología", facultad: "Facultad de Odontología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Medicina Veterinaria", facultad: "Facultad de Medicina Veterinaria", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Psicología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Enfermería", facultad: "Facultad de Enfermería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Fisioterapia", facultad: "Facultad de Fisioterapia", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Nutrición y Dietética", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
      { nombre: "Bacteriología y Laboratorio Clínico", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Administración en Salud", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" }
    ]
  },

  "Universidad Externado de Colombia": {
    nombre: "Universidad Externado de Colombia",
    ciudad: "Bogotá",
    departamento: "Bogotá D.C.",
    zona: "Región Andina",
    tipo: "Privada",
    descripcion: "Universidad privada reconocida por su tradición en derecho, ciencias sociales y administración.",
    carreras: [
      { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
      { nombre: "Administración de Empresas", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Economía", facultad: "Facultad de Economía", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
      { nombre: "Contaduría Pública", facultad: "Facultad de Contaduría", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Finanzas y Comercio Internacional", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
      { nombre: "Comunicación Social", facultad: "Facultad de Comunicación Social", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
      { nombre: "Psicología", facultad: "Facultad de Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Trabajo Social", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
      { nombre: "Ciencia Política", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
      { nombre: "Turismo y Hotelería", facultad: "Facultad de Administración", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" }
     ]
   },

   "Pontificia Universidad Javeriana": {
     nombre: "Pontificia Universidad Javeriana",
     ciudad: "Bogotá",
     departamento: "Bogotá D.C.",
     zona: "Región Andina",
     tipo: "Privada",
     descripcion: "Universidad privada católica reconocida por su excelencia académica y formación integral.",
     carreras: [
       { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 400, nivel: "Pregrado" },
       { nombre: "Derecho", facultad: "Facultad de Ciencias Jurídicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
       { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
       { nombre: "Psicología", facultad: "Facultad de Psicología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
       { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
       { nombre: "Comunicación Social", facultad: "Facultad de Comunicación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
       { nombre: "Arquitectura", facultad: "Facultad de Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
       { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
       { nombre: "Odontología", facultad: "Facultad de Odontología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
       { nombre: "Enfermería", facultad: "Facultad de Enfermería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" }
     ]
   },

   "Universidad La Salle": {
     nombre: "Universidad La Salle",
     ciudad: "Bogotá",
     departamento: "Bogotá D.C.",
     zona: "Región Andina",
     tipo: "Privada",
     descripcion: "Universidad católica lasallista enfocada en la formación integral y el desarrollo social.",
     carreras: [
       { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
       { nombre: "Arquitectura", facultad: "Facultad de Ciencias del Hábitat", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
       { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
       { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
       { nombre: "Trabajo Social", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
       { nombre: "Licenciatura en Educación Religiosa", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
       { nombre: "Ingeniería de Alimentos", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
       { nombre: "Zootecnia", facultad: "Facultad de Ciencias Agropecuarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
       { nombre: "Medicina Veterinaria", facultad: "Facultad de Ciencias Agropecuarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
       { nombre: "Optometría", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" }
     ]
   },

   "Universidad Distrital Francisco José de Caldas": {
     nombre: "Universidad Distrital Francisco José de Caldas",
     ciudad: "Bogotá",
     departamento: "Bogotá D.C.",
     zona: "Región Andina",
     tipo: "Pública",
     descripcion: "Universidad pública distrital reconocida por su formación en ingeniería, educación y ciencias.",
     carreras: [
       { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
       { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
       { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
       { nombre: "Licenciatura en Matemáticas", facultad: "Facultad de Ciencias y Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
       { nombre: "Licenciatura en Física", facultad: "Facultad de Ciencias y Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
       { nombre: "Licenciatura en Química", facultad: "Facultad de Ciencias y Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
       { nombre: "Proyecto Curricular de Artes Plásticas", facultad: "Facultad de Artes", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
       { nombre: "Proyecto Curricular de Artes Musicales", facultad: "Facultad de Artes", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
       { nombre: "Tecnología en Construcciones Civiles", facultad: "Facultad Tecnológica", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Tecnológico" },
       { nombre: "Tecnología en Electrónica", facultad: "Facultad Tecnológica", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Tecnológico" }
      ]
    },

    "Universidad Icesi": {
      nombre: "Universidad Icesi",
      ciudad: "Cali",
      departamento: "Valle del Cauca",
      zona: "Región Andina",
      tipo: "Privada",
      descripcion: "Universidad privada reconocida por su excelencia en ingeniería, administración y ciencias sociales.",
      carreras: [
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Economía", facultad: "Facultad de Ciencias Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
        { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Derecho y Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Facultad de Derecho y Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
        { nombre: "Diseño de Medios Interactivos", facultad: "Facultad de Ingeniería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Mercadeo Internacional", facultad: "Facultad de Ciencias Administrativas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Ingeniería Telemática", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" }
      ]
    },

    "Pontificia Universidad Javeriana - Cali": {
      nombre: "Pontificia Universidad Javeriana - Cali",
      ciudad: "Cali",
      departamento: "Valle del Cauca",
      zona: "Región Andina",
      tipo: "Privada",
      descripcion: "Sede de la Pontificia Universidad Javeriana en Cali, reconocida por su formación integral y excelencia académica.",
      carreras: [
        { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 390, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Humanidades", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Nutrición y Dietética", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" }
      ]
    },

    "Universidad Autónoma de Occidente": {
      nombre: "Universidad Autónoma de Occidente",
      ciudad: "Cali",
      departamento: "Valle del Cauca",
      zona: "Región Andina",
      tipo: "Privada",
      descripcion: "Universidad privada reconocida por su innovación en ingeniería, comunicación y ciencias aplicadas.",
      carreras: [
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "Facultad de Comunicación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Mercadeo y Negocios Internacionales", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Ingeniería Biomédica", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Diseño de la Comunicación Gráfica", facultad: "Facultad de Comunicación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Ingeniería Multimedia", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Ingeniería Energética", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" }
      ]
    },

    "Universidad San Buenaventura": {
      nombre: "Universidad San Buenaventura",
      ciudad: "Cali",
      departamento: "Valle del Cauca",
      zona: "Región Andina",
      tipo: "Privada",
      descripcion: "Universidad católica franciscana enfocada en la formación integral y el desarrollo humano.",
      carreras: [
        { nombre: "Psicología", facultad: "Facultad de Psicología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Arquitectura", facultad: "Facultad de Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Licenciatura en Educación Preescolar", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
        { nombre: "Trabajo Social", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
        { nombre: "Diseño Gráfico", facultad: "Facultad de Arquitectura", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Ingeniería Agroindustrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Economía", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" }
      ]
    },

    "Universidad del Norte": {
      nombre: "Universidad del Norte",
      ciudad: "Barranquilla",
      departamento: "Atlántico",
      zona: "Región Caribe",
      tipo: "Privada",
      descripcion: "Universidad privada líder en la región Caribe, reconocida por su calidad académica e investigación.",
      carreras: [
        { nombre: "Ingeniería Industrial", facultad: "División de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Escuela de Negocios", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Medicina", facultad: "División de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "División de Derecho, Ciencia Política y Relaciones Internacionales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "División de Humanidades y Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "División de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
        { nombre: "Arquitectura", facultad: "División de Arquitectura, Urbanismo y Diseño", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "División de Humanidades y Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Ingeniería Civil", facultad: "División de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Economía", facultad: "Escuela de Negocios", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" }
      ]
    },

    "Universidad del Atlántico": {
      nombre: "Universidad del Atlántico",
      ciudad: "Barranquilla",
      departamento: "Atlántico",
      zona: "Región Caribe",
      tipo: "Pública",
      descripcion: "Universidad pública de la región Caribe, comprometida con la formación integral y el desarrollo regional.",
      carreras: [
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Facultad de Ciencias Jurídicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Arquitectura", facultad: "Facultad de Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Ciencias Humanas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Enfermería", facultad: "Facultad de Enfermería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Licenciatura en Educación Básica", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
        { nombre: "Química y Farmacia", facultad: "Facultad de Química y Farmacia", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" }
      ]
    },

    "Universidad Libre - Barranquilla": {
      nombre: "Universidad Libre - Barranquilla",
      ciudad: "Barranquilla",
      departamento: "Atlántico",
      zona: "Región Caribe",
      tipo: "Privada",
      descripcion: "Sede de la Universidad Libre en Barranquilla, enfocada en la formación profesional integral.",
      carreras: [
        { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Contaduría Pública", facultad: "Facultad de Contaduría Pública", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Instrumentación Quirúrgica", facultad: "Facultad de Ciencias de la Salud", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
        { nombre: "Bacteriología", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" }
      ]
    },

    "Corporación Universidad de la Costa": {
      nombre: "Corporación Universidad de la Costa",
      ciudad: "Barranquilla",
      departamento: "Atlántico",
      zona: "Región Caribe",
      tipo: "Privada",
      descripcion: "Universidad privada comprometida con la excelencia académica y la innovación en la región Caribe.",
      carreras: [
        { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Psicología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Arquitectura", facultad: "Facultad de Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "Facultad de Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Odontología", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" }
      ]
    },

    "Universidad Simón Bolívar": {
      nombre: "Universidad Simón Bolívar",
      ciudad: "Barranquilla",
      departamento: "Atlántico",
      zona: "Región Caribe",
      tipo: "Privada",
      descripcion: "Universidad privada con enfoque en la formación integral y el desarrollo de competencias profesionales.",
      carreras: [
        { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Administración y Negocios", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Fisioterapia", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Nutrición y Dietética", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Trabajo Social", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "Facultad de Ciencias Jurídicas y Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" }
      ]
    },

    "Universidad Industrial de Santander": {
      nombre: "Universidad Industrial de Santander",
      ciudad: "Bucaramanga",
      departamento: "Santander",
      zona: "Región Andina",
      tipo: "Pública",
      descripcion: "Universidad pública líder en ingeniería y tecnología en la región oriental de Colombia.",
      carreras: [
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingenierías Fisicomecánicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingenierías Fisicomecánicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Ingeniería Civil", facultad: "Facultad de Ingenierías Fisicomecánicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Medicina", facultad: "Facultad de Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 380, nivel: "Pregrado" },
        { nombre: "Ingeniería Química", facultad: "Facultad de Ingenierías Fisicomecánicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Humanas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Facultad de Ciencias Humanas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Ciencias Humanas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingenierías Fisicomecánicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Geología", facultad: "Facultad de Ciencias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" }
      ]
    },

    "Universidad Pontificia Bolivariana - Bucaramanga": {
      nombre: "Universidad Pontificia Bolivariana - Bucaramanga",
      ciudad: "Bucaramanga",
      departamento: "Santander",
      zona: "Región Andina",
      tipo: "Privada",
      descripcion: "Sede de la Universidad Pontificia Bolivariana en Bucaramanga, reconocida por su formación integral.",
      carreras: [
        { nombre: "Ingeniería Industrial", facultad: "Escuela de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Escuela de Economía, Administración y Negocios", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Escuela de Ciencias Sociales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Escuela de Derecho y Ciencias Políticas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "Escuela de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 340, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "Escuela de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Contaduría Pública", facultad: "Escuela de Economía, Administración y Negocios", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Ingeniería Civil", facultad: "Escuela de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Trabajo Social", facultad: "Escuela de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Economía", facultad: "Escuela de Economía, Administración y Negocios", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" }
      ]
    },

    "Universidad Autónoma de Bucaramanga": {
      nombre: "Universidad Autónoma de Bucaramanga",
      ciudad: "Bucaramanga",
      departamento: "Santander",
      zona: "Región Andina",
      tipo: "Privada",
      descripcion: "Universidad privada reconocida por su innovación académica y compromiso con la excelencia.",
      carreras: [
        { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Facultad de Ciencias Jurídicas y Políticas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Fisioterapia", facultad: "Facultad de Ciencias de la Salud", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Música", facultad: "Facultad de Artes y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" }
      ]
    },

    "Universidad Santo Tomás - Bucaramanga": {
      nombre: "Universidad Santo Tomás - Bucaramanga",
      ciudad: "Bucaramanga",
      departamento: "Santander",
      zona: "Región Andina",
      tipo: "Privada",
      descripcion: "Sede de la Universidad Santo Tomás en Bucaramanga, comprometida con la formación integral.",
      carreras: [
        { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Psicología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias y Tecnologías", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias y Tecnologías", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería Civil", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Arquitectura", facultad: "Facultad de Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ciencias y Tecnologías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Trabajo Social", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Negocios Internacionales", facultad: "Facultad de Ciencias y Tecnologías", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" }
      ]
    },

    "Universidad del Cauca": {
      nombre: "Universidad del Cauca",
      ciudad: "Popayán",
      departamento: "Cauca",
      zona: "Región Andina",
      tipo: "Pública",
      descripcion: "Universidad pública con tradición en la formación de profesionales en el suroccidente colombiano.",
      carreras: [
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería Electrónica y Telecomunicaciones", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Contables", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería Civil", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Ciencias Humanas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Enfermería", facultad: "Facultad de Ciencias de la Salud", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Arquitectura", facultad: "Facultad de Artes", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Ingeniería Electrónica", facultad: "Facultad de Ingeniería Electrónica y Telecomunicaciones", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Biología", facultad: "Facultad de Ciencias Naturales", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" }
      ]
    },

    "Universidad Tecnológica de Pereira": {
      nombre: "Universidad Tecnológica de Pereira",
      ciudad: "Pereira",
      departamento: "Risaralda",
      zona: "Región Andina",
      tipo: "Pública",
      descripcion: "Universidad pública reconocida por su excelencia en ingeniería y tecnología en el eje cafetero.",
      carreras: [
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Medicina", facultad: "Facultad de Ciencias de la Salud", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 370, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Empresariales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Ingeniería Mecánica", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Licenciatura en Educación Básica", facultad: "Facultad de Ciencias de la Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Ingeniería Eléctrica", facultad: "Facultad de Ingenierías", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Tecnología en Desarrollo de Software", facultad: "Facultad de Ingenierías", duracion: "3 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Tecnológico" },
        { nombre: "Química Industrial", facultad: "Facultad de Ciencias Básicas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "Facultad de Bellas Artes y Humanidades", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" }
      ]
    },

    "Universidad de Nariño": {
      nombre: "Universidad de Nariño",
      ciudad: "Pasto",
      departamento: "Nariño",
      zona: "Región Andina",
      tipo: "Pública",
      descripcion: "Universidad pública comprometida con el desarrollo del sur de Colombia.",
      carreras: [
        { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 350, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Ciencias Humanas", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Enfermería", facultad: "Facultad de Enfermería", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
        { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Arquitectura", facultad: "Facultad de Artes", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Licenciatura en Educación Básica", facultad: "Facultad de Educación", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 270, nivel: "Pregrado" },
        { nombre: "Zootecnia", facultad: "Facultad de Ciencias Pecuarias", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 280, nivel: "Pregrado" }
      ]
    },

    "Universidad Católica de Colombia": {
      nombre: "Universidad Católica de Colombia",
      ciudad: "Bogotá",
      departamento: "Bogotá D.C.",
      zona: "Región Andina",
      tipo: "Privada",
      descripcion: "Universidad católica comprometida con la formación integral y la excelencia académica.",
      carreras: [
        { nombre: "Arquitectura", facultad: "Facultad de Arquitectura", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 330, nivel: "Pregrado" },
        { nombre: "Ingeniería Civil", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Derecho", facultad: "Facultad de Derecho", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 320, nivel: "Pregrado" },
        { nombre: "Psicología", facultad: "Facultad de Psicología", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Administración de Empresas", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 300, nivel: "Pregrado" },
        { nombre: "Ingeniería de Sistemas", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Contaduría Pública", facultad: "Facultad de Ciencias Económicas", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Ingeniería Industrial", facultad: "Facultad de Ingeniería", duracion: "5 años", modalidad: "Presencial", puntajeMinimo: 310, nivel: "Pregrado" },
        { nombre: "Comunicación Social", facultad: "Facultad de Ciencias Sociales", duracion: "4 años", modalidad: "Presencial", puntajeMinimo: 290, nivel: "Pregrado" },
        { nombre: "Medicina", facultad: "Facultad de Medicina", duracion: "6 años", modalidad: "Presencial", puntajeMinimo: 360, nivel: "Pregrado" }
      ]
    }
  }

const UniversidadDetallePage = () => {
  const params = useParams()
  const router = useRouter()
  const [filtroNivel, setFiltroNivel] = useState<string>('Todos')
  const [filtroModalidad, setFiltroModalidad] = useState<string>('Todos')
  const [busqueda, setBusqueda] = useState('')

  const nombreUniversidad = decodeURIComponent(params.nombre as string)
  const universidad = universidadesDetalle[nombreUniversidad]

  const carrerasFiltradas = useMemo(() => {
    if (!universidad) return []
    
    return universidad.carreras.filter(carrera => {
      const cumpleNivel = filtroNivel === 'Todos' || carrera.nivel === filtroNivel
      const cumpleModalidad = filtroModalidad === 'Todos' || carrera.modalidad === filtroModalidad
      const cumpleBusqueda = carrera.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                            carrera.facultad.toLowerCase().includes(busqueda.toLowerCase())
      
      return cumpleNivel && cumpleModalidad && cumpleBusqueda
    })
  }, [universidad, filtroNivel, filtroModalidad, busqueda])

  if (!universidad) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Universidad no encontrada</h1>
          <Link href="/explorar-universidades" className="text-blue-600 hover:text-blue-800">
            Volver a explorar universidades
          </Link>
        </div>
      </div>
    )
  }

  const getPrioridadColor = (puntaje: number) => {
    if (puntaje >= 350) return 'bg-red-100 text-red-800'
    if (puntaje >= 300) return 'bg-yellow-100 text-yellow-800'
    return 'bg-green-100 text-green-800'
  }

  const getPrioridadTexto = (puntaje: number) => {
    if (puntaje >= 350) return 'Alta'
    if (puntaje >= 300) return 'Media'
    return 'Baja'
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Botón Volver mejorado - Posición fija en la parte superior */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-md border-b z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-sm font-medium"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Volver
              </button>
              <Link 
                href="/explorar-universidades" 
                className="text-blue-600 hover:text-blue-800 font-medium transition duration-300"
              >
                Explorar Universidades
              </Link>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-600 hidden sm:block">Puntaje ICFES</span>
              <Link 
                href="/" 
                className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition duration-300 font-medium"
              >
                Inicio
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Información de la universidad */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{universidad.nombre}</h1>
              <div className="flex items-center space-x-4 text-gray-600 mb-4">
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {universidad.ciudad}, {universidad.departamento}
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {universidad.tipo}
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {universidad.zona}
                </span>
              </div>
              <p className="text-gray-700 max-w-3xl">{universidad.descripcion}</p>
            </div>
          </div>
        </div>

        {/* Filtros y búsqueda */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Buscar carrera</label>
              <input
                type="text"
                placeholder="Nombre de carrera o facultad..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nivel</label>
              <select
                value={filtroNivel}
                onChange={(e) => setFiltroNivel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Todos">Todos los niveles</option>
                <option value="Pregrado">Pregrado</option>
                <option value="Posgrado">Posgrado</option>
                <option value="Técnico">Técnico</option>
                <option value="Tecnológico">Tecnológico</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Modalidad</label>
              <select
                value={filtroModalidad}
                onChange={(e) => setFiltroModalidad(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Todos">Todas las modalidades</option>
                <option value="Presencial">Presencial</option>
                <option value="Virtual">Virtual</option>
                <option value="Semipresencial">Semipresencial</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setBusqueda('')
                  setFiltroNivel('Todos')
                  setFiltroModalidad('Todos')
                }}
                className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        </div>

        {/* Lista de carreras */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Carreras Disponibles ({carrerasFiltradas.length})
            </h2>
          </div>
          
          {carrerasFiltradas.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No se encontraron carreras que coincidan con los filtros seleccionados.
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {carrerasFiltradas.map((carrera, index) => (
                <div key={index} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 mb-2">{carrera.nombre}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          Facultad: {carrera.facultad}
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Duración: {carrera.duracion}
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          Modalidad: {carrera.modalidad}
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          Nivel: {carrera.nivel}
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 text-right">
                      <div className="text-sm text-gray-500 mb-1">Puntaje mínimo ICFES:</div>
                      <div className="text-2xl font-bold text-blue-600 mb-2">{carrera.puntajeMinimo}</div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPrioridadColor(carrera.puntajeMinimo)}`}>
                        {getPrioridadTexto(carrera.puntajeMinimo)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UniversidadDetallePage