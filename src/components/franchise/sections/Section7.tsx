import { useState } from 'react';

interface Section7Data {
  agentName: string;
}

interface Section7Props {
  data: Section7Data;
  onUpdate: (data: Section7Data) => void;
  errors?: { [key: string]: string };
  onAgentLogin: (username: string, password: string) => Promise<void>;
  isAgentAuthenticated: boolean;
  agentLoginError?: string;
}

function Section7({ data, onUpdate, errors = {}, onAgentLogin, isAgentAuthenticated, agentLoginError }: Section7Props) {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleChange = (value: string) => {
    onUpdate({ agentName: value });
  };

  const handleLoginClick = () => {
    setShowLoginForm(true);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      return;
    }

    setIsLoggingIn(true);
    try {
      await onAgentLogin(username, password);
      // Success - reset form
      setShowLoginForm(false);
      setUsername('');
      setPassword('');
      setIsLoggingIn(false);
    } catch (error) {
      // Error handled by parent, but ensure we reset loading state
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Agent Information</h2>
        <p className="text-slate-600">Please provide the agent name and login to proceed</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-lg font-semibold text-slate-900 mb-3">
            Agent Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.agentName}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Enter agent name"
            className={`w-full px-4 py-3 text-lg border-2 rounded-lg focus:outline-none transition-colors ${
              errors.agentName ? 'border-red-500 focus:border-red-600' : 'border-slate-300 focus:border-red-500'
            }`}
          />
          {errors.agentName && (
            <p className="text-red-500 text-sm mt-2">{errors.agentName}</p>
          )}
        </div>

        {/* Agent Login Section */}
        <div className="bg-slate-50 border-2 border-slate-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Agent Authentication Required</h3>
          
          {!isAgentAuthenticated ? (
            <>
              {!showLoginForm ? (
                <button
                  onClick={handleLoginClick}
                  className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                >
                  Login as Agent
                </button>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Username <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter username"
                      className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500"
                      disabled={isLoggingIn}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-500"
                      disabled={isLoggingIn}
                    />
                  </div>

                  {agentLoginError && (
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3">
                      <p className="text-red-700 text-sm font-medium">{agentLoginError}</p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={isLoggingIn || !username || !password}
                      className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
                    >
                      {isLoggingIn ? 'Logging in...' : 'Login'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowLoginForm(false);
                        setUsername('');
                        setPassword('');
                      }}
                      disabled={isLoggingIn}
                      className="px-6 py-2 border-2 border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-green-900 font-semibold">Agent Authenticated</p>
                  <p className="text-green-700 text-sm">You can now proceed to the final step</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {isAgentAuthenticated && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Almost Done!</h3>
            <p className="text-blue-800">
              After entering the agent name, proceed to the final step to complete restaurant admin details.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Section7;
