import React, { useState } from 'react';

export default function Login({ onNavigate, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
      const response = await fetch(`${apiBase}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password');
      }

      // Successful login
      onLoginSuccess(data.user);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background px-margin-mobile relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] aspect-square rounded-full bg-secondary-fixed/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[45%] aspect-square rounded-full bg-secondary-container/10 blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-surface border border-outline-variant shadow-2xl rounded-2xl p-8 relative z-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-headline-lg font-headline-lg text-primary mb-1">Welcome Back</h2>
            <p className="text-body-sm font-body-sm text-on-surface-variant">Sign in to your CareerSync account</p>
          </div>
          <span 
            className="text-secondary font-label-md text-label-md hover:underline cursor-pointer flex items-center gap-1 nav-item-transition"
            onClick={() => onNavigate('landing')}
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span> Back
          </span>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error-container text-on-error-container rounded-lg border border-error/20 text-body-sm font-body-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">error</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Address */}
          <div className="flex flex-col gap-2">
            <label className="text-label-md font-label-md text-on-surface" htmlFor="email">Email Address</label>
            <div className="flex items-center px-4 py-3 bg-surface-container rounded-lg border border-outline-variant focus-within:border-secondary transition-all">
              <span className="material-symbols-outlined text-outline mr-3">mail</span>
              <input 
                type="email" 
                id="email" 
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com" 
                className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-label-md font-label-md text-on-surface" htmlFor="password">Password</label>
              <span className="text-label-sm font-label-sm text-secondary hover:underline cursor-pointer">Forgot password?</span>
            </div>
            <div className="flex items-center px-4 py-3 bg-surface-container rounded-lg border border-outline-variant focus-within:border-secondary transition-all">
              <span className="material-symbols-outlined text-outline mr-3">lock</span>
              <input 
                type={showPassword ? 'text' : 'password'} 
                id="password" 
                required 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none"
              />
              <span 
                className="material-symbols-outlined text-outline cursor-pointer hover:text-primary transition-colors ml-2 select-none"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'visibility_off' : 'visibility'}
              </span>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              id="remember" 
              className="rounded border-outline-variant text-secondary focus:ring-secondary w-4 h-4"
            />
            <label className="text-body-sm font-body-sm text-on-surface-variant cursor-pointer select-none" htmlFor="remember">
              Keep me signed in
            </label>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-primary text-on-primary font-label-md text-label-md rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mt-2 shadow-md disabled:opacity-50"
          >
            {loading ? (
              <span className="animate-spin rounded-full h-5 w-5 border-2 border-t-transparent border-white"></span>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">login</span>
                Sign In
              </>
            )}
          </button>

          <p className="text-center text-body-sm font-body-sm text-on-surface-variant">
            Don't have an account yet?{' '}
            <span 
              onClick={() => onNavigate('register')}
              className="text-secondary hover:underline cursor-pointer font-semibold"
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
