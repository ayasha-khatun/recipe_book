import  { useContext } from 'react';
import { FaGoogle } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContexts';
import Swal from 'sweetalert2';

const Login = () => {
  const { signInUser, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signInUser(email, password)
      .then((result) => {
        const user = result.user;
        const signInInfo = {
          email: user.email,
          name: user.displayName || 'User', // fallback name
        };

        fetch('https://recipe-book-server-orcin.vercel.app/users', {
          method: 'PATCH',
          headers: {
            'content-type': 'application/json',
          },
          body: JSON.stringify(signInInfo),
        })
          .then((res) => res.json())
          .then(() => {
            navigate(from, { replace: true });

            Swal.fire({
              icon: 'success',
              title: 'Login Successful',
              text: 'You are now logged in!',
              timer: 1500,
              showConfirmButton: false,
              position: 'top-end',
            });
          });
      })
      .catch((error) => {
        Swal.fire({
          icon: 'error',
          title: 'Login failed',
          text: error.message,
        });
      });
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      navigate(from, { replace: true });

      Swal.fire({
        icon: 'success',
        title: 'Login Successful',
        text: 'You are now logged in with Google!',
        timer: 1500,
        showConfirmButton: false,
        position: 'top-end',
      });
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Google login failed',
        text: error.message,
      });
    }
  };

  return (
    <div className="card bg-base-100 max-w-md mx-auto shrink-0 shadow-2xl mt-8 dark:bg-gray-900">
      <div className="p-8 rounded-lg shadow-lg bg-white dark:bg-gray-800 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4 text-green-800 dark:text-green-400 text-center">
          Login
        </h2>

        <form onSubmit={handleLogin}>
          <label className="label text-gray-700 dark:text-gray-200">Email:</label>
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="w-full p-2 mb-2 border rounded text-gray-800 dark:text-white dark:bg-gray-700 dark:border-gray-600"
          />

          <label className="label text-gray-700 dark:text-gray-200">Password:</label>
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="w-full p-2 mb-2 border rounded text-gray-800 dark:text-white dark:bg-gray-700 dark:border-gray-600"
          />

          <div className="mb-4">
            <Link to="/forget" className="text-sm text-blue-500 hover:underline dark:text-blue-400">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full text-lg font-semibold bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
          >
            Login
          </button>
        </form>

        <div className="text-center my-4 text-gray-600 dark:text-gray-300">or</div>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition"
        >
          <FaGoogle className="mr-2" /> Login with Google
        </button>

        <p className="mt-4 text-sm text-center text-gray-700 dark:text-gray-300">
          Don&apos;t have an account?{' '}
          <Link to="/auth/register" className="text-green-600 hover:underline dark:text-green-400">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
