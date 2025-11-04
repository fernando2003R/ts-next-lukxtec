"use client";

import React from 'react'
import Link from "next/link";

function Header(){

  return(
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100">
        <div className="relative px-6 lg:px-8">
          <div className="mx-auto max-w-full xl:mx-12 xl:pt-40 xl:pb-64 lg:pt-40 lg:pb-48 pt-24 pb-12">
            <div>
              
              {/* Hero Section */}
              <div className="text-center mb-16">
                <h1 className="text-4xl font-bold tracking-tight pb-8 sm:text-6xl text-gray-800">
                  Descubre tu <span className="text-blue-700 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Carrera Ideal</span>
                </h1>
                <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto font-medium">
                  Te ayudamos a encontrar la carrera universitaria perfecta para ti a través de nuestro test vocacional integral y exploración de universidades.
                </p>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                  <Link href="/test/psicologico" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105">
                    🎯 Realizar Test Psicológico
                  </Link>
                  <Link href="/explorar-universidades" className="bg-white text-blue-700 border-2 border-blue-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-50 transition duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                    🏛️ Explorar Universidades
                  </Link>
                </div>
              </div>

              {/* Stats Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="text-center bg-white p-8 rounded-xl shadow-xl border border-blue-100 hover:shadow-2xl transition duration-300">
                  <div className="text-4xl font-bold text-blue-600 mb-2">150+</div>
                  <div className="text-gray-700 font-medium">Carreras Universitarias</div>
                </div>
                <div className="text-center bg-white p-8 rounded-xl shadow-xl border border-green-100 hover:shadow-2xl transition duration-300">
                  <div className="text-4xl font-bold text-green-600 mb-2">50+</div>
                  <div className="text-gray-700 font-medium">Universidades Registradas</div>
                </div>
                <div className="text-center bg-white p-8 rounded-xl shadow-xl border border-purple-100 hover:shadow-2xl transition duration-300">
                  <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
                  <div className="text-gray-700 font-medium">Precisión en Recomendaciones</div>
                </div>
              </div>

              {/* Career Categories */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">Explora Áreas de Estudio</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <Link href="/areas/tecnologia" className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg text-center hover:shadow-lg hover:shadow-blue-500/25 transition duration-300 cursor-pointer transform hover:scale-105">
                    <div className="text-2xl mb-2">💻</div>
                    <div className="font-semibold">Tecnología</div>
                  </Link>
                  <Link href="/areas/salud" className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg text-center hover:shadow-lg hover:shadow-green-500/25 transition duration-300 cursor-pointer transform hover:scale-105">
                    <div className="text-2xl mb-2">🏥</div>
                    <div className="font-semibold">Salud</div>
                  </Link>
                  <Link href="/areas/derecho" className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg text-center hover:shadow-lg hover:shadow-purple-500/25 transition duration-300 cursor-pointer transform hover:scale-105">
                    <div className="text-2xl mb-2">⚖️</div>
                    <div className="font-semibold">Derecho</div>
                  </Link>
                  <Link href="/areas/arte" className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg text-center hover:shadow-lg hover:shadow-orange-500/25 transition duration-300 cursor-pointer transform hover:scale-105">
                    <div className="text-2xl mb-2">🎨</div>
                    <div className="font-semibold">Arte y Diseño</div>
                  </Link>
                  <Link href="/areas/ingenieria" className="bg-gradient-to-br from-red-500 to-red-600 text-white p-6 rounded-lg text-center hover:shadow-lg hover:shadow-red-500/25 transition duration-300 cursor-pointer transform hover:scale-105">
                    <div className="text-2xl mb-2">🔧</div>
                    <div className="font-semibold">Ingeniería</div>
                  </Link>
                  <Link href="/areas/negocios" className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white p-6 rounded-lg text-center hover:shadow-lg hover:shadow-indigo-500/25 transition duration-300 cursor-pointer transform hover:scale-105">
                    <div className="text-2xl mb-2">💼</div>
                    <div className="font-semibold">Negocios</div>
                  </Link>
                  <Link href="/areas/ciencias" className="bg-gradient-to-br from-teal-500 to-teal-600 text-white p-6 rounded-lg text-center hover:shadow-lg hover:shadow-teal-500/25 transition duration-300 cursor-pointer transform hover:scale-105">
                    <div className="text-2xl mb-2">🔬</div>
                    <div className="font-semibold">Ciencias</div>
                  </Link>
                  <Link href="/areas/educacion" className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-6 rounded-lg text-center hover:shadow-lg hover:shadow-pink-500/25 transition duration-300 cursor-pointer transform hover:scale-105">
                    <div className="text-2xl mb-2">📚</div>
                    <div className="font-semibold">Educación</div>
                  </Link>
                </div>
              </div>
              <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
                <svg
                  className="relative left-[calc(50%+3rem)] h-[21.1875rem] max-w-none -translate-x-1/2 sm:left-[calc(50%+36rem)] sm:h-[42.375rem]"
                  viewBox="0 0 1155 678"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="url(#ecb5b0c9-546c-4772-8c71-4d3f06d544bc)"
                    fillOpacity=".3"
                    d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
                  />
                  <defs>
                    <linearGradient
                      id="ecb5b0c9-546c-4772-8c71-4d3f06d544bc"
                      x1="1155.49"
                      x2="-78.208"
                      y1=".177"
                      y2="474.645"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#9089FC" />
                      <stop offset={1} stopColor="#FF80B5" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
    </main>
  )
}

export default Header