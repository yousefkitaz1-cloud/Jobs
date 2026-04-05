import React from 'react';
import { useNavigate } from 'react-router-dom';

function JobCard({ job }) {
  const navigate = useNavigate();

  const sourceColors = {
    LinkedIn: 'bg-blue-100 text-blue-700',
    Indeed: 'bg-yellow-100 text-yellow-700',
    Glassdoor: 'bg-green-100 text-green-700',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition cursor-pointer"
      onClick={() => navigate(`/job/${job.id}`)}>

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{job.title}</h3>
          <p className="text-gray-500 text-sm">{job.company}</p>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${sourceColors[job.source] || 'bg-gray-100 text-gray-600'}`}>
          {job.source}
        </span>
      </div>

      {/* Location */}
      <div className="flex items-center gap-1 text-gray-400 text-sm mb-4">
        <span>📍</span>
        <span>{job.location}</span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-blue-600 font-medium text-sm">{job.salary || 'Salary not specified'}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            alert('Save feature coming soon! (requires login)');
          }}
          className="text-gray-300 hover:text-red-400 transition text-xl"
        >
          ♥
        </button>
      </div>
    </div>
  );
}

export default JobCard;