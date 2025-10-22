import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Hello() {
  const [message, setMessage] = useState('');  // State to store the message
  const [loading, setLoading] = useState(true);  // State to track loading status
  const [error, setError] = useState(null);  // State to track any error

  // useEffect to fetch data when the component mounts
  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const res = await axios.get('http://localhost:8080/hello');  // Make sure the port is correct (8080)
        setMessage(res.data.message);  // Set the fetched message to state
      } catch (err) {
        setError('Failed to fetch message');  // Set error message if request fails
      } finally {
        setLoading(false);  // Set loading to false once the request is done
      }
    };

    fetchMessage();  // Call the function to fetch data
  }, []);  // Empty dependency array to run the effect only once when the component mounts

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-r from-cyan-500 to-purple-600">
        <h1 className="text-5xl font-extrabold text-white shadow-lg px-6 py-4 rounded-lg">
          Loading...
        </h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-r from-cyan-500 to-purple-600">
        <h1 className="text-5xl font-extrabold text-white shadow-lg px-6 py-4 rounded-lg">
          {error}
        </h1>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-cyan-500 to-purple-600">
      <h1 className="text-5xl font-extrabold text-white shadow-lg px-6 py-4 rounded-lg">
        {message}
      </h1>
    </div>
  );
}

export default Hello;
