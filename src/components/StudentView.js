import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ApplicationForm } from './ApplicationForm';
import { CompanyCard } from './CompanyCard';

export const StudentView = ({ user, companies, onApply }) => {
  const [selectedCompany, setSelectedCompany] = useState(null);

  if (selectedCompany) {
    return (
      <div>
        <button
          onClick={() => setSelectedCompany(null)}
          className="flex items-center space-x-2 text-sm font-medium text-neutral-700 hover:text-brand-primary mb-4"
        >
          <ArrowLeft size={16} />
          <span>Back to All Companies</span>
        </button>
        <ApplicationForm
          company={selectedCompany}
          user={user}
          onSubmit={onApply}
        />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-neutral-900 mb-6">Hiring Companies</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map(company => (
          <CompanyCard
            key={company.id}
            company={company}
            user={user}
            onApplyClick={() => setSelectedCompany(company)}
          />
        ))}
      </div>
    </div>
  );
};
