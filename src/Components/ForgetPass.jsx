import React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase.init';

const ForgetPass = () => {
    const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  useEffect(() => {
    // if email passed via location state
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleReset = async (e) => {
    e.preventDefault();

    if (!email) {
    //   toast.error('Please enter your email address.');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      window.open('https://mail.google.com', '_blank');
      navigate('/auth/login');
    } catch (error) {
      console.log(error.message || 'Failed to send reset email');
    }
  };
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Forgot Password
        </h2>
        <form onSubmit={handleReset} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700"
          >
            Reset Password
          </button>
        </form>
        <div className="mt-4 text-center">
          <button
            onClick={() => navigate('/auth/login')}
            className="text-sm text-blue-600 hover:underline"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
    );
};

export default ForgetPass;