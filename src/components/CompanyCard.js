import React from 'react';
import { XCircle } from 'lucide-react';

// Helper function to check eligibility
const checkEligibility = (user, company) => {
  const { eligibility } = company;
  if (user.cgpa < eligibility.cgpa) return false;
  if (!eligibility.course.includes(user.course)) return false;
  // Not eligible if company disallows backlogs (false) AND user has one (true)
  if (eligibility.activeBacklog === false && user.activeBacklog === true) return false;
  return true;
};

export const CompanyCard = ({ company, user, onApplyClick }) => {
  const isEligible = checkEligibility(user, company);

  return (
    <div className="bg-white border border-neutral-200 rounded-md shadow-sm overflow-hidden flex flex-col justify-between">
      <div className="p-5">
        <h3 className="text-xl font-bold text-neutral-900 mb-2">{company.name}</h3>
        <p className="text-brand-primary font-semibold mb-4">{company.role}</p>
        <p className="text-sm text-neutral-700 mb-4 h-20 overflow-y-auto">{company.jd}</p>

        <div className="space-y-2">
          <p className="text-sm"><span className="font-semibold">Vacancies:</span> {company.vacancies}</p>
          <p className="text-sm"><span className="font-semibold">Min CGPA:</span> {company.eligibility.cgpa}</p>
          <p className="text-sm"><span className="font-semibold">Allowed Courses:</span> {company.eligibility.course.join(', ')}</p>
        </div>
      </div>

      <div className="bg-neutral-50 p-5 border-t border-neutral-200">
        {isEligible ? (
          <button
            onClick={onApplyClick}
            className="w-full bg-brand-primary text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark transition-colors"
          >
            Apply Now
          </button>
        ) : (
          <div className="flex items-center justify-center space-x-2 text-danger-500 p-2 bg-red-50 border border-danger-500/30 rounded-md">
            <XCircle size={18} />
            <span className="text-sm font-medium">Not Eligible</span>
          </div>
        )}
      </div>
    </div>
  );
};
