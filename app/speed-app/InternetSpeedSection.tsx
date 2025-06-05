'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaDownload, 
  FaUpload, 
  FaWifi,
  FaRedo,
  FaMapMarkerAlt,
  FaGlobe
} from 'react-icons/fa';

interface SpeedResult {
  download: number;
  upload: number;
  ping: number;
  jitter: number;
  timestamp: Date;
  location: string;
  isp: string;
}

interface TestProgress {
  phase: 'idle' | 'ping' | 'download' | 'upload' | 'complete';
  progress: number;
  speed: number;
}

interface Props {
  onTestStart: () => void;
  onTestComplete: (result: SpeedResult) => void;
  isTestRunning: boolean;
  testProgress: TestProgress;
  currentResult: SpeedResult | null;
  userLocation: string;
  userISP: string;
}

export default function InternetSpeedSection({
  onTestStart,
  onTestComplete,
  isTestRunning,
  testProgress,
  currentResult,
  userLocation,
  userISP
}: Props) {
  
  const formatSpeed = (speed: number): string => {
    if (speed < 1) return `${(speed * 1000).toFixed(0)} Kbps`;
    return `${speed.toFixed(1)} Mbps`;
  };

  const getSpeedGrade = (speed: number): { grade: string; color: string } => {
    if (speed >= 100) return { grade: 'A+', color: 'text-green-400' };
    if (speed >= 50) return { grade: 'A', color: 'text-green-400' };
    if (speed >= 25) return { grade: 'B', color: 'text-yellow-400' };
    if (speed >= 10) return { grade: 'C', color: 'text-orange-400' };
    if (speed >= 5) return { grade: 'D', color: 'text-red-400' };
    return { grade: 'F', color: 'text-red-500' };  };  return (
    <div className="bg-black min-h-screen flex flex-col">
      {/* Navbar Spacer */}
      <div className="h-24"></div>
      <div className="pt-16 pb-12 flex-1 flex justify-center">
        <div className="w-full max-w-4xl px-8 flex flex-col items-center">          {/* Header Section */}
          <div className="text-center mb-12 w-full">
            <h1 className="text-3xl md:text-4xl font-semibold text-white mb-2">
              Your Internet Speed
            </h1>
            {process.env.NODE_ENV === 'development' && (
              <div className="mt-4 p-3 bg-yellow-900/50 border border-yellow-500/50 rounded-lg text-yellow-300 text-sm max-w-2xl mx-auto">
                <strong>Development Mode:</strong> Results may not reflect actual internet speeds when running locally. Deploy to production for accurate testing.
              </div>
            )}
            {!currentResult && !isTestRunning && (
              <div className="mt-4 p-3 bg-blue-900/50 border border-blue-500/50 rounded-lg text-blue-300 text-sm max-w-2xl mx-auto">
                Speed test will start automatically...
              </div>
            )}
          </div>          {/* Progress Indicator */}
          {isTestRunning && (
            <div className="text-center mb-8 w-full">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                  testProgress.phase === 'ping' 
                    ? 'bg-blue-500 text-white' 
                    : testProgress.phase === 'idle' 
                      ? 'bg-gray-600 text-gray-300' 
                      : 'bg-green-500 text-white'
                }`}>
                  <span className="w-2 h-2 rounded-full bg-current"></span>
                  Ping
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                  testProgress.phase === 'download' 
                    ? 'bg-blue-500 text-white' 
                    : ['ping', 'idle'].includes(testProgress.phase)
                      ? 'bg-gray-600 text-gray-300' 
                      : 'bg-green-500 text-white'
                }`}>
                  <span className="w-2 h-2 rounded-full bg-current"></span>
                  Download
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                  testProgress.phase === 'upload' 
                    ? 'bg-blue-500 text-white' 
                    : testProgress.phase === 'complete'
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-600 text-gray-300'
                }`}>
                  <span className="w-2 h-2 rounded-full bg-current"></span>
                  Upload
                </div>
              </div>
              <div className="text-gray-300 text-sm capitalize">
                {testProgress.phase === 'ping' && 'Measuring network latency...'}
                {testProgress.phase === 'download' && 'Testing download speed...'}
                {testProgress.phase === 'upload' && 'Testing upload speed...'}
                {testProgress.phase === 'complete' && 'Speed test completed!'}
              </div>
            </div>
          )}

          {/* Speed Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 justify-items-center w-full max-w-3xl">            {/* Download Speed */}
            <div className="text-center w-full max-w-xs mx-auto">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-white text-lg">Download</span>
                <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">i</span>
                </div>
              </div>
              <div className="text-6xl font-light text-white mb-2">
                {currentResult ? formatSpeed(currentResult.download).split(' ')[0] : (isTestRunning && testProgress.phase === 'download' ? testProgress.speed.toFixed(1) : '—')}
              </div>
              <div className="text-gray-400 text-lg mb-4">
                {currentResult || (isTestRunning && testProgress.phase === 'download') ? 'Mbps' : ''}
              </div>
              {/* Download Chart Placeholder */}
              <div className="h-16 bg-gradient-to-r from-orange-300 to-orange-500 rounded opacity-70 mx-auto"></div>
              <div className="text-xs text-gray-500 mt-1">50th percentile</div>
            </div>            {/* Upload Speed */}
            <div className="text-center w-full max-w-xs mx-auto">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-white text-lg">Upload</span>
                <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">i</span>
                </div>
              </div>
              <div className="text-6xl font-light text-white mb-2">
                {currentResult ? Math.round(currentResult.upload) : (isTestRunning && testProgress.phase === 'upload' ? Math.round(testProgress.speed) : '—')}
              </div>
              <div className="text-gray-400 text-lg mb-4">
                {currentResult || (isTestRunning && testProgress.phase === 'upload') ? 'kbps' : ''}
              </div>
              {/* Upload Chart Placeholder */}
              <div className="h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded opacity-70 mx-auto"></div>
              <div className="text-xs text-gray-500 mt-1">5th percentile</div>
            </div>            {/* Latency & Jitter */}
            <div className="text-center w-full max-w-xs mx-auto">
              <div className="mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-white text-lg">Latency</span>
                  <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-gray-400 text-xs">i</span>
                  </div>
                </div>
                <div className="text-4xl font-light text-white">
                  {currentResult ? `${currentResult.ping.toFixed(1)}` : (isTestRunning && testProgress.phase === 'ping' ? testProgress.speed.toFixed(1) : '—')}
                </div>
                <div className="text-gray-400">ms</div>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <span className="text-orange-400 text-sm">▲ 80.5 ms</span>
                  <span className="text-purple-400 text-sm">▼ 507 ms</span>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-white text-lg">Jitter</span>
                  <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-gray-400 text-xs">i</span>
                  </div>
                </div>
                <div className="text-4xl font-light text-white">
                  {currentResult ? `${currentResult.jitter.toFixed(1)}` : '—'}
                </div>
                <div className="text-gray-400">ms</div>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <span className="text-orange-400 text-sm">▲ 40.9 ms</span>
                  <span className="text-purple-400 text-sm">▼ 383 ms</span>
                </div>
              </div>
              
              <div>
                <div className="text-white text-lg mb-2">Packet Loss</div>
                <div className="text-4xl font-light text-white">—</div>
              </div>
            </div>
          </div>          {/* Control Buttons - Only show after test completion */}
          {currentResult && !isTestRunning && (
            <div className="flex justify-center gap-4 mb-12 w-full">
              <button
                onClick={onTestStart}
                className="px-6 py-2 rounded border border-gray-400 hover:bg-gray-800 text-white transition-colors"
              >
                <FaRedo className="inline mr-2" />
                Test Again
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors">
                <span>🐦</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded transition-colors">
                <span>f</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition-colors">
                <span>⬇</span>
              </button>
            </div>
          )}

          {/* Measured At */}
          <div className="text-center mb-12">
            <span className="text-gray-400 text-sm">⏱ Measured at {new Date().toLocaleTimeString()}</span>
          </div>          {/* Network Quality Score */}
          <div className="border-t border-gray-800 pt-8 mb-12 w-full max-w-3xl">
            <div className="flex items-center justify-center gap-2 mb-6">
              <h2 className="text-2xl font-semibold text-white">Network Quality Score</h2>
              <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                <span className="text-gray-400 text-xs">i</span>
              </div>
              <span className="text-blue-400 text-sm hover:underline cursor-pointer">Learn more</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 border border-gray-700 rounded">
                <div className="text-sm text-gray-400 mb-1">Video Streaming: </div>
                <div className="text-red-400 font-semibold">Bad</div>
                <div className="text-2xl mt-2">●</div>
              </div>
              <div className="text-center p-4 border border-gray-700 rounded">
                <div className="text-sm text-gray-400 mb-1">Online Gaming: </div>
                <div className="text-red-400 font-semibold">Bad</div>
                <div className="text-2xl mt-2">●</div>
              </div>
              <div className="text-center p-4 border border-gray-700 rounded">
                <div className="text-sm text-gray-400 mb-1">Video Chatting: </div>
                <div className="text-red-400 font-semibold">Bad</div>
                <div className="text-2xl mt-2">●</div>
              </div>
            </div>
          </div>          {/* Server Location and Latency Measurements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-gray-800 pt-8 w-full max-w-4xl">
            {/* Server Location */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <h2 className="text-2xl font-semibold text-white">Server Location</h2>
                <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">i</span>
                </div>
              </div>
              
              {/* Map Placeholder */}
              <div className="bg-gray-800 rounded-lg h-64 flex items-center justify-center mb-4">
                <div className="text-center">
                  <FaMapMarkerAlt className="text-4xl text-orange-400 mx-auto mb-2" />
                  <div className="text-white">Server Location</div>
                  <div className="text-gray-400 text-sm">{userLocation}</div>
                </div>
              </div>
            </div>

            {/* Latency Measurements */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <h2 className="text-2xl font-semibold text-white">Latency Measurements</h2>
                <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">i</span>
                </div>
              </div>
              
              {/* Latency Chart Dropdowns */}
              <div className="space-y-4">
                <div>
                  <div className="bg-gray-800 border border-gray-600 rounded px-4 py-3 flex justify-between items-center cursor-pointer">
                    <span className="text-white">Unloaded latency (20/20)</span>
                    <span className="text-gray-400">▼</span>
                  </div>
                  
                  {/* Chart placeholder */}
                  <div className="mt-4 bg-gray-900 rounded p-4 h-32">
                    <div className="flex items-end justify-between h-full">
                      <div className="w-2 bg-blue-400 h-3/4"></div>
                      <div className="w-2 bg-blue-400 h-1/2"></div>
                      <div className="w-2 bg-blue-400 h-2/3"></div>
                      <div className="w-2 bg-blue-400 h-1/3"></div>
                      <div className="w-2 bg-blue-400 h-1/2"></div>
                      <div className="text-xs text-gray-400 self-end">ms</div>
                    </div>
                    <div className="text-xs text-gray-500 mt-2 flex justify-between">
                      <span>0</span>
                      <span>200</span>
                      <span>400</span>
                      <span>600</span>
                      <span>800</span>
                      <span>1000</span>
                      <span>1200</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="bg-gray-800 border border-gray-600 rounded px-4 py-3 flex justify-between items-center cursor-pointer">
                    <span className="text-white">Latency during download (17)</span>
                    <span className="text-gray-400">▼</span>
                  </div>
                </div>
              </div>
            </div>          </div>        </div>
      </div>
    </div>
  );
}
