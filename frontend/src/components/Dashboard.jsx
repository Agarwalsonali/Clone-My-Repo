import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data when the component mounts
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get('http://localhost:8080/dashboard');
        setDashboardData(res.data); // Assuming the response data is what you need
      } catch (err) {
        setError('Failed to fetch dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData(); // Call the async function
  }, []); // Empty dependency array to run the effect only once when the component mounts

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-100">
        <h1 className="text-xl text-gray-600">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-100">
        <h1 className="text-xl text-red-500">{error}</h1>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="flex-1 p-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome to Your Dashboard!
          </h1>
          <p className="mt-4 text-gray-600">
            {dashboardData ? dashboardData.message : 'No data available.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
