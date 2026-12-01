'use client';

import { useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('Ready to connect with backend...');

  const testBackend = async () => {
    try {
      const res = await fetch('http://localhost:4000');
      const data = await res.text();
      setMessage(data);
    } catch (error) {
      setMessage('Failed to connect. Make sure NestJS is running!');
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex flex-col gap-6">
        <h1 className="text-4xl font-bold text-blue-400">DevPulse Dashboard</h1>
        <p className="text-gray-300">Welcome Ibrahim, your warm-up project is running successfully!</p>
        
        <div className="p-6 bg-gray-800 rounded-xl border border-gray-700 shadow-lg flex flex-col items-center gap-4">
          <button 
            onClick={testBackend}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow"
          >
            Test Backend Connection
          </button>
          <span className="text-yellow-400 font-medium">{message}</span>
        </div>
      </div>
    </main>
  );
}