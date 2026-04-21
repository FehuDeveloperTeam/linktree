import React from 'react';
import { Globe, Linkedin as LinkedinIcon, MessageCircle, Code, ExternalLink } from 'lucide-react';

const LinkButton = ({ href, icon: Icon, title, subtitle }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="group relative w-full p-4 mb-4 flex items-center bg-zinc-900/50 border border-zinc-800 rounded-xl transition-all duration-300 hover:border-neon-cyan/50 hover:bg-zinc-800/80 active:scale-95"
  >
    <div className="p-3 bg-zinc-800 rounded-lg group-hover:bg-neon-cyan/10 group-hover:text-neon-cyan transition-colors">
      <Icon size={24} />
    </div>
    <div className="ml-4 text-left">
      <h3 className="text-white font-medium text-lg">{title}</h3>
      <p className="text-zinc-500 text-sm">{subtitle}</p>
    </div>
    <ExternalLink size={16} className="ml-auto text-zinc-700 group-hover:text-neon-cyan" />
  </a>
);

export default function App() {
  // Configura tu mensaje de WhatsApp aquí
  const waMessage = encodeURIComponent("Hola Andrés, vi tu presentación en INACAP y me interesa saber más de Jornada40.");
  const waLink = `https://wa.me/56949231786?text=${waMessage}`; // REEMPLAZA CON TU NÚMERO

  return (
    <div className="min-h-screen bg-dark-bg text-zinc-300 flex flex-col items-center px-6 py-12 font-sans">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-24 h-24 bg-gradient-to-tr from-neon-cyan to-blue-600 rounded-full mx-auto mb-4 p-1">
          <div className="w-full h-full bg-dark-bg rounded-full flex items-center justify-center overflow-hidden">
             
             <span className="text-3xl font-bold text-white">AZ</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-white">Andrés Zurita</h1>
        <p className="text-neon-cyan text-sm tracking-widest uppercase mt-2">Semana Chile Emprende 2026</p>
      </div>

      {/* Bio */}
      <div className="max-w-md w-full text-center mb-8">
        <p className="text-zinc-400">
          Desarrollador Full-Stack & Fundador de <span className="text-white">Jornada40</span>. 
          Digitalizando el cumplimiento legal desde San Carlos.
        </p>
      </div>

      {/* Links */}
      <div className="max-w-md w-full">
        <LinkButton 
          href="https://jornada40.cl" 
          icon={Globe} 
          title="Jornada40.cl" 
          subtitle="SaaS de Gestión Documental Ley 40 Horas"
        />
        <LinkButton 
          href="https://www.linkedin.com/in/andreszs4" 
          icon={LinkedinIcon} 
          title="LinkedIn Profesional" 
          subtitle="Conecta con mi trayectoria"
        />
        <LinkButton 
          href={waLink} 
          icon={MessageCircle} 
          title="Hablemos por WhatsApp" 
          subtitle="Respuesta inmediata para proyectos"
        />
        <LinkButton 
          href="https://fehudevelopers.cl" 
          icon={Code} 
          title="Fehu Developers" 
          subtitle="Agencia de Desarrollo de Software"
        />
      </div>

      {/* Footer */}
      <footer className="mt-auto pt-12 text-zinc-600 text-xs flex flex-col items-center italic">
        <p>Construido con React & Tailwind en San Carlos, Ñuble</p>
        <p className="mt-1">© 2026 • Fehu Developer Team</p>
      </footer>
    </div>
  );
}