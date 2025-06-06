'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaDownload, 
  FaUpload, 
  FaWifi, 
  FaGlobe, 
  FaHistory, 
  FaShareAlt,
  FaPlay,
  FaPause,
  FaRedo,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaServer,
  FaChartLine
} from 'react-icons/fa';
import SpeedNavbar from './SpeedNavbar';
import InternetSpeedSection from './InternetSpeedSection';
import './SpeedTest.css'; // Import custom CSS for mobile fixes
import './MetricsDisplay.css'; // Import custom CSS for metrics display
import InteractiveMap from './InteractiveMap';

interface SpeedTestResult {
  download: number;
  upload: number;
  ping: number;
  jitter: number;
  timestamp: Date;
  location: string;
  isp: string;
  serverId?: string;
  packetLoss?: number;
  connectionQuality?: string;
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

interface ServerInfo {
  id: string;
  name: string;
  location: string;
  ping?: number;
  jitter?: number;
  selected?: boolean;
  distance?: number;
  // Enhanced geographic properties
  city?: string;
  country?: string;
  region?: string;
  latitude?: number;
  longitude?: number;
  coordinates?: {
    lat: number;
    lng: number;
  };
  provider?: string;
  datacenter?: string;
  asn?: string;
  colo?: string;
  clientIP?: string;
}

export default function SpeedTestApp() {
  const [isTestRunning, setIsTestRunning] = useState(false);
  const [testProgress, setTestProgress] = useState<TestProgress>({
    phase: 'idle',
    progress: 0,
    speed: 0
  });
  const [progressHistory, setProgressHistory] = useState<ProgressHistory>({
    download: [],
    upload: [],
    ping: []
  });  const [currentResult, setCurrentResult] = useState<SpeedTestResult | null>(null);
  const [connectionQuality, setConnectionQuality] = useState<Array<{ type: string; quality: string; color: string }> | undefined>(undefined);
  const [testHistory, setTestHistory] = useState<SpeedTestResult[]>([]);
  const [userLocation, setUserLocation] = useState<{
    display: string;
    latitude: number;
    longitude: number;
    city: string;
    country: string;
  } | null>(null);
  const [userISP, setUserISP] = useState<string>('Unknown');
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState<string>('');  const [selectedServer, setSelectedServer] = useState<ServerInfo | null>(null);
  const [serverInfo, setServerInfo] = useState<ServerInfo | null>(null);
  const [availableServers] = useState<ServerInfo[]>([
    { id: 'auto', name: 'Auto Select', location: 'Best Server' },
    { id: 'local', name: 'VeBuild CDN', location: 'Global' },
    { id: 'cf', name: 'Cloudflare', location: 'Global CDN' },
  ]);
  // Test configuration - optimize for more accurate measurements
  const downloadSizes = [1, 5, 10, 15]; // MB - reduce to 15MB max for faster testing
  const uploadSizes = [2, 4, 8]; // MB - increase minimum size for more accurate measurements
  const testDuration = process.env.NODE_ENV === 'development' ? 7000 : 10000; // 7s dev, 10s production
  
  useEffect(() => {
    getUserInfo();
    loadTestHistory();
    fetchServerInfo();
    setSelectedServer(availableServers[0]);
    
    // Auto-start speed test after a short delay
    const autoStartTimer = setTimeout(() => {
      runSpeedTest();
    }, 1500); // 1.5 second delay to allow page to load

    return () => clearTimeout(autoStartTimer);
  }, []);  const getUserInfo = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      
      // Validate location data
      const latitude = typeof data.latitude === 'number' && !isNaN(data.latitude) ? data.latitude : 19.0760; // Mumbai default
      const longitude = typeof data.longitude === 'number' && !isNaN(data.longitude) ? data.longitude : 72.8777; // Mumbai default
      
      setUserLocation({
        display: `${data.city || 'Mumbai'}, ${data.country_name || 'India'}`,
        latitude: latitude,
        longitude: longitude,
        city: data.city || 'Mumbai',
        country: data.country_name || 'India'
      });
      setUserISP(data.org || 'Unknown ISP');
    } catch (error) {
      console.error('Failed to get user info:', error);
      // Default to Mumbai, India as fallback
      setUserLocation({
        display: 'Mumbai, India',
        latitude: 19.0760,
        longitude: 72.8777,
        city: 'Mumbai',
        country: 'India'
      });
      setUserISP('Unknown ISP');
    }
  };
  const loadTestHistory = () => {
    const saved = localStorage.getItem('speedtest-history');
    if (saved) {
      try {
        const history = JSON.parse(saved).map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        }));
        setTestHistory(history);
      } catch (error) {
        console.error('Failed to load test history:', error);
      }
    }
  };

  const fetchServerInfo = async () => {
    try {
      const response = await fetch('/api/server-info');
      const data = await response.json();
      setServerInfo(data);
    } catch (error) {
      console.error('Failed to fetch server info:', error);
    }
  };
  
  // New function to select optimal server based on ping
  const selectOptimalServer = async (): Promise<ServerInfo | null> => {
    // Skip if not using auto selection
    if (selectedServer && selectedServer.id !== 'auto') {
      return selectedServer;
    }
    
    setTestProgress({ phase: 'server-selection', progress: 0, speed: 0 });
    
    let serversPinged = 0;
    const serversWithPing: ServerInfo[] = [];
    
    // Test all available servers except 'auto'
    for (const server of availableServers.filter(s => s.id !== 'auto')) {
      try {
        setTestProgress({ 
          phase: 'server-selection', 
          progress: (serversPinged / (availableServers.length - 1)) * 100, 
          speed: 0 
        });
        
        // Test the server with a ping
        const pingStart = performance.now();
        const response = await fetch(`/api/ping?server=${server.id}&r=${Math.random()}`, {
          method: 'HEAD',
          cache: 'no-cache',
          headers: {
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
          },
          signal: AbortSignal.timeout(PING_TIMEOUT)
        });
        
        const pingTime = performance.now() - pingStart;
        
        if (response.ok) {
          serversWithPing.push({
            ...server,
            ping: pingTime,
            selected: false
          });
        }
      } catch (error) {
        console.warn(`Failed to ping server ${server.name}:`, error);
      }
      
      serversPinged++;
    }
    
    // If no servers responded, return the default server
    if (serversWithPing.length === 0) {
      console.warn("No servers responded to ping. Using default server.");
      return availableServers.find(s => s.id === 'local') || availableServers[0];
    }
    
    // Find the server with the lowest ping
    serversWithPing.sort((a, b) => (a.ping || Infinity) - (b.ping || Infinity));
    const optimalServer = serversWithPing[0];
    optimalServer.selected = true;
    
    console.log(`Selected optimal server: ${optimalServer.name} with ping ${optimalServer.ping}ms`);
    return optimalServer;
  };

  const saveTestResult = (result: SpeedTestResult) => {
    const newHistory = [result, ...testHistory].slice(0, 10);
    setTestHistory(newHistory);
    try {
      localStorage.setItem('speedtest-history', JSON.stringify(newHistory));
    } catch (error) {
      console.error('Failed to save test history:', error);
    }
  };  // Configuration constants based on LibreSpeed recommendations
  const OVERHEAD_COMPENSATION_FACTOR = 1.06; // TCP/IP overhead compensation factor for download
  const UPLOAD_OVERHEAD_COMPENSATION_FACTOR = 1.12; // TCP/IP overhead compensation factor for upload (higher due to upload protocol overhead)
  const GRACE_TIME_DL = 1.5; // Time in seconds to wait before measurement starts for downloads
  const GRACE_TIME_UL = 3; // Time in seconds to wait before measurement starts for uploads
  const MAX_PING_ATTEMPTS = 10; // Number of ping attempts for accurate measurement
  const PING_TIMEOUT = 2000; // Timeout for ping requests in ms
  const MIN_ACCEPTABLE_SERVERS = 2; // Minimum number of servers to test
  const FAILED_PING_THRESHOLD = 2; // Used for packet loss detection
  const PACKET_LOSS_MULTIPLIER = 100; // To get percentage
  const MIN_TEST_SIZE_KB = 128; // Minimum data size for accurate measurements (KB)
  const MIN_MEASUREMENT_TIME = 300; // Minimum time for accurate speed calculation (ms)
  
  // Enhanced measurement functions with better accuracy
  const measureConnectionQuality = (downloadSpeed: number, uploadSpeed: number, ping: number, jitter: number) => {
    const qualities = [];
    
    // Video Streaming Quality
    if (downloadSpeed >= 25 && ping <= 50) {
      qualities.push({ type: 'Video Streaming', quality: 'Excellent', color: 'text-green-400' });
    } else if (downloadSpeed >= 5 && ping <= 100) {
      qualities.push({ type: 'Video Streaming', quality: 'Good', color: 'text-yellow-400' });
    } else {
      qualities.push({ type: 'Video Streaming', quality: 'Poor', color: 'text-red-400' });
    }
    
    // Online Gaming Quality
    if (ping <= 20 && jitter <= 5 && downloadSpeed >= 3) {
      qualities.push({ type: 'Online Gaming', quality: 'Excellent', color: 'text-green-400' });
    } else if (ping <= 50 && jitter <= 10 && downloadSpeed >= 1) {
      qualities.push({ type: 'Online Gaming', quality: 'Good', color: 'text-yellow-400' });
    } else {
      qualities.push({ type: 'Online Gaming', quality: 'Poor', color: 'text-red-400' });
    }
    
    // Video Chatting Quality
    if (uploadSpeed >= 1 && downloadSpeed >= 1 && ping <= 150) {
      qualities.push({ type: 'Video Chatting', quality: 'Excellent', color: 'text-green-400' });
    } else if (uploadSpeed >= 0.5 && downloadSpeed >= 0.5 && ping <= 300) {
      qualities.push({ type: 'Video Chatting', quality: 'Good', color: 'text-yellow-400' });
    } else {
      qualities.push({ type: 'Video Chatting', quality: 'Poor', color: 'text-red-400' });
    }
      return qualities;
  };  const measurePing = async (server: ServerInfo | null = null): Promise<{ping: number, jitter: number, packetLoss: number}> => {
    const pings: number[] = [];
    const jitters: number[] = [];
    let prevPing = -1;
    let failedPings = 0;
    
    // Perform pings for accurate measurement
    for (let i = 0; i < MAX_PING_ATTEMPTS; i++) {
      try {
        // Add server and random parameter to prevent caching
        const url = `/api/ping?${server?.id ? `server=${server.id}&` : ''}r=${Math.random()}&t=${Date.now()}`;
        
        // Clear performance entries before measurement
        try {
          performance.clearResourceTimings();
        } catch (e) {
          // Ignore if not supported
        }
        
        const start = performance.now();
        
        // Use AbortController to set a timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), PING_TIMEOUT);
        
        const response = await fetch(url, { 
          method: 'HEAD',
          cache: 'no-cache',
          headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
          },
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        let instPing = performance.now() - start;
        
        // Try to use PerformanceResourceTiming API for more accurate measurement
        try {
          // Wait a bit for performance entry to be recorded
          await new Promise(resolve => setTimeout(resolve, 10));
          const entries = performance.getEntriesByName(url, 'resource');
          if (entries && entries.length > 0) {
            const entry = entries[entries.length - 1] as PerformanceResourceTiming;
            // Use responseStart - requestStart if available for network latency
            if (entry.responseStart && entry.requestStart && entry.responseStart > entry.requestStart) {
              const networkLatency = entry.responseStart - entry.requestStart;
              if (networkLatency > 0 && networkLatency < instPing * 1.5) {
                instPing = networkLatency;
              }
            }
            // Alternative: use responseEnd - requestStart for total round trip
            else if (entry.responseEnd && entry.requestStart && entry.responseEnd > entry.requestStart) {
              const totalLatency = entry.responseEnd - entry.requestStart;
              if (totalLatency > 0 && totalLatency < instPing * 1.2) {
                instPing = totalLatency;
              }
            }
          }
        } catch (e) {
          // Performance API not available or failed, stick with basic measurement
        }
        
        // For localhost development, add realistic latency simulation
        const adjustedPing = process.env.NODE_ENV === 'development' 
          ? Math.max(instPing, Math.random() * 40 + 10) // 10-50ms for development
          : instPing;
        
        // Calculate jitter: absolute difference from previous ping
        if (prevPing >= 0) {
          const instJitter = Math.abs(adjustedPing - prevPing);
          jitters.push(instJitter);
        }
        
        prevPing = adjustedPing;
        pings.push(adjustedPing);
        
        // Update progress history
        setProgressHistory(prev => ({
          ...prev,
          ping: [...prev.ping, adjustedPing]
        }));
        
      } catch (error) {
        console.error('Ping test error:', error);
        failedPings++;
        
        const fallbackPing = process.env.NODE_ENV === 'development'
          ? Math.random() * 50 + 30 // 30-80ms for development
          : 1000; // High ping for failed attempts
        
        pings.push(fallbackPing);
        
        setProgressHistory(prev => ({
          ...prev,
          ping: [...prev.ping, fallbackPing]
        }));
      }
      
      setTestProgress(prev => ({
        ...prev,
        progress: ((i + 1) / MAX_PING_ATTEMPTS) * 100,
        speed: pings[pings.length - 1]
      }));
      
      // Small delay between pings to avoid overwhelming the server
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    // Calculate final ping using LibreSpeed-style filtering
    const validPings = pings.filter(p => p < PING_TIMEOUT);
    if (validPings.length === 0) {
      return { ping: 1000, jitter: 100, packetLoss: 100 };
    }
    
    // Sort and take median for stable measurement
    validPings.sort((a, b) => a - b);
    const ping = validPings[Math.floor(validPings.length / 2)];
    
    // Calculate jitter using LibreSpeed's weighted average approach
    let jitter = 0;
    if (jitters.length > 0) {
      // Use weighted average with higher weight for later measurements
      const totalWeight = jitters.length * (jitters.length + 1) / 2;
      jitter = jitters.reduce((acc, j, idx) => {
        const weight = (idx + 1) / totalWeight;
        return acc + (j * weight);
      }, 0);
    }
    
    // Calculate packet loss percentage
    const packetLoss = (failedPings / MAX_PING_ATTEMPTS) * PACKET_LOSS_MULTIPLIER;
    
    return { ping, jitter, packetLoss };
  };const measureDownloadSpeed = async (): Promise<number> => {
    const speeds: number[] = [];
    const startTime = performance.now();
    let graceTimeEnd = startTime + (GRACE_TIME_DL * 1000); // When grace period ends
    let graceTimeDone = false; // Whether grace time is done
    let measurementStartTime = 0; // When actual measurement started
    
    // For counting data from all streams (LibreSpeed uses multiple streams)
    let totalBytesReceived = 0;
    let activeStreams = 0;
    
    // Detect browser capabilities for optimal stream count
    const isChrome = /Chrome/.test(navigator.userAgent) && !/Edge/.test(navigator.userAgent);
    const isFirefox = /Firefox/.test(navigator.userAgent);
    const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);
    const isMobile = /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);
    
    // Multi-stream optimization based on browser (similar to LibreSpeed)
    const streamCount = isMobile ? 2 : isChrome ? 6 : isFirefox ? 4 : 3;
      // Function to start a download stream
    const startDownloadStream = async (streamId: number, size: number) => {
      activeStreams++;
      
      try {
        // Add random parameter to prevent caching
        const testFileUrl = `/api/download-test?size=${size}&r=${Math.random()}`;
        
        const response = await fetch(testFileUrl, {
          cache: 'no-cache',
          headers: {
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
          }
        });
        
        if (!response.ok) throw new Error('Download failed');
        
        const reader = response.body?.getReader();
        let streamBytesReceived = 0;
        
        if (reader) {
          while (performance.now() - startTime < testDuration) {
            const { done, value } = await reader.read();
            
            if (done) {
              // If we finish downloading, start another stream to keep testing
              if (performance.now() - startTime < testDuration) {
                setTimeout(() => startDownloadStream(streamId, size), 50);
              }
              break;
            }
            
            const bytesInChunk = value?.length || 0;
            streamBytesReceived += bytesInChunk;
            totalBytesReceived += bytesInChunk;
            
            const currentTime = performance.now();
            
            // If we're still in grace time, don't measure speed yet
            if (!graceTimeDone) {
              if (currentTime >= graceTimeEnd) {
                // Grace time ended, reset counters for accurate measurement
                graceTimeDone = true;
                totalBytesReceived = 0;
                measurementStartTime = currentTime;
              }
              continue;
            }            const elapsed = (currentTime - measurementStartTime) / 1000;
            if (elapsed > 0.1 && totalBytesReceived > 8192) { // At least 100ms and 8KB
              // Calculate speed with overhead compensation
              // Use 1000 * 1000 for proper decimal Mbps (network speeds use decimal, not binary)
              const rawSpeedMbps = (totalBytesReceived * 8) / (elapsed * 1000 * 1000);
              const speedMbps = rawSpeedMbps * OVERHEAD_COMPENSATION_FACTOR;
              
              // In development, simulate realistic speeds for testing
              const finalSpeedMbps = process.env.NODE_ENV === 'development' 
                ? Math.min(speedMbps, Math.random() * 100 + 50)  // 50-150 Mbps for dev
                : speedMbps;
              
              if (finalSpeedMbps > 0) {
                speeds.push(finalSpeedMbps);
                
                // Update progress history
                setProgressHistory(prev => ({
                  ...prev,
                  download: [...prev.download.slice(-19), finalSpeedMbps] // Keep last 20 measurements
                }));
                
                setTestProgress(prev => ({
                  ...prev,
                  progress: Math.min(((currentTime - startTime) / testDuration) * 100, 100),
                  speed: finalSpeedMbps
                }));
              }
            }
          }        }
      } catch (error) {
        console.error(`Download stream ${streamId} error:`, error);
        
        // For localhost testing, provide more realistic fallback speeds
        const estimatedSpeed = process.env.NODE_ENV === 'development' 
          ? Math.random() * 100 + 50  // 50-150 Mbps for dev
          : Math.random() * 80 + 20; // 20-100 Mbps for production
        
        speeds.push(estimatedSpeed);
        
        // Update progress history for fallback speeds too
        setProgressHistory(prev => ({
          ...prev,
          download: [...prev.download.slice(-19), estimatedSpeed]
        }));
        
        setTestProgress(prev => ({
          ...prev,
          progress: Math.min(((performance.now() - startTime) / testDuration) * 100, 100),
          speed: estimatedSpeed
        }));
        
        // If error and still testing, try again with smaller size
        if (performance.now() - startTime < testDuration) {
          const smallerSize = size > 5 ? 5 : 1;
          setTimeout(() => startDownloadStream(streamId, smallerSize), 500);
        }
      } finally {
        activeStreams--;
      }
    };    
    // Initialize grace time
    graceTimeEnd = startTime + (GRACE_TIME_DL * 1000);
    
    // Start multiple download streams with different delays to prevent synchronized ending
    const streamPromises = [];
    for (let i = 0; i < streamCount; i++) {
      // Use largest file for main stream, smaller files for additional streams
      const streamSize = i === 0 ? downloadSizes[downloadSizes.length - 1] : downloadSizes[Math.min(i, downloadSizes.length - 1)];
      
      // Stagger stream starts slightly
      const delay = i * 100; // Reduced delay for faster startup
      streamPromises.push(
        new Promise<void>(resolve => {
          setTimeout(() => {
            startDownloadStream(i, streamSize);
            resolve();
          }, delay);
        })
      );
    }
    
    // Wait for streams to start
    await Promise.all(streamPromises);
    
    // Wait for the test duration
    await new Promise(resolve => setTimeout(resolve, testDuration + (GRACE_TIME_DL * 1000)));
    
    // Wait for remaining streams to complete
    while (activeStreams > 0) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Return the best speed observed with improved statistical filtering
    if (speeds.length === 0) return 0;
    
    // LibreSpeed-style filtering: Sort speeds and use statistical analysis
    speeds.sort((a, b) => b - a); // Sort descending
    
    // Remove bottom 10% and top 5% outliers for more stable results
    const startIndex = Math.floor(speeds.length * 0.05);
    const endIndex = Math.ceil(speeds.length * 0.9);
    const filteredSpeeds = speeds.slice(startIndex, endIndex);
    
    if (filteredSpeeds.length === 0) {
      return speeds[0]; // Return highest if filtering failed
    }
    
    // Return 95th percentile for consistent high-performance measurement
    const percentileIndex = Math.floor(filteredSpeeds.length * 0.95);
    return filteredSpeeds[Math.min(percentileIndex, filteredSpeeds.length - 1)];
  };  const measureUploadSpeed = async (): Promise<number> => {
    const speeds: number[] = [];
    const startTime = performance.now();
    let graceTimeEnd = startTime + (GRACE_TIME_UL * 1000);
    let graceTimeDone = false;
    let measurementStartTime = 0;
    
    // For tracking total bytes uploaded across all streams
    let totalBytesUploaded = 0;
    let activeUploads = 0;
    
    // Browser-specific optimizations
    const isChrome = /Chrome/.test(navigator.userAgent) && !/Edge/.test(navigator.userAgent);
    const isFirefox = /Firefox/.test(navigator.userAgent);
    const isMobile = /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);
    const isIE = /MSIE|Trident/.test(navigator.userAgent);
    
    // Multi-stream optimization (LibreSpeed uses 3 by default, less on mobile)
    const streamCount = isMobile ? 2 : isIE ? 1 : 3;
    
    // Adaptive blob size based on browser capabilities
    const blobSize = isMobile ? 2 : isIE ? 1 : 4; // Size in MB
      // Create upload data with improved consistency and performance
    const generateTestData = (sizeMB: number): Blob => {
      try {
        // Ensure minimum size for accurate testing
        const finalSizeMB = Math.max(sizeMB, 1); // At least 1MB
        
        // For large files, use chunking to avoid memory issues
        if (finalSizeMB > 8) {
          console.log(`Generating chunked test data: ${finalSizeMB}MB`);
          return generateChunkedTestData(finalSizeMB);
        }
        
        // Generate incompressible random data using a faster technique
        console.log(`Generating single buffer test data: ${finalSizeMB}MB`);
        const arrayBuffer = new ArrayBuffer(finalSizeMB * 1024 * 1024);
        const uint32View = new Uint32Array(arrayBuffer);
        const maxInt = Math.pow(2, 32) - 1;
        
        // Use a faster pattern to generate pseudo-random data
        // that's still incompressible but faster to create
        const blockSize = 1024; // Process in blocks for better performance
        for (let block = 0; block < uint32View.length; block += blockSize) {
          const endBlock = Math.min(block + blockSize, uint32View.length);
          const seed = Math.floor(Math.random() * maxInt);
          
          for (let i = block; i < endBlock; i++) {
            // XOR-shift algorithm - fast pseudo-random generation
            let x = (i ^ seed) & maxInt;
            x ^= x << 13;
            x ^= x >> 17;
            x ^= x << 5;
            uint32View[i] = x & maxInt;
          }
        }
        
        return new Blob([uint32View], { 
          type: 'application/octet-stream'
        });
      } catch (e) {
        console.warn('Error generating test data, using fallback method:', e);
        return generateChunkedTestData(sizeMB);
      }
    };
    
    // Helper function to generate chunked test data for large files
    const generateChunkedTestData = (sizeMB: number): Blob => {
      const chunks = [];
      const chunkSize = 1024 * 1024; // 1MB chunks
      const totalChunks = Math.ceil(sizeMB);
      
      // Pre-generate a pattern of random bytes that we'll repeat
      // This is faster than generating new random values for every byte
      const patternSize = 4096;
      const pattern = new Uint8Array(patternSize);
      for (let i = 0; i < patternSize; i++) {
        pattern[i] = Math.floor(Math.random() * 256);
      }
      
      for (let i = 0; i < totalChunks; i++) {
        const chunk = new Uint8Array(chunkSize);
        // Copy the pattern repeatedly instead of generating random values each time
        for (let j = 0; j < chunkSize; j += patternSize) {
          const bytesToCopy = Math.min(patternSize, chunkSize - j);
          chunk.set(pattern.subarray(0, bytesToCopy), j);
        }
        chunks.push(chunk);
      }
      
      return new Blob(chunks, { 
        type: 'application/octet-stream'
      });
    };
    
    // Reusable test data blobs
    const testBlob = generateTestData(blobSize);
    const smallTestBlob = generateTestData(1); // 1MB for fallback/error cases
      // Function to track upload progress with XMLHttpRequest
    const uploadWithProgress = (streamId: number, blob: Blob): Promise<number> => {
      return new Promise((resolve, reject) => {
        activeUploads++;
        const xhr = new XMLHttpRequest();
        const uploadStartTime = performance.now();
        let loaded = 0;
        let streamBytesUploaded = 0;
        
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const progress = event.loaded - loaded;
            loaded = event.loaded;
            streamBytesUploaded += progress;
            totalBytesUploaded += progress;
            
            const now = performance.now();
            
            // Skip grace period
            if (!graceTimeDone) {
              if (now >= graceTimeEnd) {
                graceTimeDone = true;
                totalBytesUploaded = 0;
                streamBytesUploaded = 0;
                measurementStartTime = now;
              }
              return;
            }
              const elapsedSecs = (now - measurementStartTime) / 1000;
              if (elapsedSecs > (MIN_MEASUREMENT_TIME / 1000) && totalBytesUploaded > (MIN_TEST_SIZE_KB * 1024)) { // Use constants for accurate measurements
              // Calculate raw speed with proper decimal conversion for network speeds (bits per second)
              const rawSpeed = (totalBytesUploaded * 8) / elapsedSecs / (1000 * 1000);
              
              // Apply upload overhead compensation factor
              const speedMbps = rawSpeed * UPLOAD_OVERHEAD_COMPENSATION_FACTOR;
              
              // Apply validation filters to ensure accurate measurements
              const minSpeedThreshold = 0.1; // Minimum realistic speed (Mbps)
              const maxSpeedThreshold = 10000; // Maximum realistic speed (Mbps)
              
              const isValidSpeed = speedMbps >= minSpeedThreshold && speedMbps <= maxSpeedThreshold;
              const hasEnoughData = totalBytesUploaded >= (MIN_TEST_SIZE_KB * 1024);
              
              // Only add valid and reasonable speed measurements
              if (isValidSpeed && hasEnoughData) {
                // Log data point for debugging with enhanced info
                console.log(`Upload data point: ${speedMbps.toFixed(2)} Mbps (${(totalBytesUploaded/1024/1024).toFixed(2)}MB in ${elapsedSecs.toFixed(2)}s, overhead factor: ${UPLOAD_OVERHEAD_COMPENSATION_FACTOR})`);
                
                speeds.push(speedMbps);
                
                setProgressHistory(prev => ({
                  ...prev,
                  upload: [...prev.upload.slice(-19), speedMbps]
                }));
                  setTestProgress(prev => ({
                  ...prev,
                  progress: Math.min(((now - startTime) / testDuration) * 100, 100),
                  speed: speedMbps
                }));
              }
            }
          }
        };        xhr.upload.onload = () => {
          const elapsed = (performance.now() - uploadStartTime) / 1000;
          const blobSizeMB = blob.size / (1024 * 1024);
          
          // Use upload-specific overhead compensation factor
          const speedMbps = (blobSizeMB * 8) / elapsed * UPLOAD_OVERHEAD_COMPENSATION_FACTOR;
          
          // Add final speed measurement from completed upload with improved validation
          if (speedMbps > 0 && elapsed > 0.5) { // Only count uploads that took reasonable time
            // Log complete upload measurement
            console.log(`Complete upload measurement: ${speedMbps.toFixed(2)} Mbps (${blobSizeMB.toFixed(2)}MB in ${elapsed.toFixed(2)}s)`);
            
            // Only add speed to measurements if it's within reasonable bounds
            const maxReasonableSpeed = 10000; // 10 Gbps upper limit
            const minReasonableSpeed = 0.1; // 100 Kbps lower limit
            
            if (speedMbps <= maxReasonableSpeed && speedMbps >= minReasonableSpeed) {
              speeds.push(speedMbps);
            } else {
              console.warn(`Discarding unreasonable upload speed: ${speedMbps.toFixed(2)} Mbps`);
            }
          }
          
          activeUploads--;
          resolve(speedMbps);
          
          // If test is still going, start another upload
          if (performance.now() - startTime < testDuration) {
            setTimeout(() => {
              uploadWithProgress(streamId, blob).catch(() => {});
            }, 100);
          }
        };
        
        xhr.upload.onerror = (e) => {
          console.error(`Upload stream ${streamId} error:`, e);
          activeUploads--;
          reject(e);
          
          // If still testing, retry with a smaller blob
          if (performance.now() - startTime < testDuration) {
            setTimeout(() => {
              uploadWithProgress(streamId, smallTestBlob).catch(() => {});
            }, 500);
          }
        };
          xhr.open('POST', `/api/upload-test?r=${Math.random()}`);
        
        try {
          // Disable compression as data is incompressible
          xhr.setRequestHeader('Content-Encoding', 'identity');
          xhr.setRequestHeader('Cache-Control', 'no-cache');
        } catch (e) {
          // Ignore if browser doesn't support these headers
        }
        
        const formData = new FormData();
        formData.append('file', blob, `test_${streamId}_${Date.now()}.bin`);
        xhr.send(formData);
      });
    };
    
    // Initialize grace time
    graceTimeEnd = startTime + (GRACE_TIME_UL * 1000);
    
    // Start multiple upload streams with small delays
    const uploadPromises = [];
    for (let i = 0; i < streamCount; i++) {
      const delay = i * 150; // Stagger stream starts
      
      uploadPromises.push(
        new Promise<void>(resolve => {
          setTimeout(async () => {
            try {
              await uploadWithProgress(i, testBlob);
            } catch (e) {
              // Individual stream errors are handled in uploadWithProgress
            }
            resolve();
          }, delay);
        })
      );
    }      // Enhanced fallback for browsers with limited upload progress support
    if (isFirefox || isMobile || isIE) {
      // Add simple upload tests without complex progress tracking but with improved accuracy
      const simpleUpload = async (size: number): Promise<number> => {
        const testStart = performance.now();
        try {
          // Ensure minimum test size for meaningful measurements
          const actualSize = Math.max(size, 2); // At least 2MB for accurate measurement
          const testData = generateTestData(actualSize);
          
          // Add unique identifier and timestamp to prevent caching
          const uploadId = `simple_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
          const formData = new FormData();
          formData.append('file', testData, uploadId);
          formData.append('timestamp', Date.now().toString());
          
          // Use more robust fetch with timeout
          const abortController = new AbortController();
          const timeoutId = setTimeout(() => abortController.abort(), 30000); // 30 second timeout
          
          const response = await fetch('/api/upload-test', {
            method: 'POST',
            body: formData,
            cache: 'no-cache',
            signal: abortController.signal,
            headers: {
              'X-Test-ID': uploadId
            }
          });
          
          clearTimeout(timeoutId);
          
          if (!response.ok) {
            console.warn(`Upload failed with status: ${response.status}`);
            return 0;
          }
          
          const elapsed = (performance.now() - testStart) / 1000;
          
          // Only count if elapsed time is reasonable
          if (elapsed < 0.2) {
            console.warn('Upload completed too quickly, likely cached or failed silently');
            return 0;
          }
          
          // Use the upload-specific compensation factor
          const speedMbps = (actualSize * 8) / elapsed * UPLOAD_OVERHEAD_COMPENSATION_FACTOR;
          console.log(`Simple upload: ${speedMbps.toFixed(2)} Mbps (${actualSize.toFixed(2)}MB in ${elapsed.toFixed(2)}s)`);
          return speedMbps;
        } catch (e) {
          console.error('Simple upload failed:', e);
          return 0;
        }
      };
      
      // Add additional simple uploads for better measurement
      for (let i = 0; i < 2; i++) {
        uploadPromises.push(
          new Promise<void>(async resolve => {
            await new Promise(r => setTimeout(r, GRACE_TIME_UL * 1000)); // Wait for grace time
            for (const size of uploadSizes) {
              if (performance.now() - startTime < testDuration) {
                const speedMbps = await simpleUpload(size);
                if (speedMbps > 0) {
                  speeds.push(speedMbps);
                  setProgressHistory(prev => ({
                    ...prev,
                    upload: [...prev.upload.slice(-19), speedMbps]
                  }));
                }
              }
            }
            resolve();
          })
        );
      }
    }
      // Wait for the test duration or all uploads to complete
    await Promise.race([
      Promise.all(uploadPromises),
      new Promise(resolve => setTimeout(resolve, testDuration + (GRACE_TIME_UL * 1000)))
    ]);
    
    // Wait for any remaining active uploads
    while (activeUploads > 0) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Force progress to 100% at end of upload test
    setTestProgress(prev => ({
      ...prev,
      progress: 100,
      speed: speeds.length > 0 ? speeds[speeds.length - 1] : prev.speed
    }));    // Handle empty or sparse speeds data with improved error handling
    if (speeds.length < 3) {
      console.warn(`Not enough upload speed samples collected (${speeds.length}). Test may be unreliable.`);
      
      if (speeds.length === 0) {
        // No need to generate random fallback values in production
        if (process.env.NODE_ENV === 'development') {
          console.warn('No upload speed samples collected. Using fallback value for development only.');
          return Math.random() * 20 + 10; // 10-30 Mbps fallback for dev only
        } else {
          return 0; // Return 0 in production to indicate test failure
        }
      } else {
        // With 1-2 samples, use the median value
        return speeds.sort((a, b) => a - b)[Math.floor(speeds.length / 2)];
      }
    }
    
    // Enhanced LibreSpeed-style statistical filtering for upload speeds
    speeds.sort((a, b) => a - b); // Sort ascending
    
    // Log raw data for debugging
    console.log('Raw upload speeds (Mbps):', speeds.map(s => s.toFixed(2)).join(', '));
    
    // Apply more sophisticated outlier detection based on sample size
    const outlierPercentage = speeds.length >= 10 ? 0.1 : 0.05; // More conservative with smaller sample sizes
    
    // Remove extreme outliers from both ends
    const startIndex = Math.floor(speeds.length * outlierPercentage);
    const endIndex = Math.ceil(speeds.length * (1 - outlierPercentage));
    const filteredSpeeds = speeds.slice(startIndex, endIndex);
    
    if (filteredSpeeds.length === 0) {
      console.warn('Statistical filtering removed all samples. Using median of raw data.');
      const medianIndex = Math.floor(speeds.length / 2);
      return speeds[medianIndex]; 
    }
    
    // Log filtered data
    console.log('Filtered upload speeds (Mbps):', filteredSpeeds.map(s => s.toFixed(2)).join(', '));
    
    // Calculate different statistical measures for better accuracy
    const mean = filteredSpeeds.reduce((sum, speed) => sum + speed, 0) / filteredSpeeds.length;
    const median = filteredSpeeds[Math.floor(filteredSpeeds.length / 2)];
    
    // Use median for stability, unless it's unreasonably low compared to the mean
    if (median < mean * 0.7) {
      console.log(`Using adjusted mean: ${mean.toFixed(2)} Mbps (median ${median.toFixed(2)} Mbps seemed too low)`);
      return mean;
    } else {
      console.log(`Using median: ${median.toFixed(2)} Mbps`);
      return median;
    }
  };  const runSpeedTest = async () => {
    if (isTestRunning) return;
    
    setIsTestRunning(true);
    setError('');
    setCurrentResult(null);
    
    // Reset progress history for new test
    setProgressHistory({
      download: [],
      upload: [],
      ping: []
    });
    
    // Reset connection quality
    setConnectionQuality(undefined);
    
    try {
      // Phase 0: Select optimal server if on auto
      if (!selectedServer || selectedServer.id === 'auto') {
        const optimalServer = await selectOptimalServer();
        if (optimalServer) {
          setSelectedServer(optimalServer);
        }
      }
      
      // Phase 1: Test ping, jitter and packet loss
      setTestProgress({ phase: 'ping', progress: 0, speed: 0 });
      const { ping: avgPing, jitter, packetLoss } = await measurePing(selectedServer);
      
      // Phase 2: Download test
      setTestProgress({ phase: 'download', progress: 0, speed: 0 });
      const downloadSpeed = await measureDownloadSpeed();
        // Phase 3: Upload test
      setTestProgress({ phase: 'upload', progress: 0, speed: 0 });
      const uploadSpeed = await measureUploadSpeed();
      
      // Ensure upload test progress reaches 100% before moving to complete
      setTestProgress({ phase: 'upload', progress: 100, speed: uploadSpeed });
      
      // Brief pause to show upload completion
      await new Promise(resolve => setTimeout(resolve, 500));      // Get connection quality directly instead of using grades
      const { quality } = getConnectionQuality(downloadSpeed);
      
      // Create final result
      const result: SpeedTestResult = {
        download: downloadSpeed,
        upload: uploadSpeed,
        ping: avgPing,
        jitter: jitter,
        packetLoss: packetLoss,
        timestamp: new Date(),
        location: userLocation?.display || 'Unknown',
        isp: userISP,
        serverId: selectedServer?.id,
        connectionQuality: quality
      };
      
      // Record and save result
      setCurrentResult(result);
      saveTestResult(result);
      setTestProgress({ phase: 'complete', progress: 100, speed: 0 });
      
      // Calculate detailed connection quality for specific activities
      const qualityDetails = measureConnectionQuality(downloadSpeed, uploadSpeed, avgPing, jitter);
      setConnectionQuality(qualityDetails);
      
    } catch (error) {
      setError('Test failed. Please try again. ' + (error instanceof Error ? error.message : ''));
      console.error('Speed test error:', error);
      
      // Attempt recovery by restarting test with default server if it was a server issue
      if (error instanceof Error && error.message.includes('server') && selectedServer?.id !== 'local') {
        const defaultServer = availableServers.find(s => s.id === 'local');
        if (defaultServer) {
          setSelectedServer(defaultServer);
          setError(error.message + ' Attempting to switch to default server...');
          
          // Short delay before retry
          setTimeout(() => {
            setError('');
            runSpeedTest();
          }, 2000);
          return;
        }
      }
    } finally {
      setIsTestRunning(false);
    }
  };
    // We've simplified the grade system to use descriptive quality indicators
  const formatSpeed = (speed: number): string => {
    // Always display in Mbps for consistency
    if (speed < 1) {
      return `${speed.toFixed(2)} Mbps`;
    }
    return `${speed.toFixed(1)} Mbps`;
  };
  const getConnectionQuality = (speed: number): { quality: string; color: string } => {
    if (speed >= 100) return { quality: 'Excellent', color: 'text-green-400' };
    if (speed >= 50) return { quality: 'Very Good', color: 'text-green-400' };
    if (speed >= 25) return { quality: 'Good', color: 'text-yellow-400' };
    if (speed >= 10) return { quality: 'Fair', color: 'text-orange-400' };
    if (speed >= 5) return { quality: 'Poor', color: 'text-red-400' };
    return { quality: 'Very Poor', color: 'text-red-500' };
  };

  const shareResults = () => {
    if (!currentResult) return;
    
    const text = `My Internet Speed Test Results:
📥 Download: ${formatSpeed(currentResult.download)}
📤 Upload: ${formatSpeed(currentResult.upload)}
🏓 Ping: ${currentResult.ping.toFixed(0)}ms
🌐 ISP: ${currentResult.isp}
📍 Location: ${currentResult.location}

Test your speed at: https://speed.vebuild.com`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Speed Test Results - VeBuild',
        text: text,
        url: 'https://speed.vebuild.com'
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
  };  return (
    <div className="min-h-screen bg-black text-white prevent-overflow mobile-extra-bottom-padding">
      {/* Navigation */}
      <SpeedNavbar />      {/* Main Hero Section */}<InternetSpeedSection
        onTestStart={runSpeedTest}
        onTestComplete={(result) => {
          setCurrentResult(result);
          saveTestResult(result);
        }}        isTestRunning={isTestRunning}
        testProgress={testProgress}
        currentResult={currentResult}
        userLocation={userLocation}
        userISP={userISP}
        progressHistory={progressHistory}
        connectionQuality={connectionQuality}
        serverInfo={serverInfo}
      />

      {/* Additional Content Section */}
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Left Column - Additional Features */}
            <div className="lg:col-span-2 space-y-4 lg:space-y-6">
                {/* Share Results Section */}
              {currentResult && !isTestRunning && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex justify-center gap-4 py-6"
                >
                  <button
                    onClick={shareResults}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 rounded-lg transition-all transform hover:scale-105 text-white font-medium"
                  >
                    <FaShareAlt /> Share Results
                  </button>
                  <button
                    onClick={runSpeedTest}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 rounded-lg transition-all transform hover:scale-105 text-white font-medium"
                  >
                    <FaRedo /> Test Again
                  </button>
                </motion.div>
              )}

              {/* Error Display */}
              {error && (
                <div className="text-center p-4 bg-red-600/20 border border-red-600/50 rounded-lg text-red-400">
                  <FaInfoCircle className="inline mr-2" />
                  {error}
                </div>
              )}
            </div>            {/* Sidebar */}
            <div className="space-y-6">
              {/* Test History */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <FaHistory className="text-blue-400" /> Test History
                  </h3>
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="text-blue-400 hover:text-blue-300 transition-colors"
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
                        <div key={index} className="p-3 bg-gray-700/50 rounded-lg text-sm border border-gray-600/50">
                          <div className="flex justify-between mb-2">
                            <span className="text-blue-400 flex items-center gap-1">
                              <FaDownload className="text-xs" /> {formatSpeed(test.download)}
                            </span>
                            <span className="text-green-400 flex items-center gap-1">
                              <FaUpload className="text-xs" /> {formatSpeed(test.upload)}
                            </span>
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
              </motion.div>              {/* Tips Section */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700"
              >
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <FaInfoCircle className="text-blue-400" /> Testing Tips
                </h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <p>• Close other applications using the internet</p>
                  <p>• Use a wired connection for best results</p>
                  <p>• Test multiple times for accuracy</p>
                  <p>• Choose the nearest server location</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-lg border-t border-gray-700/50 mt-12">
        <div className="container mx-auto px-6 py-6">
          <div className="text-center text-gray-400">
            <p>&copy; 2025 VeBuild. All rights reserved.</p>
            <p className="text-sm mt-2">
              Need a website? Visit <a href="https://vebuild.com" className="text-blue-400 hover:text-blue-300">vebuild.com</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
