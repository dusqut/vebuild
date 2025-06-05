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
import InteractiveMap from './InteractiveMap';

interface SpeedResult {
  download: number;
  upload: number;
  ping: number;
  jitter: number;
  timestamp: Date;
  location: string;
  isp: string;
  packetLoss?: number;
  grade?: string;
  downloadData?: {
    bytes: number;
    duration: number;
    chunks: number;
    avgChunkSize: number;
  };
  uploadData?: {
    bytes: number;
    duration: number;
    chunks: number;
    avgChunkSize: number;
  };
}

interface TestProgress {
  phase: 'idle' | 'server-selection' | 'ping' | 'download' | 'upload' | 'complete';
  progress: number;
  speed: number;
}

interface ProgressHistory {
  download: number[];
  upload: number[];
  ping: number[];
}

interface Props {
  onTestStart: () => void;
  onTestComplete: (result: SpeedResult) => void;
  isTestRunning: boolean;
  testProgress: TestProgress;
  currentResult: SpeedResult | null;
  userLocation: {
    display: string;
    latitude: number;
    longitude: number;
    city: string;
    country: string;
  } | null;
  userISP: string;
  progressHistory?: ProgressHistory;
  connectionQuality?: Array<{ type: string; quality: string; color: string }>;
  serverInfo?: {
    id: string;
    name: string;
    location: string;
    city?: string;
    country?: string;
    region?: string;
    latitude?: number;
    longitude?: number;
    provider?: string;
    datacenter?: string;
    asn?: string;
    colo?: string;
    clientIP?: string;
  } | null;
}

export default function InternetSpeedSection({
  onTestStart,
  onTestComplete,
  isTestRunning,
  testProgress,
  currentResult,
  userLocation,
  userISP,
  progressHistory,
  connectionQuality,
  serverInfo
}: Props) {
    const [persistentDownload, setPersistentDownload] = useState<number | null>(null);
  const [persistentUpload, setPersistentUpload] = useState<number | null>(null);
  const [persistentPing, setPersistentPing] = useState<number | null>(null);
  const [maxDownloadSpeed, setMaxDownloadSpeed] = useState<number>(0);
  const [maxUploadSpeed, setMaxUploadSpeed] = useState<number>(0);
  const [showDetailedMetrics, setShowDetailedMetrics] = useState<boolean>(false);
  // Update persistent values when results come in
  useEffect(() => {
    // Reset values when test starts
    if (testProgress.phase === 'ping' && testProgress.progress === 0) {
      setPersistentDownload(null);
      setPersistentUpload(null);
      setPersistentPing(null);
      setMaxDownloadSpeed(0);
      setMaxUploadSpeed(0);
    }
    
    if (testProgress.phase === 'download' && testProgress.speed > 0) {
      setPersistentDownload(testProgress.speed);
      setMaxDownloadSpeed(prev => Math.max(prev, testProgress.speed));
    }
    if (testProgress.phase === 'upload' && testProgress.speed > 0) {
      setPersistentUpload(testProgress.speed);
      setMaxUploadSpeed(prev => Math.max(prev, testProgress.speed));
    }
    if (testProgress.phase === 'ping' && testProgress.speed > 0) {
      setPersistentPing(testProgress.speed);
    }
    
    // Final results
    if (currentResult) {
      setPersistentDownload(currentResult.download);
      setPersistentUpload(currentResult.upload);
      setPersistentPing(currentResult.ping);
      setMaxDownloadSpeed(currentResult.download);
      setMaxUploadSpeed(currentResult.upload);
    }
  }, [testProgress, currentResult]);
    // Real-time progress chart component
  const ProgressChart = ({ data, color, height = 64, isActive = false }: { 
    data: number[], 
    color: string, 
    height?: number,
    isActive?: boolean 
  }) => {
    if (!data || data.length === 0) {
      return (
        <div className={`h-16 bg-gradient-to-r ${color} rounded opacity-70 mx-auto`}></div>
      );
    }
    
    const maxValue = Math.max(...data, 1);
    const minValue = Math.min(...data, 0);
    const range = maxValue - minValue || 1;
    
    return (
      <div className={`relative overflow-hidden rounded ${isActive ? 'animate-pulse' : ''}`} style={{ height: `${height}px` }}>
        <div className={`absolute inset-0 bg-gradient-to-r ${color} opacity-30`}></div>
        <svg width="100%" height="100%" className="absolute inset-0">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="20" height="16" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 16" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Speed line */}
          <polyline
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={data.map((value, index) => {
              const x = (index / Math.max(data.length - 1, 1)) * 100;
              const y = height - ((value - minValue) / range) * (height - 8) - 4;
              return `${x}%,${y}px`;
            }).join(' ')}
          />
          
          {/* Data points */}
          {data.map((value, index) => {
            const x = (index / Math.max(data.length - 1, 1)) * 100;
            const y = height - ((value - minValue) / range) * (height - 8) - 4;
            return (
              <circle
                key={index}
                cx={`${x}%`}
                cy={`${y}px`}
                r="2"
                fill="rgba(255,255,255,0.9)"
                className={isActive && index === data.length - 1 ? 'animate-ping' : ''}
              />
            );
          })}
          
          {/* Current value indicator */}
          {isActive && data.length > 0 && (
            <text 
              x="50%" 
              y="50%" 
              textAnchor="middle" 
              fill="white" 
              fontSize="12" 
              fontWeight="bold"
              className="drop-shadow-lg"
            >
              {data[data.length - 1].toFixed(1)}
            </text>
          )}
        </svg>
      </div>
    );
  };  // Enhanced unit conversion logic - Always display in Mbps
  const formatSpeed = (speed: number): { value: string; unit: string; fullString: string } => {
    // Debug logging to track speed values
    console.log(`formatSpeed called with: ${speed} Mbps`);
    
    // Always display in Mbps for consistency
    if (speed >= 1000) {
      const gbps = speed / 1000;
      console.log(`Converting to Gbps: ${speed} / 1000 = ${gbps}`);
      return {
        value: gbps.toFixed(2),
        unit: 'Gbps',
        fullString: `${gbps.toFixed(2)} Gbps`
      };
    } else {
      // For all speeds less than 1000 Mbps, show in Mbps (including decimals for < 1 Mbps)
      console.log(`Showing as Mbps: ${speed}`);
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

  const getSpeedGrade = (speed: number): { grade: string; color: string } => {
    if (speed >= 100) return { grade: 'A+', color: 'text-green-400' };
    if (speed >= 50) return { grade: 'A', color: 'text-green-400' };
    if (speed >= 25) return { grade: 'B', color: 'text-yellow-400' };
    if (speed >= 10) return { grade: 'C', color: 'text-orange-400' };
    if (speed >= 5) return { grade: 'D', color: 'text-red-400' };
    return { grade: 'F', color: 'text-red-500' };  };  return (
    <div className="bg-black min-h-screen flex flex-col">
      {/* Navbar Spacer */}
      <div className="h-20 sm:h-24 md:h-28"></div>
      
      {/* Main Content Container with More Generous Spacing */}
      <div className="pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-16 sm:pb-20 md:pb-24 lg:pb-28 flex-1 flex justify-center">
        <div className="w-full max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16 flex flex-col items-center">
            {/* Header Section */}
          <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24 w-full">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-4 sm:mb-6">
              Your Internet Speed
            </h1>
            {!currentResult && !isTestRunning && (
              <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-blue-900/50 border border-blue-500/50 rounded-lg text-blue-300 text-base sm:text-lg max-w-2xl sm:max-w-3xl mx-auto">
                Speed test will start automatically...
              </div>
            )}
          </div>          {/* Progress Indicator */}
          {isTestRunning && (
            <div className="text-center mb-12 sm:mb-16 md:mb-20 w-full">
              {/* Overall Progress Bar */}
              <div className="mb-6 sm:mb-8">
                <div className="flex justify-between text-sm sm:text-base text-gray-400 mb-3 sm:mb-4">
                  <span>Test Progress</span>
                  <span>{Math.round(
                    testProgress.phase === 'ping' ? testProgress.progress * 0.2 :
                    testProgress.phase === 'download' ? 20 + (testProgress.progress * 0.4) :
                    testProgress.phase === 'upload' ? 60 + (testProgress.progress * 0.4) :
                    100
                  )}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3 sm:h-4">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 sm:h-4 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${Math.round(
                        testProgress.phase === 'ping' ? testProgress.progress * 0.2 :
                        testProgress.phase === 'download' ? 20 + (testProgress.progress * 0.4) :
                        testProgress.phase === 'upload' ? 60 + (testProgress.progress * 0.4) :
                        100
                      )}%`
                    }}
                  ></div>
                </div>
              </div>                {/* Phase Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
                <div className={`flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-sm sm:text-base transition-all ${
                  testProgress.phase === 'server-selection' 
                    ? 'bg-teal-500 text-white shadow-lg' 
                    : testProgress.phase === 'idle' 
                      ? 'bg-gray-600 text-gray-300' 
                      : testProgress.phase === 'ping' || testProgress.phase === 'download' || testProgress.phase === 'upload' || testProgress.phase === 'complete'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-600 text-gray-300'
                }`}>
                  <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-current ${testProgress.phase === 'server-selection' ? 'animate-pulse' : ''}`}></span>
                  <span className="hidden sm:inline">Server</span>
                  <span className="sm:hidden">S</span>
                  {testProgress.phase === 'server-selection' && (
                    <span className="text-xs opacity-75">({testProgress.progress.toFixed(0)}%)</span>
                  )}
                </div>
                <div className={`flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-sm sm:text-base transition-all ${
                  testProgress.phase === 'ping' 
                    ? 'bg-blue-500 text-white shadow-lg' 
                    : testProgress.phase === 'idle' || testProgress.phase === 'server-selection'
                      ? 'bg-gray-600 text-gray-300' 
                      : 'bg-green-500 text-white'
                }`}>
                  <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-current ${testProgress.phase === 'ping' ? 'animate-pulse' : ''}`}></span>
                  Ping
                  {testProgress.phase === 'ping' && (
                    <span className="text-xs opacity-75">({testProgress.progress.toFixed(0)}%)</span>
                  )}
                </div>
                <div className={`flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-sm sm:text-base transition-all ${
                  testProgress.phase === 'download' 
                    ? 'bg-orange-500 text-white shadow-lg' 
                    : ['ping', 'idle'].includes(testProgress.phase)
                      ? 'bg-gray-600 text-gray-300' 
                      : 'bg-green-500 text-white'
                }`}>
                  <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-current ${testProgress.phase === 'download' ? 'animate-pulse' : ''}`}></span>
                  Download
                  {testProgress.phase === 'download' && (
                    <span className="text-xs opacity-75">({testProgress.progress.toFixed(0)}%)</span>
                  )}
                </div>
                <div className={`flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-sm sm:text-base transition-all ${
                  testProgress.phase === 'upload' 
                    ? 'bg-purple-500 text-white shadow-lg' 
                    : testProgress.phase === 'complete'
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-600 text-gray-300'
                }`}>
                  <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-current ${testProgress.phase === 'upload' ? 'animate-pulse' : ''}`}></span>
                  Upload
                  {testProgress.phase === 'upload' && (
                    <span className="text-xs opacity-75">({testProgress.progress.toFixed(0)}%)</span>
                  )}
                </div>
              </div>
                {/* Status Text */}
              <div className="text-gray-300 text-sm sm:text-base">
                {testProgress.phase === 'server-selection' && (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"></div>
                    Selecting optimal test server...
                  </div>
                )}
                {testProgress.phase === 'ping' && (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    Measuring network latency and packet loss...
                  </div>
                )}
                {testProgress.phase === 'download' && (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
                    Testing download speed... {testProgress.speed.toFixed(1)} Mbps
                  </div>
                )}
                {testProgress.phase === 'upload' && (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                    Testing upload speed... {testProgress.speed.toFixed(1)} Mbps
                  </div>
                )}
                {testProgress.phase === 'complete' && (
                  <div className="flex items-center justify-center gap-2 text-green-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    Speed test completed successfully!
                  </div>
                )}
              </div>
            </div>
          )}          {/* Main Speed Results Grid - Cloudflare Style with Enhanced Mobile Spacing */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 sm:gap-16 md:gap-20 mb-12 sm:mb-16 md:mb-20 justify-items-center w-full max-w-5xl">            {/* Download Speed */}
            <div className="text-center w-full max-w-xs mx-auto py-6 sm:py-8">
              <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
                <FaDownload className="text-orange-400 text-xl sm:text-2xl" />
                <span className="text-white text-xl sm:text-2xl font-medium">Download</span>
              </div>              
              <div className="text-6xl sm:text-7xl md:text-8xl font-light text-white mb-4 sm:mb-6">
                {persistentDownload !== null 
                  ? formatSpeed(persistentDownload).value 
                  : '—'
                }
              </div>
              <div className="text-gray-300 text-xl sm:text-2xl mb-6 sm:mb-8">
                {persistentDownload !== null ? formatSpeed(persistentDownload).unit : ''}
              </div>              {/* Max speed indicator */}
              {isTestRunning && testProgress.phase === 'download' && maxDownloadSpeed > 0 && (
                <div className="text-sm sm:text-base text-orange-400 mb-4 sm:mb-6">
                  Peak: {formatSpeedString(maxDownloadSpeed)}
                </div>
              )}

              {/* Real-time Download Chart */}
              {progressHistory?.download && progressHistory.download.length > 0 ? (
                <ProgressChart 
                  data={progressHistory.download} 
                  color="from-orange-400 to-orange-600" 
                  isActive={isTestRunning && testProgress.phase === 'download'}
                />
              ) : (
                <div className="h-20 sm:h-24 bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg opacity-30 mx-auto"></div>
              )}
              
              <div className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
                {isTestRunning && testProgress.phase === 'download' 
                  ? `${testProgress.progress.toFixed(0)}% complete` 
                  : 'Download speed measurement'
                }
              </div>
            </div>

            {/* Upload Speed */}
            <div className="text-center w-full max-w-xs mx-auto py-6 sm:py-8">
              <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
                <FaUpload className="text-purple-400 text-xl sm:text-2xl" />
                <span className="text-white text-xl sm:text-2xl font-medium">Upload</span>
              </div>              
              <div className="text-6xl sm:text-7xl md:text-8xl font-light text-white mb-4 sm:mb-6">
                {persistentUpload !== null 
                  ? formatSpeed(persistentUpload).value 
                  : '—'
                }
              </div>
              <div className="text-gray-300 text-xl sm:text-2xl mb-6 sm:mb-8">
                {persistentUpload !== null ? formatSpeed(persistentUpload).unit : ''}
              </div>              {/* Max speed indicator */}
              {isTestRunning && testProgress.phase === 'upload' && maxUploadSpeed > 0 && (
                <div className="text-sm sm:text-base text-purple-400 mb-4 sm:mb-6">
                  Peak: {formatSpeedString(maxUploadSpeed)}
                </div>
              )}

              {/* Real-time Upload Chart */}
              {progressHistory?.upload && progressHistory.upload.length > 0 ? (
                <ProgressChart 
                  data={progressHistory.upload} 
                  color="from-purple-400 to-purple-600" 
                  isActive={isTestRunning && testProgress.phase === 'upload'}
                />
              ) : (
                <div className="h-20 sm:h-24 bg-gradient-to-r from-purple-400 to-purple-600 rounded-lg opacity-30 mx-auto"></div>
              )}
              
              <div className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
                {isTestRunning && testProgress.phase === 'upload' 
                  ? `${testProgress.progress.toFixed(0)}% complete` 
                  : 'Upload speed measurement'
                }
              </div>
            </div>

            {/* Latency (Ping) */}
            <div className="text-center w-full max-w-xs mx-auto py-6 sm:py-8">
              <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
                <FaWifi className="text-blue-400 text-xl sm:text-2xl" />
                <span className="text-white text-xl sm:text-2xl font-medium">Latency</span>
              </div>
              
              <div className="text-6xl sm:text-7xl md:text-8xl font-light text-white mb-4 sm:mb-6">
                {persistentPing !== null 
                  ? `${persistentPing.toFixed(0)}` 
                  : '—'
                }
              </div>
              <div className="text-gray-300 text-xl sm:text-2xl mb-6 sm:mb-8">ms</div>
              
              <div className="h-20 sm:h-24 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg opacity-30 mx-auto mb-3 sm:mb-4"></div>
              
              <div className="text-xs sm:text-sm text-gray-500">
                {isTestRunning && testProgress.phase === 'ping' 
                  ? 'Measuring latency...' 
                  : 'Round-trip time'
                }
              </div>
            </div>
          </div>          {/* Secondary Metrics - Cloudflare Style with Enhanced Mobile Spacing */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-16 sm:mb-20 md:mb-24 w-full max-w-5xl">
            {/* Jitter */}
            <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-gray-700/50 text-center">
              <div className="text-gray-400 text-sm sm:text-base mb-3 sm:mb-4">Jitter</div>
              <div className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">                {currentResult?.jitter !== undefined 
                  ? `${currentResult.jitter.toFixed(1)} ms` 
                  : isTestRunning && testProgress.phase === 'ping' 
                    ? 'Testing...' 
                    : '—'
                }
              </div>
              <div className={`text-xs sm:text-sm px-4 py-2 rounded-full ${
                currentResult?.jitter !== undefined 
                  ? currentResult.jitter <= 5 
                    ? 'bg-green-500/20 text-green-400' 
                    : currentResult.jitter <= 15 
                      ? 'bg-yellow-500/20 text-yellow-400' 
                      : 'bg-red-500/20 text-red-400'
                  : 'bg-gray-500/20 text-gray-400'
              }`}>
                {currentResult?.jitter !== undefined 
                  ? currentResult.jitter <= 5 
                    ? 'Stable' 
                    : currentResult.jitter <= 15 
                      ? 'Moderate' 
                      : 'High Variance'
                  : 'Measuring'
                }
              </div>
            </div>

            {/* Packet Loss */}
            <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-gray-700/50 text-center">
              <div className="text-gray-400 text-sm sm:text-base mb-3 sm:mb-4">Packet Loss</div>
              <div className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
                {currentResult?.packetLoss !== undefined 
                  ? `${currentResult.packetLoss.toFixed(1)}%` 
                  : isTestRunning && testProgress.phase === 'ping' 
                    ? 'Testing...' 
                    : '—'
                }
              </div>
              <div className={`text-xs sm:text-sm px-4 py-2 rounded-full ${
                currentResult?.packetLoss !== undefined 
                  ? currentResult.packetLoss === 0 
                    ? 'bg-green-500/20 text-green-400' 
                    : currentResult.packetLoss < 1 
                      ? 'bg-yellow-500/20 text-yellow-400' 
                      : 'bg-red-500/20 text-red-400'
                  : 'bg-gray-500/20 text-gray-400'
              }`}>
                {currentResult?.packetLoss !== undefined 
                  ? currentResult.packetLoss === 0 
                    ? 'Perfect' 
                    : currentResult.packetLoss < 1 
                      ? 'Excellent' 
                      : currentResult.packetLoss < 2 
                        ? 'Good' 
                        : currentResult.packetLoss < 5 
                          ? 'Fair' 
                          : 'Poor'
                  : 'Measuring'
                }
              </div>
            </div>

            {/* Connection Grade */}
            <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-gray-700/50 text-center">
              <div className="text-gray-400 text-sm sm:text-base mb-3 sm:mb-4">Connection Grade</div>
              <div className={`text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 ${
                currentResult?.grade 
                  ? currentResult.grade === 'A+' || currentResult.grade === 'A' 
                    ? 'text-green-400' 
                    : currentResult.grade === 'B' 
                      ? 'text-yellow-400' 
                      : currentResult.grade === 'C' 
                        ? 'text-orange-400' 
                        : 'text-red-400'
                  : 'text-gray-400'
              }`}>
                {currentResult?.grade || (isTestRunning ? 'Testing...' : '—')}
              </div>
              <div className="text-xs sm:text-sm text-gray-400">
                Overall Performance
              </div>
            </div>
          </div>          {/* Control Buttons - Only show after test completion */}
          {currentResult && !isTestRunning && (
            <div className="flex justify-center gap-6 mb-16 sm:mb-20 w-full">
              <button
                onClick={onTestStart}
                className="px-8 py-3 sm:px-10 sm:py-4 rounded-lg border border-gray-400 hover:bg-gray-800 text-white transition-colors text-base sm:text-lg"
              >
                <FaRedo className="inline mr-2 sm:mr-3" />
                Test Again
              </button>
            </div>
          )}          {/* Measured At & Results Summary - Enhanced Mobile Spacing */}
          <div className="text-center mb-12 sm:mb-16 md:mb-20 w-full max-w-4xl py-6 sm:py-8 md:py-10">
            <span className="text-gray-400 text-sm sm:text-base">⏱ Measured at {new Date().toLocaleTimeString()}</span>
            
            {/* Clean Results Summary - Cloudflare Style with Enhanced Mobile Spacing */}            {currentResult && (
              <div className="mt-8 sm:mt-10 md:mt-12 bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-10 border border-gray-700/50">
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-6 sm:mb-8 flex items-center justify-center gap-2">
                  <span className="text-green-400">✓</span>
                  Test Results Summary
                </h3>                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 mb-6 sm:mb-8">
                  <div className="text-center py-2 sm:py-3">
                    <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-2 sm:mb-3">
                      {formatSpeedString(currentResult.download)}
                    </div>
                    <div className="text-sm sm:text-base text-gray-300">Download</div>
                  </div>
                  <div className="text-center py-2 sm:py-3">
                    <div className="text-2xl sm:text-3xl font-bold text-purple-400 mb-2 sm:mb-3">
                      {formatSpeedString(currentResult.upload)}
                    </div>
                    <div className="text-sm sm:text-base text-gray-300">Upload</div>
                  </div>
                  <div className="text-center py-2 sm:py-3">
                    <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-2 sm:mb-3">
                      {currentResult.ping.toFixed(0)} ms
                    </div>
                    <div className="text-sm sm:text-base text-gray-300">Latency</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-gray-600/50">
                  <div className="text-center py-2 sm:py-3">
                    <div className="text-base sm:text-lg font-semibold text-cyan-400 mb-1 sm:mb-2">
                      {currentResult.jitter.toFixed(1)} ms
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400">Jitter</div>
                  </div>                  
                  {currentResult.packetLoss !== undefined && (
                    <div className="text-center py-2 sm:py-3">
                      <div className="text-base sm:text-lg font-semibold text-green-400 mb-1 sm:mb-2">
                        {currentResult.packetLoss.toFixed(1)}%
                      </div>
                      <div className="text-xs sm:text-sm text-gray-400">Packet Loss</div>
                    </div>
                  )}
                  
                  {currentResult.grade && (
                    <div className="text-center py-2 sm:py-3">
                      <div className={`text-base sm:text-lg font-semibold mb-1 sm:mb-2 ${
                        currentResult.grade === 'A+' || currentResult.grade === 'A' 
                          ? 'text-green-400' 
                          : currentResult.grade === 'B' 
                            ? 'text-yellow-400' 
                            : 'text-orange-400'
                      }`}>
                        {currentResult.grade}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-400">Grade</div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>          {/* Network Quality Score - Enhanced Mobile Spacing */}
          <div className="border-t border-gray-800 pt-8 sm:pt-12 md:pt-16 mb-12 sm:mb-16 md:mb-20 w-full max-w-3xl py-6 sm:py-8 md:py-10">
            <div className="flex items-center justify-center gap-2 mb-6 sm:mb-8 md:mb-10">
              <h2 className="text-xl sm:text-2xl font-semibold text-white">Network Quality Score</h2>
              <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                <span className="text-gray-400 text-xs">i</span>
              </div>
              <span className="text-blue-400 text-sm hover:underline cursor-pointer">Learn more</span>
            </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">              {connectionQuality && connectionQuality.length > 0 ? (
                connectionQuality.map((quality, index) => (
                  <div key={index} className="text-center p-4 sm:p-6 border border-gray-700 rounded">
                    <div className="text-sm sm:text-base text-gray-400 mb-1 sm:mb-2">{quality.type}: </div>
                    <div className={`font-semibold text-base sm:text-lg ${quality.color}`}>{quality.quality}</div>
                    <div className="text-2xl mt-2 sm:mt-3">
                      {quality.quality === 'Excellent' ? '🟢' : 
                       quality.quality === 'Good' ? '🟡' : '🔴'}
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <div className="text-center p-4 sm:p-6 border border-gray-700 rounded">
                    <div className="text-sm sm:text-base text-gray-400 mb-1 sm:mb-2">Video Streaming: </div>
                    <div className="text-gray-400 font-semibold text-base sm:text-lg">Measuring...</div>
                    <div className="text-2xl mt-2 sm:mt-3">⏳</div>
                  </div>
                  <div className="text-center p-4 sm:p-6 border border-gray-700 rounded">
                    <div className="text-sm sm:text-base text-gray-400 mb-1 sm:mb-2">Online Gaming: </div>
                    <div className="text-gray-400 font-semibold text-base sm:text-lg">Measuring...</div>
                    <div className="text-2xl mt-2 sm:mt-3">⏳</div>
                  </div>
                  <div className="text-center p-4 sm:p-6 border border-gray-700 rounded">
                    <div className="text-sm sm:text-base text-gray-400 mb-1 sm:mb-2">Video Chatting: </div>
                    <div className="text-gray-400 font-semibold text-base sm:text-lg">Measuring...</div>
                    <div className="text-2xl mt-2 sm:mt-3">⏳</div>
                  </div>
                </>
              )}
            </div>
          </div>          {/* Server Location and Latency Measurements - Enhanced Mobile Container Spacing */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 border-t border-gray-800 pt-8 sm:pt-12 md:pt-16 w-full max-w-4xl py-6 sm:py-8 md:py-10">{/* Server Location - Enhanced Mobile Spacing */}
            <div className="py-6 sm:py-8 md:py-10">
              <div className="flex items-center gap-2 mb-6 sm:mb-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-white">Server Location</h2>
                <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">i</span>
                </div>
              </div>
                  {/* Server Info Display - Cloudflare Style with Enhanced Mobile Spacing */}
              {serverInfo && (
                <div className="bg-gray-800/30 border border-gray-600/50 rounded-lg p-4 sm:p-6 mb-4 sm:mb-6">
                  <div className="space-y-3 sm:space-y-4 text-sm sm:text-base">
                    <div className="flex justify-between items-center py-1 sm:py-2">
                      <span className="text-gray-400">Test Server:</span>
                      <span className="text-white font-medium">{serverInfo.city}, {serverInfo.country}</span>
                    </div>
                    <div className="flex justify-between items-center py-1 sm:py-2">
                      <span className="text-gray-400">Provider:</span>
                      <span className="text-white">{serverInfo.provider || 'VeBuild CDN'}</span>
                    </div>
                    <div className="flex justify-between items-center py-1 sm:py-2">
                      <span className="text-gray-400">Data Center:</span>
                      <span className="text-white">{serverInfo.datacenter || serverInfo.colo || 'Edge Location'}</span>
                    </div>
                    {serverInfo.region && (
                      <div className="flex justify-between items-center py-1 sm:py-2">
                        <span className="text-gray-400">Region:</span>
                        <span className="text-white">{serverInfo.region}</span>
                      </div>
                    )}
                    {serverInfo.clientIP && (
                      <div className="flex justify-between items-center py-1 sm:py-2">
                        <span className="text-gray-400">Your IP:</span>
                        <span className="text-white font-mono text-sm">{serverInfo.clientIP}</span>
                      </div>
                    )}
                    {serverInfo.asn && (
                      <div className="flex justify-between items-center py-1 sm:py-2">
                        <span className="text-gray-400">ASN:</span>
                        <span className="text-white font-mono text-sm">{serverInfo.asn}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Interactive Map with Enhanced Mobile Spacing */}
              <div className="bg-gray-800 rounded-lg h-64 sm:h-72 md:h-80 overflow-hidden mb-6 sm:mb-8">
                <InteractiveMap
                  userLocation={userLocation ? {
                    lat: userLocation.latitude || 40.7128,
                    lng: userLocation.longitude || -74.0060,
                    city: userLocation.city || 'Unknown',
                    country: userLocation.country || 'Unknown'
                  } : undefined}
                  serverLocation={serverInfo ? {
                    lat: serverInfo.latitude || 37.7749,
                    lng: serverInfo.longitude || -122.4194,
                    city: serverInfo.city || 'San Francisco',
                    country: serverInfo.country || 'USA'
                  } : {
                    lat: 37.7749,
                    lng: -122.4194,
                    city: 'San Francisco',
                    country: 'USA'
                  }}
                />
              </div>
            </div>            {/* Latency Measurements - Enhanced Mobile Spacing */}
            <div className="py-6 sm:py-8 md:py-10">
              <div className="flex items-center gap-2 mb-6 sm:mb-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-white">Latency Measurements</h2>
                <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">i</span>
                </div>
              </div>
              
              {/* Latency Chart Dropdowns with Enhanced Mobile Spacing */}
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <div className="bg-gray-800 border border-gray-600 rounded px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center cursor-pointer">
                    <span className="text-white text-sm sm:text-base">Unloaded latency (20/20)</span>
                    <span className="text-gray-400">▼</span>
                  </div>
                  
                  {/* Chart placeholder with enhanced mobile spacing */}
                  <div className="mt-4 sm:mt-6 bg-gray-900 rounded p-4 sm:p-6 h-32 sm:h-40">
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
                  <div className="bg-gray-800 border border-gray-600 rounded px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center cursor-pointer">
                    <span className="text-white text-sm sm:text-base">Latency during download (17)</span>
                    <span className="text-gray-400">▼</span>
                  </div>
                </div>
              </div>
            </div></div>        </div>
      </div>
    </div>
  );
}
