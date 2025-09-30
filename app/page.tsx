"use client";
import { useState, useEffect } from "react";
export default function Home() {
  const [data, setData] = useState([])
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users?_limit=3') // Fetch 5 mock posts
      .then(response => response.json())
      .then(json => setData(json))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-purple-600 mb-4">Welcome to Kahee Publisher Dashboard</h1>
      <p className="text-lg text-gray-700 mb-6">Mock Analytics Data:</p>
      <div className="list-disc bg-white p-4 rounded shadow">
        {data.map(item => (
            <p key={item.id} className="mb-2">
              Impressions for Post User {item.id}: {item.name} (Revenue: ${Math.random() * 1000})
            </p>
          ))}
      </div>
      <button className="bg-gray p-6 rounded-lg shadow-md w-full max-w-md hover:bg-purple-700">
      Refresh Data
      </button>
    </div>
  );
}