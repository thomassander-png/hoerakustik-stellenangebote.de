import React from 'react';
import { MapPin, Building2, Clock, Banknote, ArrowRight } from 'lucide-react';
import { Job } from '../types';

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300 flex flex-col md:flex-row gap-6 group">
      <div className="flex-shrink-0">
        <img 
          src={job.imageUrl} 
          alt={job.company} 
          className="w-16 h-16 md:w-20 md:h-20 rounded-lg object-cover bg-gray-100"
        />
      </div>
      
      <div className="flex-grow">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start">
          <div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors mb-1">
              {job.title}
            </h3>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
              <span className="flex items-center gap-1">
                <Building2 size={14} /> {job.company}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={14} /> {job.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} /> {job.type}
              </span>
            </div>
          </div>
          {job.salaryRange && (
            <div className="hidden md:flex items-center text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full whitespace-nowrap">
              <Banknote size={14} className="mr-1" /> {job.salaryRange}
            </div>
          )}
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {job.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-wrap gap-2">
            {job.tags.map((tag, idx) => (
              <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                {tag}
              </span>
            ))}
            <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs text-gray-400">
              {job.postedAt}
            </span>
          </div>
          <button className="text-brand-600 font-medium text-sm flex items-center hover:underline">
            Details <ArrowRight size={16} className="ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;