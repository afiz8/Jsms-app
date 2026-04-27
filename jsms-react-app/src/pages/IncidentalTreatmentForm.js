import React from 'react';
import IncidentalTreatment from '../components/IncidentalTreatment';

const IncidentalTreatmentForm = () => {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
          📋 Incidental Treatment Form
        </h1>
        <IncidentalTreatment />
      </div>
    </div>
  );
};

export default IncidentalTreatmentForm;

