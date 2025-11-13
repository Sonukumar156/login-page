import { GoogleLogin } from "@react-oauth/google";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";
import Input from "../components/UI/Input";
import { appConfig } from "../config/authConfig";
import { authUtils } from "../utils/authUtils";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email.trim()) {
      setError("Please enter your email.");
      setLoading(false);
      return;
    }

    if (!authUtils.validateEmail(email)) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      setLoading(false);
      return;
    }

    if (!authUtils.validatePassword(password)) {
      setError("Password must be at least 4 characters long.");
      setLoading(false);
      return;
    }

    setTimeout(() => {
      if (email === appConfig.defaultEmail && password === appConfig.defaultPassword) {
        const user = { method: "local", email, timestamp: new Date().toISOString() };
        authUtils.setUser(user);
        navigate("/welcome");
      } else {
        setError("Invalid email or password!");
      }
      setLoading(false);
    }, 1000);
  };

  const handleGoogleSuccess = (credentialResponse) => {
    const user = { 
      method: "google", 
      credential: credentialResponse,
      timestamp: new Date().toISOString()
    };
    authUtils.setUser(user);
    navigate("/welcome");
  };

  const handleGoogleError = () => {
    setError("Google login failed. Please try again.");
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 px-6 text-white text-center gap-8">

      <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
        Welcome Back!
      </h1>

      <p className="text-lg max-w-xl text-gray-200 leading-relaxed">
        Login to continue and enjoy our awesome app features!  
        Use your credentials or continue with Google.
      </p>

      {/* Card */}
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl text-gray-800">
        
        <h2 className="text-2xl font-semibold mb-6 text-center">Sign In</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            error={error.includes("email") ? error : ""}
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            error={error.includes("password") ? error : ""}
          />

          {/* Other error */}
          {error &&
            !error.includes("email") &&
            !error.includes("password") && (
              <div className="text-red-600 bg-red-100 border border-red-300 p-3 rounded-md text-sm text-center">
                {error}
              </div>
            )}

          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="w-full"
          >
            {loading ? "Signing In..." : "Login"}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <span className="relative bg-white px-3 text-gray-500 text-sm">
            or continue with
          </span>
        </div>

        {/* Google Login */}
        <div className="flex justify-center mt-4">
          <div className="bg-white rounded-lg p-3 shadow-lg hover:scale-105 transition-transform">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              useOneTap
              theme="filled_blue"
              size="large"
              text="signin_with"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
