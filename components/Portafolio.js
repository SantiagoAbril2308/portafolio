// components/Portafolio.js

import React from 'react';

// Datos de ejemplo para los proyectos
const proyectos = [
    {
        nombre: "Proyecto de Aula: Tienda Online",
        descripcion: "Desarrollo de una plataforma de e-commerce simulada usando HTML, CSS y JavaScript. Se enfocó en la experiencia de usuario y el diseño responsivo.",
        tecnologias: ["HTML5","Posgrest", "JavaScript", "Tailwind CSS"],
        imagen: "/images/tienda.png" ,
        deploy: "https://parcial-deploy-p7wf.vercel.app/"
    },
    {
        nombre: "Proyecto de Aula: Sistema de Gestión CRUD",
        descripcion: "Creación de un sistema CRUD (Crear, Leer, Actualizar, Borrar) básico para gestionar inventario, utilizando React y una API REST simulada.",
        tecnologias: ["React", "Next.js", "MongoDB (Simulado)", "Tailwind CSS"],
        imagen : "/images/crud.png",
        deploy: "https://gestion-parcial2ulti.vercel.app/"
    }
];

export default function Portafolio() {
  return (
    <>
      
      <section id="quien-soy" className="p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 bg-gray-900">
        <div className="md:w-2/3">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-200 mb-6">Soy un Desarrollador de Software</h2>
          <p className="text-lg text-gray-400 mb-4">
            Empecé a programar como un hobby. La decisión al enfoque de desarrollador fue la más difícil que he tomado, pero también la mejor.
          </p>
          <p className="text-lg text-gray-400 mb-4">
            Después de algunos cursos universitarios, más cursos en línea de los que puedo contar y mucho café, conseguí mi primer trabajo como desarrollador de Wordpress. Desde entonces he construido sitios web para muchos clientes y he trabajado liderando el comercio electrónico de un minorista local. Actualmente, trabajo a tiempo completo como desarrollador Full Stack en una agencia local.
          </p>
          <p className="text-lg text-gray-400">
             Mis principales competencias incluyen: -adaptabilidad, -un fuerte pensamiento críticoy una excelente capacidad de comunicación efectiva.
          </p>
        </div>
        {/* Imagen del desarrollador */}
        <div className="md:w-1/3 flex justify-center items-center">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjht4C4LzT0LNNoYtStvhfbP8n1qb6jIe92w&s" 
            alt="Desarrollador trabajando" 
            className="max-w-full h-auto rounded-lg shadow-xl" 
          /> 
        </div>
      </section>

      <section id="herramientas" className="p-10 md:p-16 bg-gray-900">
        <h2 className="text-3xl font-semibold text-blue-500 mb-6 border-b-2 border-gray-700 pb-3">🛠️ Qué herramientas uso</h2>
        <p className="mb-6 text-gray-400">A lo largo de mi formación he trabajado con diversas tecnologías:</p>
        <ul className="list-disc list-inside space-y-3 text-gray-300 text-lg">
          <li>Lenguajes: <span className="font-medium text-gray-200">JavaScript, Python, Java, SQL.</span></li>
          <li>Frameworks/Librerías: <span className="font-medium text-gray-200">React, Next.js, Tailwind CSS.</span></li>
          <li>Frameworks/Librerías: <span className="font-medium text-gray-200">React, Next.js, Tailwind CSS.</span></li>
          <li>Bases de Datos: <span className="font-medium text-gray-200">MongoDB, MySQL, PostgreSQL.</span></li>
          <li>Control de Versiones: <span className="font-medium text-gray-200">Git, GitHub.</span></li>
          <li>Herramientas de Diseño:<span className="font-medium text-gray-200">Adobe.</span></li>
        </ul>
      </section>

      {/* 3. EN QUÉ PROYECTOS HE PARTICIPADO */}
      <section id="proyectos" className="p-10 md:p-16 bg-gray-900">
        <h2 className="text-3xl font-semibold text-blue-500 mb-8 border-b-2 border-gray-700 pb-3">🚀 Proyectos Destacados</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"> 
          {proyectos.map((proyecto, index) => (
              <div 
                  key={index} 
                  // Quitamos 'border border-gray-700' de la tarjeta.
                  className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
              >
                  <h3 className="text-xl font-bold text-gray-100 mb-3">{proyecto.nombre}</h3>
                  <p className="mb-3 text-gray-400"><strong>Descripción:</strong> {proyecto.descripcion}</p>
                  <p className="text-sm text-gray-500 mb-4"><strong>Tecnologías usadas:</strong> <span className="text-gray-400">{proyecto.tecnologias.join(', ')}</span></p>
                  <a href={proyecto.deploy} className="inline-block px-4 py-2 bg-blue-600 text-white font-bold rounded-lg shadow-xl hover:bg-blue-700 transition duration-300 transform hover:scale-105 text-sm">deploy</ a>
                  {proyecto.imagen && (
                      <img 
                        src={proyecto.imagen} 
                        alt={`Captura del proyecto ${proyecto.nombre}`} 
                        className="mt-4 w-full h-auto rounded-md shadow-md"
                        style={{ maxWidth: '450px' }} 
                      />
                  )}
              </div>
          ))}
        </div>
      </section>
      
     
      <section id="descargar-cv" className="bg-gray-800 text-center p-12">
        <h2 className="text-4xl font-extrabold text-blue-400 mb-5">📄 Descarga mi Hoja de Vida</h2>
        <p className="text-lg text-gray-300 mb-8">Accede a mi CV completo en formato PDF para conocer más detalles sobre mi trayectoria.</p>
        
        <a 
          href="https://drive.google.com/file/d/1ArD_L_3BjmhA_DrfxaZMU2QHzzRhl0e0/view?usp=sharing" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-block px-10 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-xl hover:bg-blue-700 transition duration-300 transform hover:scale-105 text-xl"
        >
          Descargar Hoja de Vida (PDF)
        </a>
      </section>
      {/* 5. 🆕 NUEVA SECCIÓN: CONTÁCTAME */}
      <section id="contactame" className="bg-gray-900 text-center p-10 md:p-16">
        <h2 className="text-3xl font-semibold text-red-500 mb-8 border-b-2 border-gray-700 pb-3">📧 Contáctame</h2>
        <p className="text-lg text-gray-400 mb-8">
          Estoy disponible para oportunidades o simplemente para charlar sobre tecnología. ¡No dudes en contactarme!
        </p>
        
        <div className="flex justify-center flex-wrap gap-6">
            
            {/* Tarjeta de Email */}
            <a href="mailto:santiago.abril-m@uniminuto.edu.co" className="block bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1 w-full sm:w-64">
                <p className="text-3xl mb-2">📧</p>
                <h4 className="text-xl font-bold text-gray-100 mb-1">Email</h4>
                <p className="text-blue-400">santiago Abril</p>
            </a>
            
          
            {/* Tarjeta de GitHub */}
            <a href="https://github.com/SantiagoAbril2308" target="_blank" rel="noopener noreferrer" className="block bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1 w-full sm:w-64">
                <p className="text-3xl mb-2">🐙</p>
                <h4 className="text-xl font-bold text-gray-100 mb-1">GitHub</h4>
                <p className="text-blue-400">SantiagoAbril2308</p>
            </a>

             <a target="_blank" rel="noopener noreferrer" className="block bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1 w-full sm:w-64">
                <p className="text-3xl mb-2">📞</p>
                <h4 className="text-xl font-bold text-gray-100 mb-1">Telefono</h4>
                <p className="text-blue-400">3112089733</p>
            </a>
        </div>
      </section>
    </>
  );
}