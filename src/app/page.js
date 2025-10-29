// app/page.js
'use client';

import React from 'react';
import Portafolio from '../../components/Portafolio'; // O '@/components/Portafolio' si usas el alias

export default function HomePage() {
  return (
    // Contenedor principal: Fondo oscuro, texto blanco/claro
    <div className="max-w-6xl mx-auto bg-gray-900 text-gray-100 shadow-2xl rounded-lg overflow-hidden my-10">
      
      {/* Header: Quitamos 'border-b border-gray-700' */}
      <header className="bg-gray-800 text-white p-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Santiago Abril</h1>
        <p className="text-lg md:text-xl text-gray-300">Aquí hay más de lo que necesitas saber sobre mí.</p>
        
        {/* Navbar */}
        <nav className="mt-8">
          <a href="#quien-soy" className="text-gray-300 hover:text-blue-400 mx-4 transition duration-300 text-lg">Quién soy yo</a>
          <a href="#herramientas" className="text-gray-300 hover:text-blue-400 mx-4 transition duration-300 text-lg">Herramientas</a>
          <a href="#proyectos" className="text-gray-300 hover:text-blue-400 mx-4 transition duration-300 text-lg">Proyectos</a>
          <a href="#descargar-cv" className="text-gray-300 hover:text-blue-300 mx-4 transition duration-300 font-semibold text-lg">Descargar CV</a> 
          <a href="#contactame" className="text-gray-300 hover:text-red-400 mx-4 transition duration-300 font-semibold text-lg">Contáctame</a>
        </nav>
      </header>

      <main>
        <Portafolio />
      </main>

      <footer className="text-center p-4 bg-gray-800 text-gray-400 mt-8">
        <p>&copy; {new Date().getFullYear()} Santiago Abril. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}