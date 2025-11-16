import React, { useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';

export const ApplicationForm = ({ company, user, onSubmit }) => {
  const [formData, setFormData] = useState({});

  // NEW state for file handling
  const [fileName, setFileName] = useState("");
  const [resumeDataUrl, setResumeDataUrl] = useState(""); // This will hold the Base64 string
  const [isReadingFile, setIsReadingFile] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // NEW file handler with FileReader
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      setFileName("");
      setResumeDataUrl("");
      return;
    }

    setIsReadingFile(true);
    setFileName(file.name);

    // Use FileReader to read file as Base64 Data URL
    const reader = new FileReader();
    reader.onloadend = () => {
      // This result is the Base64 string
      setResumeDataUrl(reader.result);
      setIsReadingFile(false);
    };
    reader.onerror = () => {
      console.error("Error reading file");
      setIsReadingFile(false);
      setFileName("");
      setResumeDataUrl("");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!resumeDataUrl) {
      alert("Please upload a resume and wait for it to process.");
      return;
    }

    // Create the new application data object
    const newApplicationData = {
      companyId: company.id,
      formData,
      resumeFileName: fileName, // Store the name
      resumeDataUrl: resumeDataUrl, // Store the Base64 data
      didTransform: false,
    };

    // Pass this data UP to App.js
    onSubmit(newApplicationData);
  };

  return (
    <div className="bg-white p-8 border border-neutral-200 rounded-md shadow-sm max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-neutral-900 mb-2">{company.name}</h2>
      <p className="text-xl text-brand-primary font-semibold mb-6">{company.role}</p>

      <form onSubmit={handleSubmit}>
        {/* Dynamic Form Fields */}
        <div className="space-y-4 mb-6">
          {company.formFields.map(field => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor={field.name}>
                {field.label}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
                  required
                />
              ) : (
                <input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
                  required
                />
              )}
            </div>
          ))}
        </div>

        {/* Resume Section (Modified) */}
        <div className="mb-6 p-4 bg-neutral-50 rounded-md border border-neutral-200">
          <label className="block text-sm font-medium text-neutral-700 mb-2" htmlFor="resume_file">
            Upload Your Resume
          </label>
          <div className="flex items-center space-x-4">
            <Upload size={16} className="text-neutral-700" />
            <input
              type="file"
              id="resume_file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="block w-full text-sm text-neutral-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-brand-secondary file:text-brand-primary hover:file:bg-brand-primary/20"
              required
            />
          </div>
          {isReadingFile && (
            <div className="flex items-center space-x-2 text-sm text-neutral-700 mt-2">
              <Loader2 size={16} className="animate-spin" />
              <span>Processing file...</span>
            </div>
          )}
          {fileName && !isReadingFile && (
            <p className="text-sm text-brand-primary font-medium mt-2">
              File Ready: {fileName}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isReadingFile}
          className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-md hover:bg-brand-dark transition-colors disabled:opacity-50"
        >
          {isReadingFile ? "Processing..." : "Submit Application"}
        </button>
      </form>
    </div>
  );
};
