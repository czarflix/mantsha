import React, { useState } from 'react';
import { LogIn } from 'lucide-react';

export const SignIn = ({ onSignIn, onSwitchToSignUp, users }) => {
  const [selectedUserId, setSelectedUserId] = useState(users[0].userId);

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedUser = users.find(u => u.userId === selectedUserId);
    onSignIn(selectedUser);
  };

  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-white shadow-md border border-neutral-200 rounded-md">
        <div className="flex justify-center mb-6">
          <LogIn className="h-10 w-10 text-brand-primary" />
        </div>
        <h2 className="text-2xl font-bold text-center text-neutral-900 mb-6">Sign In (Prototype)</h2>
        <p className="text-center text-sm text-neutral-700 mb-6">
          This is a prototype. Please select a user to simulate logging in.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="user-select">
              Select User
            </label>
            <select
              id="user-select"
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            >
              {users.map(user => (
                <option key={user.userId} value={user.userId}>
                  {user.name} (CGPA: {user.cgpa}, Course: {user.course})
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-brand-primary text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark transition-colors"
          >
            Sign In As This User
          </button>
        </form>
        <p className="text-center text-sm text-neutral-700 mt-6">
          Need a (mock) account?{' '}
          <button
            onClick={onSwitchToSignUp}
            className="font-medium text-brand-primary hover:underline"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};
