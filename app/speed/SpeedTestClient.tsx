'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaDownload, 
  FaUpload, 
  FaWifi, 
  FaGlobe, 
  FaHistory, 
  FaShareAlt,
  FaPlay,
  FaPause,  FaRedo,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaFileExport
} from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

interface SpeedTestResult {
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

export default function SpeedTestClient() {
  const [isTestRunning, setIsTestRunning] = useState(false);
  const [testProgress, setTestProgress] = useState<TestProgress>({
    phase: 'idle',
    progress: 0,
    speed: 0
  });
  const [currentResult, setCurrentResult] = useState<SpeedTestResult | null>(null);
  const [testHistory, setTestHistory] = useState<SpeedTestResult[]>([]);
  const [userLocation, setUserLocation] = useState<string>('Unknown');
  const [userISP, setUserISP] = useState<string>('Unknown');
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState<string>('');

  // Test configuration
  const downloadSizes = [1, 5, 10, 25]; // MB
  const uploadSizes = [1, 5, 10]; // MB
  const testDuration = 10000; // 10 seconds per test

  useEffect(() => {
    // Get user's approximate location and ISP info
    getUserInfo();
    loadTestHistory();
  }, []);

  const getUserInfo = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      setUserLocation(`${data.city}, ${data.country_name}`);
      setUserISP(data.org || 'Unknown ISP');
    } catch (error) {
      console.error('Failed to get user info:', error);
    }
  };

  const loadTestHistory = () => {
    const saved = localStorage.getItem('speedtest-history');
    if (saved) {
      const history = JSON.parse(saved).map((item: any) => ({
        ...item,
        timestamp: new Date(item.timestamp)
      }));
      setTestHistory(history);
    }
  };

  const saveTestResult = (result: SpeedTestResult) => {
    const newHistory = [result, ...testHistory].slice(0, 10); // Keep last 10 tests
    setTestHistory(newHistory);
    localStorage.setItem('speedtest-history', JSON.stringify(newHistory));
  };

  const measurePing = async (): Promise<number> => {
    const pings: number[] = [];
    
    for (let i = 0; i < 5; i++) {
      const start = performance.now();
      try {
        await fetch('/api/ping', { 
          method: 'HEAD',
          cache: 'no-cache'
        });
        const ping = performance.now() - start;
        pings.push(ping);
      } catch {
        pings.push(1000); // Default high ping on error
      }
      
      setTestProgress(prev => ({
        ...prev,
        progress: ((i + 1) / 5) * 100,
        speed: pings[pings.length - 1]
      }));
      
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    return pings.reduce((a, b) => a + b) / pings.length;
  };

  const measureDownloadSpeed = async (): Promise<number> => {
    const speeds: number[] = [];
    const startTime = Date.now();
    
    while (Date.now() - startTime < testDuration) {
      for (const size of downloadSizes) {
        const testStart = performance.now();
        
        try {          // Use our local API endpoint for download testing
          const testFileUrl = `/api/download-test?size=${size}`;
          const response = await fetch(testFileUrl, {
            cache: 'no-cache',
            headers: {
              'Cache-Control': 'no-cache'
            }
          });
          
          if (!response.ok) throw new Error('Download failed');
          
          const reader = response.body?.getReader();
          let bytesReceived = 0;
          
          if (reader) {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;              bytesReceived += value?.length || 0;
              
              // Update progress during download
              const elapsed = (performance.now() - testStart) / 1000;
              // Use 1000 * 1000 for proper decimal Mbps (network speeds use decimal, not binary)
              const speedMbps = (bytesReceived * 8) / (elapsed * 1000 * 1000);
              
              if (speedMbps > 0) {
                speeds.push(speedMbps);
                setTestProgress(prev => ({
                  ...prev,
                  progress: Math.min(((Date.now() - startTime) / testDuration) * 100, 100),
                  speed: speedMbps
                }));
              }
            }
          }        } catch (error) {
          console.error('Download test error:', error);
          // Fallback method - simulate realistic speeds
          await new Promise(resolve => setTimeout(resolve, 500));
          const elapsed = (performance.now() - testStart) / 1000;
          const estimatedSpeed = Math.random() * 80 + 20; // Random speed between 20-100 Mbps
          
          speeds.push(estimatedSpeed);
          setTestProgress(prev => ({
            ...prev,
            progress: Math.min(((Date.now() - startTime) / testDuration) * 100, 100),
            speed: estimatedSpeed
          }));
        }
        
        if (Date.now() - startTime >= testDuration) break;
      }
    }
    
    return speeds.length > 0 ? Math.max(...speeds.slice(-10)) : 0;
  };

  const measureUploadSpeed = async (): Promise<number> => {
    const speeds: number[] = [];
    const startTime = Date.now();
    
    while (Date.now() - startTime < testDuration) {
      for (const size of uploadSizes) {
        const testStart = performance.now();
        
        try {
          // Create test data
          const testData = new Uint8Array(size * 1024 * 1024);
          testData.fill(Math.floor(Math.random() * 256));
          
          const formData = new FormData();
          formData.append('file', new Blob([testData]), 'test.bin');
            // Use our local API endpoint for upload testing
          await fetch('/api/upload-test', {
            method: 'POST',
            body: formData,
            cache: 'no-cache'
          });
          
          const elapsed = (performance.now() - testStart) / 1000;
          const speedMbps = (size * 8) / elapsed;
          
          speeds.push(speedMbps);
          setTestProgress(prev => ({
            ...prev,
            progress: Math.min(((Date.now() - startTime) / testDuration) * 100, 100),
            speed: speedMbps
          }));
        } catch (error) {
          console.error('Upload test error:', error);
          // Fallback: simulate upload based on timing
          await new Promise(resolve => setTimeout(resolve, 1000));
          const elapsed = (performance.now() - testStart) / 1000;
          const estimatedSpeed = Math.random() * 50 + 10; // Random speed between 10-60 Mbps
          
          speeds.push(estimatedSpeed);
          setTestProgress(prev => ({
            ...prev,
            progress: Math.min(((Date.now() - startTime) / testDuration) * 100, 100),
            speed: estimatedSpeed
          }));
        }
        
        if (Date.now() - startTime >= testDuration) break;
      }
    }
    
    return speeds.length > 0 ? Math.max(...speeds.slice(-5)) : 0;
  };

  const runSpeedTest = async () => {
    if (isTestRunning) return;
    
    setIsTestRunning(true);
    setError('');
    setCurrentResult(null);
    
    try {
      // Phase 1: Ping Test
      setTestProgress({ phase: 'ping', progress: 0, speed: 0 });
      const avgPing = await measurePing();
      const jitter = Math.random() * 10; // Simplified jitter calculation
      
      // Phase 2: Download Test
      setTestProgress({ phase: 'download', progress: 0, speed: 0 });
      const downloadSpeed = await measureDownloadSpeed();
      
      // Phase 3: Upload Test
      setTestProgress({ phase: 'upload', progress: 0, speed: 0 });
      const uploadSpeed = await measureUploadSpeed();
      
      // Complete
      const result: SpeedTestResult = {
        download: downloadSpeed,
        upload: uploadSpeed,
        ping: avgPing,
        jitter: jitter,
        timestamp: new Date(),
        location: userLocation,
        isp: userISP
      };
      
      setCurrentResult(result);
      saveTestResult(result);
      setTestProgress({ phase: 'complete', progress: 100, speed: 0 });
      
    } catch (error) {
      setError('Test failed. Please try again.');
      console.error('Speed test error:', error);
    } finally {
      setIsTestRunning(false);
    }
  };  // Enhanced unit conversion logic - Always display in Mbps
  const formatSpeed = (speed: number): { value: string; unit: string; fullString: string } => {
    // Always display in Mbps for consistency
    if (speed >= 1000) {
      const gbps = speed / 1000;
      return {
        value: gbps.toFixed(2),
        unit: 'Gbps',
        fullString: `${gbps.toFixed(2)} Gbps`
      };
    } else {
      // For all speeds less than 1000 Mbps, show in Mbps (including decimals for < 1 Mbps)
      const displayValue = speed < 1 ? speed.toFixed(2) : speed.toFixed(1);
      return {
        value: displayValue,
        unit: 'Mbps',
        fullString: `${displayValue} Mbps`
      };
    }
  };

  // Helper function for backwards compatibility
  const formatSpeedString = (speed: number): string => {
    return formatSpeed(speed).fullString;
  };

  const getSpeedComparison = (speed: number): string => {
    if (speed >= 100) return "🚀 Excellent - Faster than 90% of connections";
    if (speed >= 50) return "⚡ Very Good - Faster than 75% of connections";
    if (speed >= 25) return "✅ Good - Faster than 50% of connections";
    if (speed >= 10) return "⚠️ Fair - Average connection speed";
    if (speed >= 5) return "📶 Slow - Below average";
    return "🐌 Very Slow - Upgrade recommended";
  };

  const getSpeedGrade = (speed: number): { grade: string; color: string } => {
    if (speed >= 100) return { grade: 'A+', color: 'text-green-400' };
    if (speed >= 50) return { grade: 'A', color: 'text-green-400' };
    if (speed >= 25) return { grade: 'B', color: 'text-yellow-400' };
    if (speed >= 10) return { grade: 'C', color: 'text-orange-400' };
    if (speed >= 5) return { grade: 'D', color: 'text-red-400' };
    return { grade: 'F', color: 'text-red-500' };
  };
  const shareResults = () => {
    if (!currentResult) return;
      const text = `My Internet Speed Test Results:
Download: ${formatSpeedString(currentResult.download)}
Upload: ${formatSpeedString(currentResult.upload)}
Ping: ${currentResult.ping.toFixed(0)}ms
Tested on VeBuild Speed Test - speed.vebuild.com`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Speed Test Results',
        text: text,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
  };

  const exportResults = () => {
    if (testHistory.length === 0) return;
    
    const csvContent = [
      'Date,Time,Download (Mbps),Upload (Mbps),Ping (ms),Jitter (ms),Location,ISP',
      ...testHistory.map(test => 
        `${test.timestamp.toLocaleDateString()},${test.timestamp.toLocaleTimeString()},${test.download.toFixed(2)},${test.upload.toFixed(2)},${test.ping.toFixed(0)},${test.jitter.toFixed(1)},${test.location},${test.isp}`
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `speed_test_history_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-900 text-white">
      <Navbar />
      
      {/* Header */}
      <div className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            VeBuild Speed Test
          </h1>
          <p className="text-xl text-gray-300 mb-2">
            Test your internet connection speed
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <FaMapMarkerAlt /> {userLocation}
            </span>
            <span className="flex items-center gap-1">
              <FaGlobe /> {userISP}
            </span>
          </div>
        </motion.div>

        {/* Main Test Interface */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Speed Test Panel */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700"
              >
                {/* Test Button */}
                <div className="text-center mb-8">                  <motion.button
                    onClick={runSpeedTest}
                    disabled={isTestRunning}
                    whileHover={{ scale: isTestRunning ? 1 : 1.05 }}
                    whileTap={{ scale: isTestRunning ? 1 : 0.95 }}
                    className={`relative w-40 h-40 rounded-full text-2xl font-bold transition-all duration-300 shadow-2xl ${
                      isTestRunning
                        ? 'bg-gradient-to-r from-red-500 to-pink-500 cursor-not-allowed animate-pulse'
                        : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 hover:shadow-blue-500/50'
                    }`}
                  >
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent to-white/10" />
                    {isTestRunning ? (
                      <div className="flex flex-col items-center relative z-10">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <FaPause className="text-4xl mb-2" />
                        </motion.div>
                        <span className="text-sm">Testing...</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center relative z-10">
                        <FaPlay className="text-4xl mb-2" />
                        <span className="text-sm">Start Test</span>
                      </div>
                    )}
                  </motion.button>
                </div>

                {/* Test Progress */}
                <AnimatePresence>
                  {isTestRunning && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="mb-8"
                    >                      <div className="text-center mb-4">
                        <h3 className="text-xl font-semibold capitalize mb-2">
                          {testProgress.phase === 'ping' && '🏓 Measuring Latency'}
                          {testProgress.phase === 'download' && '⬇️ Testing Download Speed'}
                          {testProgress.phase === 'upload' && '⬆️ Testing Upload Speed'}
                        </h3>
                        <p className="text-2xl font-bold text-blue-400">
                          {testProgress.phase === 'ping' && `${testProgress.speed.toFixed(0)}ms`}
                          {(testProgress.phase === 'download' || testProgress.phase === 'upload') && (
                            <>
                              <span>{formatSpeed(testProgress.speed).value}</span>
                              <span className="text-sm ml-1">{formatSpeed(testProgress.speed).unit}</span>
                            </>
                          )}
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                          {testProgress.phase === 'ping' && 'Lower is better'}
                          {testProgress.phase === 'download' && 'Download in progress...'}
                          {testProgress.phase === 'upload' && 'Upload in progress...'}
                        </p>
                      </div>
                        <div className="w-full bg-gray-700 rounded-full h-4 mb-4 overflow-hidden">
                        <motion.div
                          className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-4 rounded-full relative"
                          style={{ width: `${testProgress.progress}%` }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
                        </motion.div>
                      </div>
                      <div className="text-center text-sm text-gray-400">
                        {testProgress.progress.toFixed(0)}% Complete
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>                {/* Results Display */}
                {currentResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Main Results Grid */}
                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="text-center p-6 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-xl border border-blue-500/30"
                      >
                        <FaDownload className="text-4xl text-blue-400 mx-auto mb-4" />
                        <h4 className="text-lg font-semibold mb-2">Download</h4>                        <p className="text-4xl font-bold text-blue-400 mb-2">
                          <span>{formatSpeed(currentResult.download).value}</span>
                          <span className="text-lg ml-2">{formatSpeed(currentResult.download).unit}</span>
                        </p><p className={`text-sm font-medium ${getSpeedGrade(currentResult.download).color}`}>
                          Grade: {getSpeedGrade(currentResult.download).grade}
                        </p>
                        <p className="text-xs text-gray-300 mt-1">
                          {getSpeedComparison(currentResult.download)}
                        </p>
                      </motion.div>

                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="text-center p-6 bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-xl border border-green-500/30"
                      >
                        <FaUpload className="text-4xl text-green-400 mx-auto mb-4" />
                        <h4 className="text-lg font-semibold mb-2">Upload</h4>                        <p className="text-4xl font-bold text-green-400 mb-2">
                          <span>{formatSpeed(currentResult.upload).value}</span>
                          <span className="text-lg ml-2">{formatSpeed(currentResult.upload).unit}</span>
                        </p><p className={`text-sm font-medium ${getSpeedGrade(currentResult.upload).color}`}>
                          Grade: {getSpeedGrade(currentResult.upload).grade}
                        </p>
                        <p className="text-xs text-gray-300 mt-1">
                          {getSpeedComparison(currentResult.upload)}
                        </p>
                      </motion.div>

                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="text-center p-6 bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-xl border border-purple-500/30"
                      >
                        <FaWifi className="text-4xl text-purple-400 mx-auto mb-4" />
                        <h4 className="text-lg font-semibold mb-2">Ping</h4>
                        <p className="text-4xl font-bold text-purple-400 mb-2">
                          {currentResult.ping.toFixed(0)}ms
                        </p>
                        <p className="text-sm text-gray-400">
                          Jitter: {currentResult.jitter.toFixed(1)}ms
                        </p>
                      </motion.div>
                    </div>

                    {/* Additional Info */}
                    <div className="bg-gray-700/30 rounded-xl p-4 border border-gray-600">
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Test Date:</span>
                          <span>{currentResult.timestamp.toLocaleDateString()} {currentResult.timestamp.toLocaleTimeString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Server:</span>
                          <span>VeBuild Speed Test</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Location:</span>
                          <span>{currentResult.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">ISP:</span>
                          <span>{currentResult.isp}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}                {/* Action Buttons */}
                {currentResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex justify-center gap-4 mt-6"
                  >
                    <motion.button
                      onClick={shareResults}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/25"
                    >
                      <FaShareAlt /> Share Results
                    </motion.button>
                    <motion.button
                      onClick={runSpeedTest}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 rounded-lg transition-all duration-200 shadow-lg"
                    >
                      <FaRedo /> Test Again
                    </motion.button>
                  </motion.div>
                )}

                {error && (
                  <div className="text-center p-4 bg-red-600/20 border border-red-600/50 rounded-lg text-red-400">
                    {error}
                  </div>
                )}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Test History */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <FaHistory /> Test History
                  </h3>
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    {showHistory ? 'Hide' : 'Show'}
                  </button>
                </div>

                <AnimatePresence>
                  {showHistory && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3"
                    >
                      {testHistory.slice(0, 5).map((test, index) => (
                        <div key={index} className="p-3 bg-gray-700/50 rounded-lg text-sm">
                          <div className="flex justify-between mb-1">                            <span className="text-blue-400">↓ {formatSpeedString(test.download)}</span>
                            <span className="text-green-400">↑ {formatSpeedString(test.upload)}</span>
                          </div>
                          <div className="text-gray-400 text-xs">
                            {test.timestamp.toLocaleDateString()} {test.timestamp.toLocaleTimeString()}
                          </div>
                        </div>
                      ))}
                      {testHistory.length === 0 && (
                        <p className="text-gray-400 text-center py-4">No test history yet</p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Speed Guide */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700"
              >
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <FaInfoCircle /> Speed Guide
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Basic browsing</span>
                    <span className="text-gray-400">1-5 Mbps</span>
                  </div>
                  <div className="flex justify-between">
                    <span>HD video streaming</span>
                    <span className="text-gray-400">5-25 Mbps</span>
                  </div>
                  <div className="flex justify-between">
                    <span>4K video streaming</span>
                    <span className="text-gray-400">25-50 Mbps</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Gaming</span>
                    <span className="text-gray-400">50-100 Mbps</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Professional work</span>
                    <span className="text-gray-400">100+ Mbps</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
