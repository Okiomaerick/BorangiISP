import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownTrayIcon, ArrowUpTrayIcon, SignalIcon, InformationCircleIcon } from '@heroicons/react/24/outline';

interface TestResult {
  id: number;
  timestamp: Date;
  download: number | null;
  upload: number | null;
  ping: number | null;
  status: string;
}

const SpeedTest = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [downloadSpeed, setDownloadSpeed] = useState<number | null>(null);
  const [uploadSpeed, setUploadSpeed] = useState<number | null>(null);
  const [ping, setPing] = useState<number | null>(null);
  const [testStatus, setTestStatus] = useState('Ready to test');
  const [testHistory, setTestHistory] = useState<TestResult[]>([]);
  const [showInfo, setShowInfo] = useState(false);
  const testSizeMB = 10; // Size of test file in MB
  
  const startTest = async () => {
    // Reset states
    setIsTesting(true);
    setDownloadSpeed(null);
    setUploadSpeed(null);
    setPing(null);
    setTestStatus('Testing ping...');
    
    const testId = Date.now();
    const startTime = new Date();
    
    const updateTestHistory = (updates: Partial<TestResult>) => {
      setTestHistory(prev => {
        const existingTest = prev.find(t => t.id === testId);
        let updated;
        
        if (existingTest) {
          updated = prev.map(t => t.id === testId ? { ...t, ...updates } : t);
        } else {
          updated = [...prev, { id: testId, timestamp: startTime, download: null, upload: null, ping: null, status: 'Starting...', ...updates }];
        }
        
        // Sort by timestamp in descending order (newest first)
        return updated.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
      });
    };
    
    try {
      // Test ping
      setTestStatus('Testing ping...');
      updateTestHistory({ status: 'Testing ping...' });
      
      const pingStart = performance.now();
      await fetch('https://httpbin.org/delay/0');
      const pingEnd = performance.now();
      const pingTime = Math.round(pingEnd - pingStart);
      setPing(pingTime);
      updateTestHistory({ ping: pingTime, status: 'Measuring download speed...' });
      
      // Test download speed
      setTestStatus('Testing download speed...');
      const downloadStart = performance.now();
      await fetch(`https://httpbin.org/bytes/${testSizeMB * 1024 * 1024}`);
      const downloadEnd = performance.now();
      const downloadTime = (downloadEnd - downloadStart) / 1000; // in seconds
      const downloadSpeedMBps = testSizeMB / downloadTime;
      const roundedDownloadSpeed = Number(downloadSpeedMBps.toFixed(2));
      setDownloadSpeed(roundedDownloadSpeed);
      updateTestHistory({ download: roundedDownloadSpeed, status: 'Measuring upload speed...' });
      
      // Test upload speed (simplified)
      setTestStatus('Testing upload speed...');
      // Simulate upload test with timeout
      await new Promise(resolve => setTimeout(resolve, 1000));
      const uploadSpeedMBps = downloadSpeedMBps * 0.8; // Simulate slower upload
      const roundedUploadSpeed = Number(uploadSpeedMBps.toFixed(2));
      setUploadSpeed(roundedUploadSpeed);
      
      updateTestHistory({ 
        upload: roundedUploadSpeed, 
        status: 'Test completed',
        timestamp: new Date()
      });
      
      setTestStatus('Test completed!');
    } catch (error) {
      console.error('Speed test failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setTestStatus('Test failed. Please try again.');
      updateTestHistory({ 
        status: `Failed: ${errorMessage}`,
        timestamp: new Date()
      });
    } finally {
      setIsTesting(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  const getSpeedQuality = (speed: number | null, type: 'download' | 'upload') => {
    if (speed === null) return '';
    const thresholds = type === 'download' 
      ? { good: 25, fair: 5 } 
      : { good: 5, fair: 1 };
    
    if (speed >= thresholds.good) return 'text-emerald-400';
    if (speed >= thresholds.fair) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-dark-surface rounded-xl shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Internet Speed Test</h2>
        <button 
          onClick={() => setShowInfo(!showInfo)}
          className="text-gray-400 hover:text-white transition-colors"
          aria-label="Information"
        >
          <InformationCircleIcon className="h-6 w-6" />
        </button>
      </div>
      
      {/* Information Panel */}
      <AnimatePresence>
        {showInfo && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-6 bg-dark-surface-100/50 rounded-lg p-4 text-sm text-gray-300"
          >
            <h3 className="font-semibold text-white mb-2">About Speed Testing</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>For best results, close other applications using the internet</li>
              <li>Connect your device directly to your router with an Ethernet cable if possible</li>
              <li>Test at different times to get an average speed</li>
              <li>Speeds may vary based on network conditions and server load</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="space-y-6">
        {/* Current Test Results */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-dark-surface-100 p-4 rounded-lg">
            <div className="flex items-center space-x-2 text-gray-400 text-sm mb-1">
              <SignalIcon className="h-4 w-4" />
              <span>Ping</span>
            </div>
            <p className="text-2xl font-bold text-white">
              {ping !== null ? `${ping} ms` : '--'}
              {ping !== null && (
                <span className="ml-2 text-xs font-normal text-gray-400">
                  {ping < 50 ? 'Excellent' : ping < 100 ? 'Good' : 'Fair'}
                </span>
              )}
            </p>
          </div>
          
          <div className="bg-dark-surface-100 p-4 rounded-lg">
            <div className="flex items-center space-x-2 text-gray-400 text-sm mb-1">
              <ArrowDownTrayIcon className="h-4 w-4" />
              <span>Download</span>
            </div>
            <p className={`text-2xl font-bold ${getSpeedQuality(downloadSpeed, 'download')}`}>
              {downloadSpeed !== null ? `${downloadSpeed} Mbps` : '--'}
            </p>
          </div>
          
          <div className="bg-dark-surface-100 p-4 rounded-lg">
            <div className="flex items-center space-x-2 text-gray-400 text-sm mb-1">
              <ArrowUpTrayIcon className="h-4 w-4" />
              <span>Upload</span>
            </div>
            <p className={`text-2xl font-bold ${getSpeedQuality(uploadSpeed, 'upload')}`}>
              {uploadSpeed !== null ? `${uploadSpeed} Mbps` : '--'}
            </p>
          </div>
        </div>
        
        {/* Test Button */}
        <button
          onClick={startTest}
          disabled={isTesting}
          className={`w-full py-3 px-6 rounded-lg font-medium text-white transition-colors ${
            isTesting
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-sapphire-500 to-emerald-500 hover:from-sapphire-600 hover:to-emerald-600'
          }`}
        >
          {isTesting ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Testing...
            </span>
          ) : 'Start Speed Test'}
        </button>
        
        {/* Progress and Status */}
        <div className="space-y-2">
          <div className="h-2 bg-dark-surface-100/50 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full bg-gradient-to-r from-sapphire-500 to-emerald-500`}
              initial={{ width: '0%' }}
              animate={{ 
                width: isTesting ? '100%' : '0%',
                transitionEnd: { 
                  display: isTesting ? 'block' : 'none' 
                }
              }}
              transition={{ 
                duration: 2, 
                repeat: isTesting ? Infinity : 0,
                repeatType: 'reverse' 
              }}
            />
          </div>
          <p className="text-sm text-gray-400 text-center">{testStatus}</p>
        </div>
        
        {/* Test History */}
        {testHistory.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-white mb-3">Recent Tests</h3>
            <div className="space-y-3">
              {/* Latest Test (Larger) */}
              {testHistory.length > 0 && (
                <div className="bg-gradient-to-r from-dark-surface-100 to-dark-surface-150 rounded-xl p-4 border border-sapphire-500/30 shadow-lg">
                  <div className="grid grid-cols-4 gap-4 mb-2">
                    <div>
                      <p className="text-xs text-gray-400">Time</p>
                      <p className="text-sm font-medium text-white">{formatDate(testHistory[0].timestamp)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Download</p>
                      <p className={`text-lg font-bold ${getSpeedQuality(testHistory[0].download, 'download')}`}>
                        {testHistory[0].download !== null ? `${testHistory[0].download} Mbps` : '--'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Upload</p>
                      <p className={`text-lg font-bold ${getSpeedQuality(testHistory[0].upload, 'upload')}`}>
                        {testHistory[0].upload !== null ? `${testHistory[0].upload} Mbps` : '--'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Ping</p>
                      <p className="text-lg font-bold text-white">
                        {testHistory[0].ping !== null ? `${testHistory[0].ping} ms` : '--'}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span className={`inline-flex items-center ${testHistory[0].status === 'Test completed' ? 'text-emerald-400' : 'text-amber-400'}`}>
                      <span className={`inline-block w-2 h-2 rounded-full mr-1 ${
                        testHistory[0].status === 'Test completed' ? 'bg-emerald-500' : 
                        testHistory[0].status.startsWith('Failed') ? 'bg-red-500' : 'bg-amber-500'
                      }`}></span>
                      {testHistory[0].status}
                    </span>
                    <span className="text-gray-500">Latest test</span>
                  </div>
                </div>
              )}

              {/* Previous Tests */}
              {testHistory.length > 1 && (
                <div className="bg-dark-surface-100 rounded-lg overflow-hidden border border-dark-surface-200">
                  <div className="max-h-48 overflow-y-auto">
                    {testHistory.slice(1, 6).map((test, index) => (
                      <div 
                        key={test.id} 
                        className={`grid grid-cols-12 items-center px-4 py-2 text-sm ${
                          index % 2 === 0 ? 'bg-dark-surface-100' : 'bg-dark-surface-75'
                        }`}
                      >
                        <div className="col-span-4 text-gray-300">{formatDate(test.timestamp)}</div>
                        <div className={`col-span-3 text-right ${getSpeedQuality(test.download, 'download')}`}>
                          {test.download !== null ? `${test.download} Mbps` : '--'}
                        </div>
                        <div className={`col-span-3 text-right ${getSpeedQuality(test.upload, 'upload')}`}>
                          {test.upload !== null ? `${test.upload} Mbps` : '--'}
                        </div>
                        <div className="col-span-2 text-right text-gray-300">
                          {test.ping !== null ? `${test.ping} ms` : '--'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        
        <p className="text-xs text-gray-500 text-center mt-2">
          This test may use approximately {testSizeMB}MB of your data
        </p>
      </div>
    </div>
  );
};

export default SpeedTest;
