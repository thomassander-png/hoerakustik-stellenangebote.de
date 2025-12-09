import React, { useState } from 'react';
import { Search, MapPin, Filter } from 'lucide-react';
import JobCard from '../components/JobCard';
import { JOB_LISTINGS } from '../constants';
import { JobType } from '../types';

const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('Alle');

  const filteredJobs = JOB_LISTINGS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'Alle' || job.type === selectedType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-217358c7e618?auto=format&fit=crop&q=80&w=2000" 
            alt="Hörakustiker bei der Arbeit" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-900/60 to-brand-900/90" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 text-center md:text-left">
            Karriere in der <span className="text-brand-400">Hörakustik</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-100 max-w-2xl mb-10 text-center md:text-left leading-relaxed">
            Finden Sie die besten Stellenangebote für Hörakustiker, Meister und Auszubildende. 
            Verbinden Sie Handwerk mit modernster Technologie und helfen Sie Menschen, besser zu hören.
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl bg-white p-2 rounded-xl shadow-lg flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100">
              <Search className="text-gray-400 mr-3" size={20} />
              <input 
                type="text" 
                placeholder="Jobtitel, Firma oder Stichwort" 
                className="w-full text-gray-900 placeholder-gray-400 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex-1 flex items-center px-4 py-2">
              <MapPin className="text-gray-400 mr-3" size={20} />
              <input 
                type="text" 
                placeholder="Stadt oder PLZ" 
                className="w-full text-gray-900 placeholder-gray-400 outline-none"
              />
            </div>
            <button className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
              Suchen
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Filter size={18} className="text-brand-600" />
                <h3 className="font-bold text-gray-900">Filter</h3>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="jobtype" 
                    className="text-brand-600 focus:ring-brand-500"
                    checked={selectedType === 'Alle'}
                    onChange={() => setSelectedType('Alle')}
                  />
                  <span className="text-gray-700">Alle Jobs</span>
                </label>
                {Object.values(JobType).map((type) => (
                  <label key={type} className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="jobtype" 
                      className="text-brand-600 focus:ring-brand-500"
                      checked={selectedType === type}
                      onChange={() => setSelectedType(type)}
                    />
                    <span className="text-gray-700">{type}</span>
                  </label>
                ))}
              </div>

              <div className="mt-8 p-4 bg-brand-50 rounded-lg border border-brand-100">
                <h4 className="font-bold text-brand-800 text-sm mb-2">Warum Hörakustik?</h4>
                <p className="text-brand-700 text-xs leading-relaxed">
                  Ein krisensicherer Job mit Zukunft, Hightech und viel Menschenkontakt.
                </p>
              </div>
            </div>
          </div>

          {/* Job List */}
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {searchTerm ? 'Suchergebnisse' : 'Aktuelle Stellenangebote'}
              </h2>
              <span className="text-gray-500 text-sm">
                {filteredJobs.length} {filteredJobs.length === 1 ? 'Treffer' : 'Treffer'}
              </span>
            </div>

            <div className="space-y-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                  <p className="text-gray-500">Keine Jobs gefunden, die zu Ihren Suchkriterien passen.</p>
                  <button 
                    onClick={() => {setSearchTerm(''); setSelectedType('Alle');}}
                    className="mt-4 text-brand-600 hover:text-brand-700 font-medium"
                  >
                    Filter zurücksetzen
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* SEO Text Section */}
      <section className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Arbeiten in der Hörakustik</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Die Hörakustik ist ein vielfältiges und zukunftssicheres Berufsfeld, das medizinisches Wissen, handwerkliches Geschick, 
            soziale Kompetenz und Interesse an modernster Technik vereint. Angesichts des demografischen Wandels steigt der Bedarf 
            an qualifizierten Fachkräften stetig. Egal ob als Auszubildender, Geselle oder Hörakustikmeister – die Branche bietet 
            exzellente Aufstiegschancen und sichere Arbeitsplätze.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="p-4">
              <div className="text-brand-600 font-bold text-3xl mb-2">Systemrelevant</div>
              <p className="text-sm text-gray-500">Sicherer Arbeitsplatz auch in Krisenzeiten.</p>
            </div>
            <div className="p-4">
              <div className="text-brand-600 font-bold text-3xl mb-2">Technologie</div>
              <p className="text-sm text-gray-500">Arbeiten mit modernster KI-gestützter Hörtechnik.</p>
            </div>
            <div className="p-4">
              <div className="text-brand-600 font-bold text-3xl mb-2">Menschen</div>
              <p className="text-sm text-gray-500">Direkter Kundenkontakt und Verbesserung der Lebensqualität.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;