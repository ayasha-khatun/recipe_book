import Lottie from "lottie-react";
import { Link } from "react-router";
import lottieAnimation from "../../assets/lottie/Animation - 1749739362482.json"

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center">
      <Lottie animationData={lottieAnimation} loop={true} className="w-72 h-72"></Lottie>
      <h1 className="text-6xl font-bold text-red-500">404</h1>
      <p className="text-lg mt-4">Page Not Found</p>
      <Link to="/" className="mt-6 px-4 py-2 bg-green-500 text-white rounded-lg">
        Go Home
      </Link>
    </div>
  );
};

export default ErrorPage;
