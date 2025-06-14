import React, { useContext, useState } from 'react';
import { FaGoogle } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContexts';
import Swal from 'sweetalert2';

const Register = () => {
  const { createUser, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const [passwordError, setPasswordError] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const { email, password, ...rest } = Object.fromEntries(formData.entries());

    setPasswordError('');

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const isLongEnough = password.length >= 6;

    if (!hasUppercase || !hasLowercase || !isLongEnough) {
      setPasswordError(
        'Password must contain at least one uppercase letter, one lowercase letter, and be at least 6 characters long.'
      );
      return;
    }

    const userProfile = {
      email,
      ...rest,
    };

    createUser(email, password)
      .then((result) => {
        fetch('https://recipe-book-server-orcin.vercel.app/users', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
          },
          body: JSON.stringify(userProfile),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.insertedId) {
              Swal.fire({
                position: 'top-end',
                icon: 'success',
                title: 'Account has been created',
                showConfirmButton: false,
                timer: 1500,
              });
              navigate(from, { replace: true });
            }
          });
      })
      .catch((error) => {
        Swal.fire({
          icon: 'error',
          title: 'Registration failed',
          text: error.message,
        });
      });
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      navigate(from, { replace: true });
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Google login failed',
        text: error.message,
      });
    }
  };

  return (
    <div className="card bg-base-100 max-w-md mx-auto shrink-0 shadow-2xl mt-4 dark:bg-gray-900">
      <div className="p-8 rounded-lg shadow-lg bg-white dark:bg-gray-800 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4 text-green-800 dark:text-green-400 text-center">Register</h2>

        <form onSubmit={handleRegister}>
          <label className="label text-gray-700 dark:text-gray-200">Name:</label>
          <input
            name="name"
            type="text"
            placeholder="Name"
            required
            className="w-full p-2 mb-2 border rounded text-gray-800 dark:text-white dark:bg-gray-700 dark:border-gray-600"
          />

          <label className="label text-gray-700 dark:text-gray-200">Email:</label>
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="w-full p-2 mb-2 border rounded text-gray-800 dark:text-white dark:bg-gray-700 dark:border-gray-600"
          />

          <label className="label text-gray-700 dark:text-gray-200">Photo URL:</label>
          <input
            name="photo"
            type="text"
            placeholder="Photo URL"
            required
            className="w-full p-2 mb-2 border rounded text-gray-800 dark:text-white dark:bg-gray-700 dark:border-gray-600"
          />

          <label className="label text-gray-700 dark:text-gray-200">Password:</label>
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="w-full p-2 mb-1 border rounded text-gray-800 dark:text-white dark:bg-gray-700 dark:border-gray-600"
          />

          {passwordError && (
            <p className="text-red-500 text-sm mt-1">{passwordError}</p>
          )}

          <button
            type="submit"
            className="w-full text-lg font-semibold bg-green-500 text-white py-2 mt-4 rounded hover:bg-green-600 transition"
          >
            Register
          </button>
        </form>

        <div className="text-center my-4 text-gray-600 dark:text-gray-300">or</div>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition"
        >
          <FaGoogle className="mr-2" /> Register with Google
        </button>

        <p className="mt-4 text-sm text-center text-gray-700 dark:text-gray-300">
          Already have an account?{' '}
          <Link to="/auth/login" className="text-green-600 hover:underline dark:text-green-400">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
