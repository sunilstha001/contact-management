import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiLogIn, FiArrowRight, FiInfo, FiCopy, FiServer, FiClock, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [serverStatus, setServerStatus] = useState('checking'); // checking, starting, ready
  const { login } = useAuth();
  const navigate = useNavigate();

  // Check server status on mount
  useEffect(() => {
    const checkServer = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/check`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (response.ok) {
          setServerStatus('ready');
        } else {
          setServerStatus('starting');
        }
      } catch (error) {
        setServerStatus('starting');
      }
    };

    checkServer();
    // Check every 30 seconds
    const interval = setInterval(checkServer, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(formData.email, formData.password);
    setLoading(false);
    if (result.success) {
      navigate('/');
    }
  };

  const fillDemoCredentials = () => {
    setFormData({
      email: 'demouser@gmail.com',
      password: '123456'
    });
    toast.success('Demo credentials filled!', {
      icon: '🎉',
      duration: 2000
    });
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied!`, {
      duration: 1500
    });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-5 blur-3xl"></div>
      
      {/* Two Column Layout */}
      <div className="relative max-w-5xl w-full grid md:grid-cols-2 gap-6 animate-slide-up">
        
        {/* Left Column - Demo Card */}
        <div className="glass-card rounded-3xl shadow-2xl p-8 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <FiInfo className="text-white" />
            </div>
            <h3 className="text-xl font-bold gradient-text">Demo Access</h3>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">
            Try the app instantly with these demo credentials
          </p>
          
          <div className="space-y-4 mb-6">
            <div className="p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                  Email Address
                </p>
                <button
                  onClick={() => copyToClipboard('demouser@gmail.com', 'Email')}
                  className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  title="Copy email"
                >
                  <FiCopy size={12} />
                </button>
              </div>
              <p className="font-mono font-bold text-base text-gray-900 dark:text-white break-all">
                demouser@gmail.com
              </p>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wide">
                  Password
                </p>
                <button
                  onClick={() => copyToClipboard('123456', 'Password')}
                  className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  title="Copy password"
                >
                  <FiCopy size={12} />
                </button>
              </div>
              <p className="font-mono font-bold text-base text-gray-900 dark:text-white">
                123456
              </p>
            </div>
          </div>
          
          <button
            onClick={fillDemoCredentials}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            <FiLogIn size={16} />
            Auto-fill Demo Credentials
          </button>
          
          {/* Render Status Notice */}
          <div className="mt-6 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
            <div className="flex items-start gap-2">
              {serverStatus === 'starting' ? (
                <>
                  <FiClock className="text-yellow-600 dark:text-yellow-500 mt-0.5 animate-pulse" />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-yellow-700 dark:text-yellow-500">
                      Render Backend Initializing
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      The server is waking up. If you don't see a response, please wait 1-2 minutes.
                    </p>
                  </div>
                </>
              ) : serverStatus === 'ready' ? (
                <>
                  <FiServer className="text-green-600 dark:text-green-500" />
                  <p className="text-xs text-green-700 dark:text-green-500">
                    Server is ready! You can now login.
                  </p>
                </>
              ) : (
                <>
                  <FiAlertCircle className="text-yellow-600 dark:text-yellow-500" />
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Checking server status...
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
        
        {/* Right Column - Login Form */}
        <div className="glass-card rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <div className="text-5xl mb-3 animate-float">🔐</div>
            <h2 className="text-2xl font-bold gradient-text mb-1">Welcome Back</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Sign in to manage your contacts</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative group">
                <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 focus:bg-white dark:focus:bg-gray-800 text-gray-900 dark:text-white input-focus"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <div className="relative group">
                <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 focus:bg-white dark:focus:bg-gray-800 text-gray-900 dark:text-white input-focus"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2 py-3 disabled:opacity-50 group"
            >
              {loading ? 'Signing in...' : (
                <>
                  Sign In
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;