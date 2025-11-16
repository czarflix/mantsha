// This file acts as our mock database for the 1-day build.

export const allUsers = [
  {
    userId: "user1",
    name: "Rohan Verma",
    studentId: "A123",
    course: "MCA",
    cgpa: 8.5,
    activeBacklog: false
  },
  {
    userId: "user2",
    name: "Priya Sharma",
    studentId: "B456",
    course: "B.Tech",
    cgpa: 7.2,
    activeBacklog: false
  },
  {
    userId: "user3",
    name: "Aarav Singh",
    studentId: "C789",
    course: "MCA",
    cgpa: 9.1,
    activeBacklog: false
  },
  {
    userId: "user4",
    name: "Sana Khan",
    studentId: "D012",
    course: "MCA",
    cgpa: 6.8, // Ineligible for Newgen
    activeBacklog: false
  },
  {
    userId: "user5",
    name: "Vikram Reddy",
    studentId: "E345",
    course: "MBA",
    cgpa: 8.2,
    activeBacklog: true // Ineligible for Newgen, but OK for Blinkit
  },
];


export const companies = [
  {
    id: "newgen-software",
    name: "Newgen Software",
    logoUrl: "https://example.com/logo/newgen.png",
    role: "Software Engineer Intern",
    jd: "Looking for a proactive SDE intern with skills in Java, Python, and SQL.",
    vacancies: 15,
    eligibility: {
      cgpa: 7.0,
      course: ["MCA", "B.Tech"],
      activeBacklog: false, // false = no active backlogs allowed
    },
    formFields: [
      { name: "githubUrl", label: "GitHub URL", type: "text" },
      { name: "linkedInUrl", label: "LinkedIn URL", type: "text" },
    ],
  },
  {
    id: "blinkit",
    name: "Blinkit",
    logoUrl: "https://example.com/logo/blinkit.png",
    role: "Product Management Intern",
    jd: "Fast-paced environment, looking for a PM intern to own features.",
    vacancies: 5,
    eligibility: {
      cgpa: 8.0,
      course: ["MCA", "MBA"],
      activeBacklog: true, // true = active backlogs ARE allowed
    },
    formFields: [
      { name: "linkedInUrl", label: "LinkedIn URL", type: "text" },
      { name: "productIdea", label: "Your Favorite Product (and why)", type: "textarea" },
    ],
  },
];

// This is just the *initial* state. New applications will be added to localStorage.
export const initialApplications = [
  {
    id: "app001",
    userId: "user1",
    companyId: "newgen-software",
    studentName: "Rohan Verma",
    course: "MCA",
    cgpa: 8.5,
    activeBacklog: false,
    didTransform: false,
    resumeFileName: "rohan_verma_resume.pdf",
    resumeDataUrl: "" // No resume for mock data
  },
  {
    id: "app004",
    userId: "user3",
    companyId: "blinkit",
    studentName: "Aarav Singh",
    course: "MCA",
    cgpa: 9.1,
    activeBacklog: false,
    didTransform: false,
    resumeFileName: "aarav_singh_pm.pdf",
    resumeDataUrl: "" // No resume for mock data
  },
];
