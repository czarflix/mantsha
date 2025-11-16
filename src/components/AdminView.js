import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download } from 'lucide-react'; // Import icon

// --- Helper Functions (Same as before) ---
const getEligibleApplicants = (applicants, company) => {
  const { eligibility } = company;
  return applicants.filter(app => {
    const isCgpaOk = app.cgpa >= eligibility.cgpa;
    const isCourseOk = eligibility.course.includes(app.course);
    const isBacklogOk = eligibility.activeBacklog || !app.activeBacklog;
    return isCgpaOk && isCourseOk && isBacklogOk;
  });
};

const getCourseBreakdown = (applicants) => {
  const breakdown = applicants.reduce((acc, app) => {
    acc[app.course] = (acc[app.course] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(breakdown).map(([name, value]) => ({ name, value }));
};

const CHART_COLORS = ['#059669', '#6ee7b7', '#f0fdf4', '#14532d']; // Our brand colors

// --- Main Component ---
export const AdminView = ({ applications, companies }) => {
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies[0].id);

  const {
    company,
    companyApplications,
    eligibleApplicants,
    totalTransformed,
    courseData,
    transformedApplicants
  } = useMemo(() => {
    const company = companies.find(c => c.id === selectedCompanyId);
    const companyApplications = applications.filter(a => a.companyId === selectedCompanyId);
    const eligibleApplicants = getEligibleApplicants(companyApplications, company);
    const totalTransformed = companyApplications.filter(a => a.didTransform).length;
    const courseData = getCourseBreakdown(companyApplications);
    const transformedApplicants = companyApplications.filter(a => a.didTransform);

    return {
      company,
      companyApplications,
      eligibleApplicants,
      totalTransformed,
      courseData,
      transformedApplicants
    };
  }, [selectedCompanyId, applications, companies]);

  return (
    <div className="space-y-8">
      {/* Header and Selector */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-neutral-900">Admin Dashboard</h1>
        <div className="mt-4 md:mt-0">
          <label htmlFor="company-select" className="text-sm font-medium mr-2">Select Company:</label>
          <select
            id="company-select"
            value={selectedCompanyId}
            onChange={(e) => setSelectedCompanyId(e.target.value)}
            className="p-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
          >
            {companies.map(c => (
              <option key={c.id} value={c.id}>{c.name} - {c.role}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Applications" value={companyApplications.length} />
        <StatCard title="Total Vacancies" value={company.vacancies} />
        <StatCard title="Eligible Applicants" value={eligibleApplicants.length} />
        <StatCard title="Resumes Transformed" value={totalTransformed} />
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Tables */}
        <div className="lg:col-span-2 space-y-6">
          <StudentTable title="All Applicants" students={companyApplications} />
          {/* We show the 'eligible' table as well */}
          <StudentTable title="Eligible Applicants" students={eligibleApplicants} />
        </div>

        {/* Right Column: Chart */}
        <div className="bg-white p-6 border border-neutral-200 rounded-md shadow-sm">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Course Breakdown</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={courseData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                >
                  {courseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Sub-Components ---

const StatCard = ({ title, value }) => (
  <div className="bg-white p-6 border border-neutral-200 rounded-md shadow-sm">
    <h4 className="text-sm font-medium text-neutral-700 mb-1">{title}</h4>
    <p className="text-3xl font-bold text-brand-primary">{value}</p>
  </div>
);

// *** MODIFIED StudentTable to show resume link ***
const StudentTable = ({ title, students }) => (
  <div className="bg-white border border-neutral-200 rounded-md shadow-sm overflow-hidden">
    <h3 className="text-lg font-semibold text-neutral-900 p-4 border-b border-neutral-200">{title}</h3>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-neutral-50 text-xs font-medium text-neutral-700 uppercase">
          <tr>
            <th className="px-4 py-3">Student Name</th>
            <th className="px-4 py-3">Course</th>
            <th className="px-4 py-3">CGPA</th>
            <th className="px-4 py-3">Resume</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200">
          {students.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-4 text-neutral-700">No students found.</td>
            </tr>
          ) : (
            students.map(student => (
              <tr key={student.id} className="hover:bg-neutral-50">
                <td className="px-4 py-3 font-medium text-neutral-900">{student.studentName}</td>
                <td className="px-4 py-3">{student.course}</td>
                <td className="px-4 py-3">{student.cgpa}</td>
                <td className="px-4 py-3">
                  {/* NEW LINK: This opens the Base64 data in a new tab */}
                  {student.resumeDataUrl ? (
                    <a
                      href={student.resumeDataUrl}
                      download={student.resumeFileName} // Suggests a filename
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-sm font-medium text-brand-primary hover:underline"
                    >
                      <Download size={14} />
                      <span>{student.resumeFileName}</span>
                    </a>
                  ) : (
                    <span className="text-sm text-neutral-500">N/A</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);
