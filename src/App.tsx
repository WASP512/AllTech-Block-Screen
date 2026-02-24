import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';

function App() {
  const [blockTime, setBlockTime] = useState<string>('');

  useEffect(() => {
    const now = new Date();
    const formattedTime = now.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    setBlockTime(formattedTime);
  }, []);

  const handleEmailSupport = () => {
    window.location.href = 'mailto:help@askalltech.com?subject=Website%20Block%20Access%20Request';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="flex flex-col items-center space-y-3">
              <img src="/image.png" alt="AskAllTech" className="h-20" />
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                This website is blocked
              </h1>
              <p className="text-lg text-gray-600">
                Access to this resource has been restricted by your organization
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 w-full space-y-2 border border-gray-200">
              <p className="text-sm text-gray-500 font-medium">Blocked on</p>
              <p className="text-base text-gray-700">{blockTime || 'Loading...'}</p>
            </div>

            <div className="space-y-4 w-full">
              <p className="text-gray-600 text-sm">
                If you believe this is an error or need access, please contact support
              </p>
              <button
                onClick={handleEmailSupport}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Contact Support
              </button>
              <p className="text-xs text-gray-500">
                help@askalltech.com
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 text-gray-500 text-xs">
          <p>This request has been logged</p>
        </div>
      </div>
    </div>
  );
}

export default App;
