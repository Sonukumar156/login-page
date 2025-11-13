import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Welcome from "./pages/Welcome";
import { authUtils } from "./utils/authUtils";
const ProtectedRoute = ({ children }) => {
  return authUtils.isAuthenticated() ? children : <Navigate to="/login" />;
};
const PublicRoute = ({ children }) => {
  return !authUtils.isAuthenticated() ? children : <Navigate to="/welcome" />;
};

function App() {
  const appStyle = {
    minHeight: "100vh",
    fontFamily: "'Poppins', sans-serif"
  };

  return (
    <Router>
      <div style={appStyle}>
        <Routes>
          <Route 
            path="/" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          <Route 
            path="/welcome" 
            element={
              <ProtectedRoute>
                <Welcome />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
  
}

export default App;