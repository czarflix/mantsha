import React from 'react';
import { UserPlus } from 'lucide-react';

export const SignUp = ({ onSignUp, onSwitchToSignIn }) => {
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-white shadow-md border border-neutral-200 rounded-md">
        <div className="flex justify-center mb-6">
          <UserPlus className="h-10 w-10 text-brand-primary" />
        </div>
        <h2 className="text-2xl font-bold text-center text-neutral-900 mb-6">Create Account</h2>
        <form onSubmit={(e) => { e.preventDefault(); onSignUp(); }}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="name">Full Name</label>
            <input type="text" id="name" className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="email">Email Address</label>
            <input type="email" id="email" className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm" />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="password">Password</label>
            <input type="password" id="password" className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm" />
          </div>
          <button
            type="submit"
            className="w-full bg-brand-primary text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark transition-colors"
          >
            Sign Up (Mock)
          </button>
        </form>
        <p className="text-center text-sm text-neutral-700 mt-6">
          Already have an account?{' '}
          <button onClick={onSwitchToSignIn} className="font-medium text-brand-primary hover:underline">
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};
