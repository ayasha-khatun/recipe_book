import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center">
      <img src="" alt="" />
      <h1 className="text-6xl font-bold text-red-500">404</h1>
      <p className="text-lg mt-4">Page Not Found</p>
      <Link to="/" className="mt-6 px-4 py-2 bg-green-500 text-white rounded-lg">
        Go Home
      </Link>
    </div>
  );
};

export default ErrorPage;
