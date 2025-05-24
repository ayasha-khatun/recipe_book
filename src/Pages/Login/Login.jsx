import React, { useContext } from 'react';
import { FaGoogle } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContexts';
import Swal from 'sweetalert2';

const Login = () => {

    const {signInUser, googleLogin} = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
  const from = location.state?.from?.pathname || '/';

    const handleLogin = e =>{
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        signInUser(email, password)
        .then(result => {
            const user = result.user;
            console.log(user);
            const signInInfo = {
                email: user.email,
                name: user.name,

            }

            fetch('http://localhost:3000/users', {
                method: 'PATCH',
                headers:{
                    'content-type': 'application/json'
                },
                body: JSON.stringify(signInInfo)
            })
            .then(res => res.json())
            .then(data => {
          navigate(from, { replace: true });
               
                Swal.fire({
                        icon: 'success',
                        title: 'Login Successfull',
                        text: data.message,
                      });
            })
        })
        .catch(error =>{
            Swal.fire({
                    icon: 'error',
                    title: 'Login failed',
                    text: error.message,
                  });
        })
    }

     const handleGoogleLogin = async () => {

          await googleLogin();
          navigate(from, { replace: true });
      };

    return (
        <div className="card bg-base-100 max-w-md mx-auto shrink-0 shadow-2xl mt-4">
      <div className="p-8 rounded-lg shadow-lg bg-white max-w-md w-full">
        <h2 className="text-2xl font-bold mb-2 text-green-800 text-center">Login</h2>

        <form onSubmit={handleLogin} className='fieldset'>
          <label className="label">Email:</label>
          <input name="email" type="email" placeholder="Email" required className="w-full p-2 border rounded" />
          <label className="label">Password:</label>
          <input name="password" type="password" placeholder="Password" required className="w-full p-2 border rounded" />
          <div><Link to='/forget' className="link link-hover">Forgot password?</Link></div>


          <button type="submit" className="w-full text-lg font-semibold bg-green-500 text-white py-1 my-2 rounded hover:bg-green-600 transition">
            Login
          </button>
        </form>

        <div className="text-center mb-2">or</div>

        <button onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition"
        >
          <FaGoogle className="mr-2" /> Login with Google
        </button>

        <p className="mt-4 text-sm text-center">
          Don't have an account?{' '}
          <Link to="/auth/register" className="text-green-600 hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
    );
};

export default Login;