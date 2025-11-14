import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";
import { getAllStoreSummary } from "../services/productService";
import { authUtils } from "../utils/authUtils";

function Welcome() {
  const navigate = useNavigate();
  const user = authUtils.getUser();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    console.log("Current user from localStorage:", user);


    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await getAllStoreSummary();

      if (response.status === "Success") {
        setProducts(response.data.product || []);
      } else {
        setError("Failed to fetch products");
      }
    } catch (err) {
      setError("Error loading products");
      console.error("Product fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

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
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 text-white px-4 py-8">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg mb-4">
            Welcome to Dashboard!
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 leading-relaxed">
            You have successfully logged in. Explore your personalized dashboard and enjoy all the features.
          </p>
        </div>


        <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
          <h3 className="text-yellow-800 font-bold">Debug Info:</h3>
          <p className="text-yellow-700 text-sm">Token: {user.token ? " Present" : " Missing"}</p>
          <p className="text-yellow-700 text-sm">User: {user.user?.name || user.user?.email || "No user data"}</p>
        </div>


        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">
              Products ({products.length})
            </h2>
            <Button
              onClick={fetchProducts}
              variant="primary"
              className="w-full md:w-auto"
            >
              Refresh Products
            </Button>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              <p className="text-gray-600 mt-2">Loading products...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-600 bg-red-100 border border-red-300 p-4 rounded-lg">
                {error}
              </p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No products found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {products.map((product, index) => (
                <div
                  key={product._id}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-indigo-600 bg-indigo-100 px-2 py-1 rounded-full">
                      #{index + 1}
                    </span>
                    <span className="text-xs text-gray-500">ID: {product._id.slice(-6)}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 truncate">
                    {product.name}
                  </h3>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <span className="text-sm text-gray-600">Product Details</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>


        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
          <div className="bg-gradient-to-r from-indigo-100 to-purple-100 p-5 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Hello {user.user?.name || user.user?.email || "User"}!
            </h3>
            <p className="text-gray-700">
              This is your welcome page. You can view all your products here.
            </p>
          </div>
        </div>


        <div className="text-center">
          <Button
            onClick={handleLogout}
            variant="danger"
            className="px-8 py-3 text-lg"
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Welcome;