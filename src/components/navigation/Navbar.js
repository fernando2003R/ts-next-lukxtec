'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import lukxtecLogo from '@/assets/img/lukxtec.jpg'
import { useSafeNavigation } from '@/hooks/useSafeNavigation'

function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = useSafeNavigation()
  const displayName = userEmail ? userEmail.split('@')[0] : ''

  useEffect(() => {
    const scrollFunction = () => {
      const navbar = document.getElementById('navbar')
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('shadow-xl')
        } else {
          navbar.classList.remove('shadow-xl')
        }
      }
    }

    // Estado de sesión inicial
    const syncSession = () => {
      try {
        const li = localStorage.getItem('loggedIn') === 'true'
        const email = localStorage.getItem('userEmail') || ''
        setLoggedIn(li)
        setUserEmail(email)
      } catch (e) {
        console.warn('No se pudo leer sesión local', e)
      }
    }

    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const handleClickAway = (e) => {
      // Cierra el menú si el click no ocurre dentro del contenedor del perfil
      const container = document.getElementById('navbar-user-menu')
      if (container && !container.contains(e.target)) setMenuOpen(false)
    }

    syncSession()
    window.addEventListener('scroll', scrollFunction)
    window.addEventListener('storage', syncSession)
    window.addEventListener('keydown', handleKey)
    window.addEventListener('mousedown', handleClickAway)
    return () => {
      window.removeEventListener('scroll', scrollFunction)
      window.removeEventListener('storage', syncSession)
      window.removeEventListener('keydown', handleKey)
      window.removeEventListener('mousedown', handleClickAway)
    }
  }, [])

  const handleLogout = () => {
    try {
      localStorage.removeItem('loggedIn')
      localStorage.removeItem('userEmail')
      setLoggedIn(false)
      setUserEmail('')
      setMenuOpen(false)
      nav.push('/')
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <nav id="navbar" className="w-full py-6 top-0 transition duration-300 ease-in-out z-40 fixed bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-100">
      <div className="px-4 sm:px-6">
        <div className="flex items-center justify-between flex-nowrap md:px-14 px-2">
          {/* Izquierda: Logo y marca */}
          <div className="flex items-center gap-6 sm:gap-8 pr-6">
            <Link href="/" className="ml-4">
              <div className="flex items-center gap-3">
                <Image
                  src={lukxtecLogo}
                  alt="LUKXTEC logo"
                  width={40}
                  height={40}
                  priority
                  className="rounded-lg shadow-sm object-cover"
                />
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  LUKXTEC
                </div>
              </div>
            </Link>
          </div>

          {/* Centro: navegación con wrap */}
          <div className="hidden md:flex flex-1 min-w-0 items-center justify-center gap-x-6 gap-y-2 flex-wrap">
            <Link
              href="/explorar-universidades"
              className="text-lg inline-flex whitespace-nowrap font-semibold leading-6 text-gray-700 border-b-2 border-transparent hover:border-blue-500 hover:text-blue-600 transition duration-300 ease-in-out px-2"
            >
              Universidades
            </Link>
            <Link
              href="/puntaje-icfes"
              className="text-lg inline-flex whitespace-nowrap font-semibold leading-6 text-gray-700 border-b-2 border-transparent hover:border-blue-500 hover:text-blue-600 transition duration-300 ease-in-out px-2"
            >
              Puntaje icfes
            </Link>
            <Link
              href="/Respuestas"
              className="text-lg inline-flex whitespace-nowrap font-semibold leading-6 text-gray-700 border-b-2 border-transparent hover:border-blue-500 hover:text-blue-600 transition duration-300 ease-in-out px-2"
            >
              Respuestas
            </Link>
            <Link
              href="/plan-de-trabajo"
              className="text-lg inline-flex whitespace-nowrap font-semibold leading-6 text-gray-700 border-b-2 border-transparent hover:border-blue-500 hover:text-blue-600 transition duration-300 ease-in-out px-2"
            >
              Plan de trabajo
            </Link>
          </div>

          {/* Derecha: sesión o botón Iniciar */}
          <div className="flex items-center shrink-0">
            {loggedIn ? (
              <div id="navbar-user-menu" className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white pl-2 pr-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                >
                  <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                    {(displayName?.[0] || 'U').toUpperCase()}
                  </div>
                  <span className="hidden sm:inline">Hola, {displayName || userEmail}</span>
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-gray-200 bg-white shadow-xl ring-1 ring-black/5">
                    <div className="py-2">
                      <Link href="/plan-de-trabajo" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Plan de trabajo</Link>
                      <Link href="/Respuestas" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Respuestas</Link>
                      <div className="my-2 border-t border-gray-200" />
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        Cerrar sesión
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/#login">
                <button
                  type="button"
                  className="relative inline-flex items-center rounded-xl border border-transparent bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2 text-lg font-bold text-white shadow-lg transition duration-300 ease-in-out hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Iniciar
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
