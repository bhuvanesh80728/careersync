import React, { useState } from 'react';

export default function Register({ onNavigate, onRegisterSuccess }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    desiredRole: 'Development',
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Form validations
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!file) {
      setError('Please upload your resume');
      return;
    }

    setLoading(true);

    try {
      // Build form data for multipart/form-data upload
      const submitData = new FormData();
      submitData.append('email', formData.email);
      submitData.append('password', formData.password);
      submitData.append('fullName', formData.fullName);
      submitData.append('phone', formData.phone);
      submitData.append('desiredRole', formData.desiredRole);
      submitData.append('resume', file);

      const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
      const response = await fetch(`${apiBase}/api/register`, {
        method: 'POST',
        body: submitData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => {
        onRegisterSuccess();
      }, 2000);
    } catch (err) {
      setError(err.message || 'An error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background px-margin-mobile relative overflow-hidden py-12">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] aspect-square rounded-full bg-secondary-fixed/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] aspect-square rounded-full bg-secondary-container/10 blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-lg bg-surface border border-outline-variant shadow-2xl rounded-2xl p-8 relative z-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-headline-lg font-headline-lg text-primary mb-1">Create Account</h2>
            <p className="text-body-sm font-body-sm text-on-surface-variant">Join CareerSync to matching your skills</p>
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

        {success && (
          <div className="mb-6 p-4 bg-green-50 text-green-800 rounded-lg border border-green-200 text-body-sm font-body-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-green-600">check_circle</span>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label className="text-label-md font-label-md text-on-surface" htmlFor="fullName">Full Name</label>
            <div className="flex items-center px-4 py-3 bg-surface-container rounded-lg border border-outline-variant focus-within:border-secondary transition-all">
              <span className="material-symbols-outlined text-outline mr-3">person</span>
              <input 
                type="text" 
                name="fullName" 
                id="fullName" 
                required 
                value={formData.fullName} 
                onChange={handleChange}
                placeholder="John Doe" 
                className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none"
              />
            </div>
          </div>

          {/* Email and Phone Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-label-md font-label-md text-on-surface" htmlFor="email">Email Address</label>
              <div className="flex items-center px-4 py-3 bg-surface-container rounded-lg border border-outline-variant focus-within:border-secondary transition-all">
                <span className="material-symbols-outlined text-outline mr-3">mail</span>
                <input 
                  type="email" 
                  name="email" 
                  id="email" 
                  required 
                  value={formData.email} 
                  onChange={handleChange}
                  placeholder="john@example.com" 
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-label-md font-label-md text-on-surface" htmlFor="phone">Phone Number</label>
              <div className="flex items-center px-4 py-3 bg-surface-container rounded-lg border border-outline-variant focus-within:border-secondary transition-all">
                <span className="material-symbols-outlined text-outline mr-3">call</span>
                <input 
                  type="tel" 
                  name="phone" 
                  id="phone" 
                  required 
                  value={formData.phone} 
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000" 
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Desired Role */}
          <div className="flex flex-col gap-2">
            <label className="text-label-md font-label-md text-on-surface" htmlFor="desiredRole">Desired Department</label>
            <div className="flex items-center px-4 py-3 bg-surface-container rounded-lg border border-outline-variant focus-within:border-secondary transition-all">
              <span className="material-symbols-outlined text-outline mr-3">work</span>
              <select 
                name="desiredRole" 
                id="desiredRole" 
                value={formData.desiredRole} 
                onChange={handleChange}
                className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none appearance-none"
              >
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
          </div>

          {/* Password Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-label-md font-label-md text-on-surface" htmlFor="password">Password</label>
              <div className="flex items-center px-4 py-3 bg-surface-container rounded-lg border border-outline-variant focus-within:border-secondary transition-all">
                <span className="material-symbols-outlined text-outline mr-3">lock</span>
                <input 
                  type="password" 
                  name="password" 
                  id="password" 
                  required 
                  value={formData.password} 
                  onChange={handleChange}
                  placeholder="••••••••" 
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-label-md font-label-md text-on-surface" htmlFor="confirmPassword">Confirm Password</label>
              <div className="flex items-center px-4 py-3 bg-surface-container rounded-lg border border-outline-variant focus-within:border-secondary transition-all">
                <span className="material-symbols-outlined text-outline mr-3">lock</span>
                <input 
                  type="password" 
                  name="confirmPassword" 
                  id="confirmPassword" 
                  required 
                  value={formData.confirmPassword} 
                  onChange={handleChange}
                  placeholder="••••••••" 
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* File Upload (Resume) */}
          <div className="flex flex-col gap-2">
            <label className="text-label-md font-label-md text-on-surface">Upload Resume (PDF, DOCX)</label>
            <div className="border-2 border-dashed border-outline-variant hover:border-secondary rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors relative bg-surface-container-low group">
              <input 
                type="file" 
                accept=".pdf,.docx,.doc" 
                onChange={handleFileChange} 
                className="absolute inset-0 opacity-0 cursor-pointer"
                required
              />
              <span className="material-symbols-outlined text-outline group-hover:text-secondary text-[40px] mb-2 transition-colors">
                cloud_upload
              </span>
              <span className="text-body-md font-body-md text-on-surface font-semibold text-center">
                {file ? file.name : 'Drag & drop or browse'}
              </span>
              <span className="text-label-sm font-label-sm text-outline text-center mt-1">
                Supports PDF, DOCX up to 10MB
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-primary text-on-primary font-label-md text-label-md rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mt-4 shadow-md disabled:opacity-50"
          >
            {loading ? (
              <span className="animate-spin rounded-full h-5 w-5 border-2 border-t-transparent border-white"></span>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">how_to_reg</span>
                Register Account
              </>
            )}
          </button>

          <p className="text-center text-body-sm font-body-sm text-on-surface-variant mt-4">
            Already have an account?{' '}
            <span 
              onClick={() => onNavigate('login')}
              className="text-secondary hover:underline cursor-pointer font-semibold"
            >
              Sign In
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
