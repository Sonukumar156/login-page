import { GoogleLogin } from "@react-oauth/google";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";
import Input from "../components/UI/Input";
import { authServices } from "../services/authServices";
import { authUtils } from "../utils/authUtils";

import { useMsal } from "@azure/msal-react";
import MicrosoftLoginButton from "../components/MicrosoftLoginButton";

function Login() {
  const navigate = useNavigate();
  const { instance } = useMsal();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await authServices.login(email, password);

      authUtils.setUser({
  method: "api",
  token: data.data?.token || data.token,
  user: data.data?.user || data.user,
});


      navigate("/welcome");
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Invalid Password");
      }
    }

    setLoading(false);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const data = await authServices.googleLogin(credentialResponse);

      authUtils.setUser({
        method: "google",
        token: data.token,
        user: data.user,
      });

      navigate("/welcome");
    } catch (err) {
      setError("Google login failed");
    }
  };

  const handleMicrosoftSuccess = async (msResponse) => {
    try {
      const data = await authServices.microsoftLogin({
        token: msResponse.idToken,
      });

      authUtils.setUser({
        method: "microsoft",
        token: data.token,
        user: data.user,
      });

      navigate("/welcome");
    } catch (err) {
      setError("Microsoft login failed");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-white px-6 text-gray-800 text-center gap-6">
      
      <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
        Voicenet.AI
      </h1>

      <div className="bg-white w-full max-w-sm p-6 rounded-2xl shadow-xl border border-gray-100">
        
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-md">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Welcome Back</h2>
          <p className="text-gray-600 text-sm">Sign in to your account</p>
        </div>

        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3">
            <Input
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-700 text-center text-sm font-medium">
                {error}
              </p>
            </div>
          )}

          <Button 
            type="submit" 
            variant="primary" 
            disabled={loading}
            className="w-full py-2 font-semibold"
          >
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-3 bg-white text-gray-500">or continue with</span>
          </div>
        </div>

        
        <div className="grid grid-cols-1 gap-3">
        
          <div>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => setError("Google login failed")}
              theme="filled_blue"
              size="medium"
              text="continue_with"
              shape="rectangular"
              width="100%"
            />
          </div>
          <div>
            <MicrosoftLoginButton onSuccess={handleMicrosoftSuccess} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;