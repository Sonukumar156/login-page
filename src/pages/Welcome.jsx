import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";
import { getAllStoreSummary } from "../services/productService";
import { authUtils } from "../utils/authUtils";

function Welcome() {
  const navigate = useNavigate();
  const user = authUtils.getUser();
  const [stores, setStores] = useState([]);
  const [inventoryStats, setInventoryStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
   
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getAllStoreSummary();

   

      if (response.status === "Success") {
        // Extract stores and inventory stats from response
        const storesData = response.data.data.storeStats || [];
        const inventoryData = response.data.data.inventoryStats || {};
        
        setStores(storesData);
        setInventoryStats(inventoryData);
        
        
      } else {
        setError("Failed to fetch store data");
      }
    } catch (err) {
      setError("Error loading store information");
      console.error("Store fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authUtils.removeUser();
    navigate("/");
  };

  // Format capacity to display in tons
  const formatCapacity = (capacity) => {
    return `${(capacity / 1000).toFixed(2)} tons`;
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

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg mb-4">
            Cold Storage Dashboard
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 leading-relaxed">
            Manage your cold storage chambers and inventory efficiently
          </p>
        </div>

        {/* Inventory Summary Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-xl mb-6">
            <h2 className="text-2xl font-bold mb-4">Inventory Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-sm opacity-90">Total Capacity</p>
                <p className="text-2xl font-bold">{formatCapacity(inventoryStats.totalCapacity || 0)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm opacity-90">Occupied</p>
                <p className="text-2xl font-bold">{formatCapacity(inventoryStats.occupiedCapacity || 0)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm opacity-90">Available</p>
                <p className="text-2xl font-bold">{formatCapacity(inventoryStats.availableCapacity || 0)}</p>
              </div>
            </div>
          </div>

          {/* Stores Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">
              Storage Chambers ({stores.length})
            </h2>
            <Button
              onClick={fetchStores}
              variant="primary"
              className="w-full md:w-auto"
              disabled={loading}
            >
              {loading ? "Refreshing..." : "Refresh Data"}
            </Button>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              <p className="text-gray-600 mt-2">Loading storage data...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-600 bg-red-100 border border-red-300 p-4 rounded-lg">
                {error}
              </p>
              <Button
                onClick={fetchStores}
                variant="primary"
                className="mt-4"
              >
                Try Again
              </Button>
            </div>
          ) : stores.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No storage chambers found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stores.map((store, index) => (
                <div
                  key={store.storeId}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  {/* Store Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-xs font-medium text-indigo-600 bg-indigo-100 px-2 py-1 rounded-full">
                        Chamber {index + 1}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">ID: {store.storeId.slice(-6)}</span>
                  </div>

                  {/* Store Name */}
                  <h3 className="text-xl font-bold text-gray-800 mb-4 capitalize">
                    {store.storeName}
                  </h3>

                  {/* Capacity Stats */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total Capacity:</span>
                      <span className="text-sm font-semibold text-gray-800">
                        {formatCapacity(store.totalCapacity)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Occupied:</span>
                      <span className="text-sm font-semibold text-green-600">
                        {formatCapacity(store.occupiedCapacity)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Available:</span>
                      <span className="text-sm font-semibold text-blue-600">
                        {formatCapacity(store.availableCapacity)}
                      </span>
                    </div>
                  </div>

                  {/* Usage Progress Bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Usage</span>
                      <span>
                        {store.totalCapacity > 0 
                          ? `${((store.occupiedCapacity / store.totalCapacity) * 100).toFixed(1)}%`
                          : '0%'
                        }
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: store.totalCapacity > 0 
                            ? `${(store.occupiedCapacity / store.totalCapacity) * 100}%`
                            : '0%'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>


        {/* Logout Button */}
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