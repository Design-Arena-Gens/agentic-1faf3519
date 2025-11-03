'use client';

import { useState } from 'react';
import VideoGenerator from './components/VideoGenerator';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Faceless Video Generator
          </h1>
          <p className="text-xl text-gray-600">
            Create engaging videos perfect for Facebook - tailored for older audiences
          </p>
        </div>

        <VideoGenerator />
      </div>
    </main>
  );
}
