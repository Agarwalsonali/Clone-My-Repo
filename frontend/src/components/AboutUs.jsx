import React from 'react'
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';

export default function AboutUs() {
    const [aboutData, setAboutData] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(()=>{
        const fetchData = async()=>{
            try {
                const res = await axios.get('http://localhost:8080/about-us');
                setAboutData(res.data);
            } catch (err) {
                setError('Failed to fetch data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    },[]);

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
          <h1 className="text-3xl font-bold text-pink-800">
            Here you can know about our webservice!
          </h1>
          <p className="mt-4 text-black-600">
            {aboutData ? aboutData.message : 'No data available.'}
          </p>
        </div>
      </div>
    </div>
  )
}