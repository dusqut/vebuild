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
  connectionQuality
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
      <div className="h-28"></div>
      <div className="pt-16 pb-12 flex-1 flex justify-center">
        <div className="w-full max-w-4xl px-8 flex flex-col items-center">          {/* Header Section */}
          <div className="text-center mb-12 w-full">
            <h1 className="text-3xl md:text-4xl font-semibold text-white mb-2">
              Your Internet Speed
            </h1>
            {!currentResult && !isTestRunning && (
              <div className="mt-4 p-3 bg-blue-900/50 border border-blue-500/50 rounded-lg text-blue-300 text-sm max-w-2xl mx-auto">
                Speed test will start automatically...
              </div>
            )}
          </div>          {/* Progress Indicator */}
          {isTestRunning && (
            <div className="text-center mb-8 w-full">
              {/* Overall Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Test Progress</span>
                  <span>{Math.round(
                    testProgress.phase === 'ping' ? testProgress.progress * 0.2 :
                    testProgress.phase === 'download' ? 20 + (testProgress.progress * 0.4) :
                    testProgress.phase === 'upload' ? 60 + (testProgress.progress * 0.4) :
                    100
                  )}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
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
              </div>
                {/* Phase Indicators */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm transition-all ${
                  testProgress.phase === 'server-selection' 
                    ? 'bg-teal-500 text-white shadow-lg' 
                    : testProgress.phase === 'idle' 
                      ? 'bg-gray-600 text-gray-300' 
                      : testProgress.phase === 'ping' || testProgress.phase === 'download' || testProgress.phase === 'upload' || testProgress.phase === 'complete'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-600 text-gray-300'
                }`}>
                  <span className={`w-2 h-2 rounded-full bg-current ${testProgress.phase === 'server-selection' ? 'animate-pulse' : ''}`}></span>
                  Server
                  {testProgress.phase === 'server-selection' && (
                    <span className="text-xs opacity-75">({testProgress.progress.toFixed(0)}%)</span>
                  )}
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm transition-all ${
                  testProgress.phase === 'ping' 
                    ? 'bg-blue-500 text-white shadow-lg' 
                    : testProgress.phase === 'idle' || testProgress.phase === 'server-selection'
                      ? 'bg-gray-600 text-gray-300' 
                      : 'bg-green-500 text-white'
                }`}>
                  <span className={`w-2 h-2 rounded-full bg-current ${testProgress.phase === 'ping' ? 'animate-pulse' : ''}`}></span>
                  Ping
                  {testProgress.phase === 'ping' && (
                    <span className="text-xs opacity-75">({testProgress.progress.toFixed(0)}%)</span>
                  )}
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm transition-all ${
                  testProgress.phase === 'download' 
                    ? 'bg-orange-500 text-white shadow-lg' 
                    : ['ping', 'idle'].includes(testProgress.phase)
                      ? 'bg-gray-600 text-gray-300' 
                      : 'bg-green-500 text-white'
                }`}>
                  <span className={`w-2 h-2 rounded-full bg-current ${testProgress.phase === 'download' ? 'animate-pulse' : ''}`}></span>
                  Download
                  {testProgress.phase === 'download' && (
                    <span className="text-xs opacity-75">({testProgress.progress.toFixed(0)}%)</span>
                  )}
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm transition-all ${
                  testProgress.phase === 'upload' 
                    ? 'bg-purple-500 text-white shadow-lg' 
                    : testProgress.phase === 'complete'
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-600 text-gray-300'
                }`}>
                  <span className={`w-2 h-2 rounded-full bg-current ${testProgress.phase === 'upload' ? 'animate-pulse' : ''}`}></span>
                  Upload
                  {testProgress.phase === 'upload' && (
                    <span className="text-xs opacity-75">({testProgress.progress.toFixed(0)}%)</span>
                  )}
                </div>
              </div>
                {/* Status Text */}
              <div className="text-gray-300 text-sm">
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
          )}          {/* Speed Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 justify-items-center w-full max-w-3xl">
            
            {/* Packet Loss & Connection Quality Banner */}
            {(currentResult?.packetLoss !== undefined || isTestRunning) && (
              <div className="md:col-span-3 w-full mb-4">
                <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm rounded-xl p-4 border border-gray-600/30">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    
                    {/* Packet Loss */}
                    <div className="flex flex-col items-center">
                      <div className="text-sm text-gray-400 mb-1">Packet Loss</div>
                      <div className="text-2xl font-bold text-white mb-1">
                        {currentResult?.packetLoss !== undefined 
                          ? `${currentResult.packetLoss.toFixed(1)}%` 
                          : isTestRunning && testProgress.phase === 'ping' 
                            ? 'Testing...' 
                            : '—'
                        }
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full ${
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
                    <div className="flex flex-col items-center">
                      <div className="text-sm text-gray-400 mb-1">Connection Grade</div>
                      <div className={`text-2xl font-bold mb-1 ${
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
                      <div className="text-xs text-gray-400">
                        Overall Performance
                      </div>
                    </div>

                    {/* Jitter */}
                    <div className="flex flex-col items-center">
                      <div className="text-sm text-gray-400 mb-1">Jitter</div>
                      <div className="text-2xl font-bold text-white mb-1">
                        {currentResult?.jitter !== undefined 
                          ? `${currentResult.jitter.toFixed(1)} ms` 
                          : isTestRunning && testProgress.phase === 'ping' 
                            ? 'Testing...' 
                            : '—'
                        }
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full ${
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
                              : 'High'
                          : 'Measuring'
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}{/* Download Speed */}
            <div className="text-center w-full max-w-xs mx-auto">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-white text-lg">Download</span>
                <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">i</span>
                </div>
              </div>              <div className="text-6xl font-light text-white mb-2">
                {persistentDownload !== null 
                  ? formatSpeed(persistentDownload).value 
                  : '—'
                }
              </div>
              <div className="text-gray-400 text-lg mb-2">
                {persistentDownload !== null ? formatSpeed(persistentDownload).unit : ''}
              </div>              {/* Max speed indicator */}
              {isTestRunning && testProgress.phase === 'download' && maxDownloadSpeed > 0 && (
                <div className="text-xs text-blue-400 mb-2">
                  Max: {formatSpeedString(maxDownloadSpeed)}
                </div>
              )}{/* Real-time Download Chart */}
              {progressHistory?.download && progressHistory.download.length > 0 ? (
                <ProgressChart 
                  data={progressHistory.download} 
                  color="from-orange-300 to-orange-500" 
                  isActive={isTestRunning && testProgress.phase === 'download'}
                />
              ) : (
                <div className="h-16 bg-gradient-to-r from-orange-300 to-orange-500 rounded opacity-70 mx-auto"></div>
              )}
              <div className="text-xs text-gray-500 mt-1">
                {isTestRunning && testProgress.phase === 'download' 
                  ? `${testProgress.progress.toFixed(0)}% complete` 
                  : '50th percentile'
                }
              </div>
                {/* Detailed Download Measurements */}
              {currentResult && currentResult.downloadData && (
                <div className="mt-2 bg-gray-800/40 rounded-md p-2 text-left text-xs">
                  <div className="text-center text-gray-300 font-semibold mb-2 text-xs">Download Measurements</div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    <div className="text-gray-400">Data transferred:</div>
                    <div className="text-white text-right font-mono">
                      {(currentResult.downloadData.bytes / (1024 * 1024)).toFixed(2)} MB
                    </div>
                    <div className="text-gray-400">Duration:</div>
                    <div className="text-white text-right font-mono">
                      {currentResult.downloadData.duration.toFixed(2)}s
                    </div>
                    <div className="text-gray-400">Streams:</div>
                    <div className="text-white text-right font-mono">
                      {currentResult.downloadData.chunks}
                    </div>
                    <div className="text-gray-400">Efficiency:</div>
                    <div className="text-white text-right font-mono">
                      {((currentResult.downloadData.bytes / currentResult.downloadData.duration) / (1024 * 1024 / 8)).toFixed(1)} Mbps
                    </div>
                  </div>
                </div>
              )}
            </div>            {/* Upload Speed */}
            <div className="text-center w-full max-w-xs mx-auto">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-white text-lg">Upload</span>
                <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-xs">i</span>
                </div>
              </div>              <div className="text-6xl font-light text-white mb-2">
                {persistentUpload !== null 
                  ? formatSpeed(persistentUpload).value 
                  : '—'
                }
              </div>
              <div className="text-gray-400 text-lg mb-2">
                {persistentUpload !== null ? formatSpeed(persistentUpload).unit : ''}
              </div>              {/* Max speed indicator */}
              {isTestRunning && testProgress.phase === 'upload' && maxUploadSpeed > 0 && (
                <div className="text-xs text-purple-400 mb-2">
                  Max: {formatSpeedString(maxUploadSpeed)}
                </div>
              )}{/* Real-time Upload Chart */}
              {progressHistory?.upload && progressHistory.upload.length > 0 ? (
                <ProgressChart 
                  data={progressHistory.upload} 
                  color="from-purple-400 to-purple-600" 
                  isActive={isTestRunning && testProgress.phase === 'upload'}
                />
              ) : (
                <div className="h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded opacity-70 mx-auto"></div>
              )}
              <div className="text-xs text-gray-500 mt-1">
                {isTestRunning && testProgress.phase === 'upload' 
                  ? `${testProgress.progress.toFixed(0)}% complete` 
                  : '5th percentile'
                }
              </div>
                {/* Detailed Upload Measurements */}
              {currentResult && currentResult.uploadData && (
                <div className="mt-2 bg-gray-800/40 rounded-md p-2 text-left text-xs">
                  <div className="text-center text-gray-300 font-semibold mb-2 text-xs">Upload Measurements</div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    <div className="text-gray-400">Data transferred:</div>
                    <div className="text-white text-right font-mono">
                      {(currentResult.uploadData.bytes / (1024 * 1024)).toFixed(2)} MB
                    </div>
                    <div className="text-gray-400">Duration:</div>
                    <div className="text-white text-right font-mono">
                      {currentResult.uploadData.duration.toFixed(2)}s
                    </div>
                    <div className="text-gray-400">Streams:</div>
                    <div className="text-white text-right font-mono">
                      {currentResult.uploadData.chunks}
                    </div>
                    <div className="text-gray-400">Efficiency:</div>
                    <div className="text-white text-right font-mono">
                      {((currentResult.uploadData.bytes / currentResult.uploadData.duration) / (1024 * 1024 / 8)).toFixed(1)} Mbps
                    </div>
                  </div>
                </div>
              )}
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
                  {persistentPing !== null 
                    ? `${persistentPing.toFixed(1)}` 
                    : '—'
                  }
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
                <div className="text-4xl font-light text-white">
                  {currentResult && currentResult.packetLoss !== undefined 
                    ? `${currentResult.packetLoss.toFixed(1)}%` 
                    : '—'
                  }
                </div>
                <div className="text-gray-400">
                  {currentResult && currentResult.packetLoss !== undefined && (
                    currentResult.packetLoss < 1 
                      ? '(Excellent)' 
                      : currentResult.packetLoss < 2.5 
                        ? '(Good)' 
                        : '(Poor)'
                  )}
                </div>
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
            </div>
          )}          {/* Measured At */}
          <div className="text-center mb-12">
            <span className="text-gray-400 text-sm">⏱ Measured at {new Date().toLocaleTimeString()}</span>
            
            {/* Speed Summary - LibreSpeed Style */}
            {currentResult && (
              <div className="mt-6 bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 max-w-2xl mx-auto">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center justify-center gap-2">
                  <span className="text-green-400">✓</span>
                  Speed Test Results Summary
                </h3>                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-400 mb-1">
                      {formatSpeedString(currentResult.download)}
                    </div>
                    <div className="text-sm text-gray-300">Download Speed</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Max: {formatSpeedString(maxDownloadSpeed)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400 mb-1">
                      {formatSpeedString(currentResult.upload)}
                    </div>
                    <div className="text-sm text-gray-300">Upload Speed</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Max: {formatSpeedString(maxUploadSpeed)}
                    </div>
                  </div>
                </div><div className="grid grid-cols-2 gap-6 mt-4 pt-4 border-t border-gray-600/50">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-blue-400 mb-1">
                      {currentResult.ping.toFixed(1)} ms
                    </div>
                    <div className="text-xs text-gray-400">Latency</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-cyan-400 mb-1">
                      {currentResult.jitter.toFixed(1)} ms
                    </div>
                    <div className="text-xs text-gray-400">Jitter</div>
                  </div>
                </div>
                
                {/* Add packet loss and overall grade */}
                <div className="grid grid-cols-2 gap-6 mt-4 pt-4 border-t border-gray-600/50">
                  {currentResult.packetLoss !== undefined && (
                    <div className="text-center">
                      <div className="text-lg font-semibold text-amber-400 mb-1">
                        {currentResult.packetLoss.toFixed(1)}%
                      </div>
                      <div className="text-xs text-gray-400">Packet Loss</div>
                    </div>
                  )}
                  {currentResult.grade && (
                    <div className="text-center">
                      <div className={`text-lg font-bold ${
                        currentResult.grade === 'A+' || currentResult.grade === 'A' ? 'text-green-400' :
                        currentResult.grade === 'B' ? 'text-yellow-400' :
                        currentResult.grade === 'C' ? 'text-orange-400' :
                        currentResult.grade === 'D' ? 'text-red-400' : 'text-red-500'
                      } mb-1`}>
                        {currentResult.grade}
                      </div>
                      <div className="text-xs text-gray-400">Overall Grade</div>
                    </div>
                  )}
                </div>
                
                {/* Add packet loss and overall grade */}
                <div className="grid grid-cols-2 gap-6 mt-4 pt-4 border-t border-gray-600/50">
                  {currentResult.packetLoss !== undefined && (
                    <div className="text-center">
                      <div className="text-lg font-semibold text-amber-400 mb-1">
                        {currentResult.packetLoss.toFixed(1)}%
                      </div>
                      <div className="text-xs text-gray-400">Packet Loss</div>
                    </div>
                  )}
                  {currentResult.grade && (
                    <div className="text-center">
                      <div className={`text-lg font-bold ${
                        currentResult.grade === 'A+' || currentResult.grade === 'A' ? 'text-green-400' :
                        currentResult.grade === 'B' ? 'text-yellow-400' :
                        currentResult.grade === 'C' ? 'text-orange-400' :
                        currentResult.grade === 'D' ? 'text-red-400' : 'text-red-500'
                      } mb-1`}>
                        {currentResult.grade}
                      </div>
                      <div className="text-xs text-gray-400">Overall Grade</div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>{/* Network Quality Score */}
          <div className="border-t border-gray-800 pt-8 mb-12 w-full max-w-3xl">
            <div className="flex items-center justify-center gap-2 mb-6">
              <h2 className="text-2xl font-semibold text-white">Network Quality Score</h2>
              <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                <span className="text-gray-400 text-xs">i</span>
              </div>
              <span className="text-blue-400 text-sm hover:underline cursor-pointer">Learn more</span>
            </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {connectionQuality && connectionQuality.length > 0 ? (
                connectionQuality.map((quality, index) => (
                  <div key={index} className="text-center p-4 border border-gray-700 rounded">
                    <div className="text-sm text-gray-400 mb-1">{quality.type}: </div>
                    <div className={`font-semibold ${quality.color}`}>{quality.quality}</div>
                    <div className="text-2xl mt-2">
                      {quality.quality === 'Excellent' ? '🟢' : 
                       quality.quality === 'Good' ? '🟡' : '🔴'}
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <div className="text-center p-4 border border-gray-700 rounded">
                    <div className="text-sm text-gray-400 mb-1">Video Streaming: </div>
                    <div className="text-gray-400 font-semibold">Measuring...</div>
                    <div className="text-2xl mt-2">⏳</div>
                  </div>
                  <div className="text-center p-4 border border-gray-700 rounded">
                    <div className="text-sm text-gray-400 mb-1">Online Gaming: </div>
                    <div className="text-gray-400 font-semibold">Measuring...</div>
                    <div className="text-2xl mt-2">⏳</div>
                  </div>
                  <div className="text-center p-4 border border-gray-700 rounded">
                    <div className="text-sm text-gray-400 mb-1">Video Chatting: </div>
                    <div className="text-gray-400 font-semibold">Measuring...</div>
                    <div className="text-2xl mt-2">⏳</div>
                  </div>
                </>
              )}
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
                {/* Interactive Map */}
              <div className="bg-gray-800 rounded-lg h-64 overflow-hidden mb-4">
                <InteractiveMap
                  userLocation={userLocation ? {
                    lat: userLocation.latitude || 40.7128,
                    lng: userLocation.longitude || -74.0060,
                    city: userLocation.city || 'Unknown',
                    country: userLocation.country || 'Unknown'
                  } : undefined}
                  serverLocation={{
                    lat: 37.7749,
                    lng: -122.4194,
                    city: 'San Francisco',
                    country: 'USA'
                  }}
                />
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
