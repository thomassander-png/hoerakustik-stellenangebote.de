import React from 'react';
import { Ear, Facebook, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Ear className="h-8 w-8 text-brand-400" />
              <span className="font-bold text-xl">Hörakustik Jobs</span>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Die spezialisierte Stellenbörse für das Hörakustik-Handwerk in Deutschland.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Für Bewerber</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white">Alle Jobs</a></li>
              <li><a href="#" className="hover:text-white">Ausbildungsplätze</a></li>
              <li><a href="#" className="hover:text-white">Meisterstellen</a></li>
              <li><a href="#" className="hover:text-white">Karriere-Ratgeber</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Für Unternehmen</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white">Stellenanzeige schalten</a></li>
              <li><a href="#" className="hover:text-white">Preisliste</a></li>
              <li><a href="#" className="hover:text-white">Partner werden</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Rechtliches</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#/impressum" className="hover:text-white">Impressum</a></li>
              <li><a href="#" className="hover:text-white">Datenschutz</a></li>
              <li><a href="#" className="hover:text-white">AGB</a></li>
              <li><a href="#" className="hover:text-white">Kontakt</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Hörakustik Stellenangebote. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;