import React, { useState } from 'react';
import { StudentView } from './components/StudentView';
import { AdminView } from './components/AdminView';
import { SignIn } from './components/SignIn';
import { SignUp } from './components/SignUp';
import { Briefcase, Shield, UserPlus, LogIn, LogOut } from 'lucide-react';

// 1. IMPORT THE NEW HOOK
import { useLocalStorage } from './hooks/useLocalStorage';

// 2. IMPORT INITIAL DATA
import {
  initialApplications,
  companies,
  allUsers
} from './data/mockDB';

function App() {
  const [view, setView] = useState('signin');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // 3. USE THE 'useLocalStorage' HOOK
  // This will get "applications" from localStorage, or use 'initialApplications'
  // if localStorage is empty.
  const [applications, setApplications] = useLocalStorage(
    "applications",
    initialApplications
  );

  // --- Auth Handlers ---
  const handleSignIn = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setView('student');
  };

  const handleSignUp = () => {
    const firstUser = allUsers[0];
    setCurrentUser(firstUser);
    setIsAuthenticated(true);
    setView('student');
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setView('signin');
  };

  // --- "Live Flow" Function ---
  // This function adds a new application to the live state AND localStorage
  const handleNewApplication = (newApplicationData) => {
    if (!currentUser) return;

    const newApplication = {
      ...newApplicationData,
      id: `app${Math.floor(Math.random() * 900) + 100}`, // Random ID
      studentName: currentUser.name,
      course: currentUser.course,
      cgpa: currentUser.cgpa,
      activeBacklog: currentUser.activeBacklog,
      userId: currentUser.userId,
    };

    // This now updates both React state AND localStorage
    setApplications([...applications, newApplication]);

    alert("Application Submitted! Data saved to localStorage. Toggling to Admin View.");
    setView('admin');
  };

  // --- Render Logic ---
  const renderView = () => {
    if (isAuthenticated && currentUser) {
      if (view === 'student') {
        return <StudentView
                  user={currentUser}
                  companies={companies}
                  onApply={handleNewApplication}
                />;
      }
      if (view === 'admin') {
        return <AdminView
                  applications={applications} // Pass the live state
                  companies={companies}
                />;
      }
      return <StudentView user={currentUser} companies={companies} onApply={handleNewApplication} />;
    } else {
      if (view === 'signup') return <SignUp onSignUp={handleSignUp} onSwitchToSignIn={() => setView('signin')} />;
      return <SignIn onSignIn={handleSignIn} onSwitchToSignUp={() => setView('signup')} users={allUsers} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100">
      {/* Header Bar */}
      <nav className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Briefcase className="h-8 w-8 text-brand-primary" />
              <span className="ml-2 text-xl font-bold text-neutral-900">CampusDash</span>
            </div>

            <div className="flex items-center space-x-2">
              {isAuthenticated ? (
                <>
                  <NavButton
                    icon={<Briefcase size={16} />}
                    label="Student"
                    onClick={() => setView('student')}
                    isActive={view === 'student'}
                  />
                  <NavButton
                    icon={<Shield size={16} />}
                    label="Admin"
                    onClick={() => setView('admin')}
                    isActive={view === 'admin'}
                  />
                  <button
                    onClick={handleSignOut}
                    className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-neutral-700 hover:bg-neutral-100"
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                  <span className='text-sm text-neutral-700 pl-4 border-l border-neutral-300'>
                    Logged in as: <strong>{currentUser?.name}</strong>
                  </span>
                </>
              ) : (
                <>
                  <NavButton
                    icon={<LogIn size={16} />}
                    label="Sign In"
                    onClick={() => setView('signin')}
                    isActive={view === 'signin'}
                  />
                  <NavButton
                    icon={<UserPlus size={16} />}
                    label="Sign Up"
                    onClick={() => setView('signup')}
                    isActive={view === 'signup'}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>
    </div>
  );
}

// Helper NavButton Component
const NavButton = ({ icon, label, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium
      ${isActive
        ? 'bg-brand-secondary text-brand-primary'
        : 'text-neutral-700 hover:bg-neutral-100'}
    `}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default App;
