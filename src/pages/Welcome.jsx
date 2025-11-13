import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";
import { authUtils } from "../utils/authUtils";

function Welcome() {
  const navigate = useNavigate();
  const user = authUtils.getUser();

  const handleLogout = () => {
    authUtils.removeUser();
    navigate("/");
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 text-white px-4">
        <div className="bg-white text-gray-800 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
          <p className="mb-6">Please log in to access this page.</p>

          <Button 
            onClick={() => navigate("/login")}
            variant="primary"
            className="w-full"
          >
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-center px-6 py-10">
      
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg mb-4">
        Welcome to Dashboard!
      </h1>

      {/* Subtitle */}
      <p className="text-lg max-w-2xl text-gray-200 leading-relaxed mb-10">
        You have successfully logged in. Explore your personalized dashboard and enjoy all the features.
      </p>

      {/* Card */}
      <div className="bg-white text-gray-800 w-full max-w-md p-8 rounded-2xl shadow-2xl mb-10">
        
        <div className="bg-gray-100 p-5 rounded-xl mt-4">
          <h3 className="text-gray-700 text-lg font-medium">
            Hello this is my welcome page !!!
          </h3>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 flex-wrap">
        <Button 
          onClick={handleLogout}
          variant="danger"
          className="px-6"
        >
          Logout
        </Button>
      </div>

    </div>
  );
}

export default Welcome;
