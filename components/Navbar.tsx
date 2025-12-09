import React, { useState } from 'react';
import { Ear, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <a href="#/" className="flex-shrink-0 flex items-center gap-2">
              <Ear className="h-8 w-8 text-brand-600" />
              <div className="flex flex-col">
                <span className="font-bold text-xl text-gray-900 leading-tight">Hörakustik</span>
                <span className="text-xs text-brand-600 font-medium tracking-wider uppercase">Stellenangebote</span>
              </div>
            </a>
          </div>
          
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a href="#/" className="text-gray-500 hover:text-brand-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Jobsuche</a>
            <a href="#/" className="text-gray-500 hover:text-brand-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Für Arbeitgeber</a>
            <a href="#/impressum" className="text-gray-500 hover:text-brand-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Impressum</a>
            <a href="#/" className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors shadow-sm">
              Stelle aufgeben
            </a>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-500"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Jobsuche</a>
            <a href="#/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Für Arbeitgeber</a>
            <a href="#/impressum" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Impressum</a>
            <a href="#/" className="block w-full text-center px-4 py-3 mt-4 rounded-lg font-medium text-white bg-brand-600 hover:bg-brand-700">
              Stelle aufgeben
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;