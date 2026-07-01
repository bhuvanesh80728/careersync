import React from 'react';

export default function Dashboard({ user, onLogout }) {
  if (!user) return null;

  const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
  const resumeUrl = `${apiBase}/api/uploads/${user.resumePath}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* TopNavBar */}
      <header className="bg-surface border-b border-outline-variant">
        <div className="flex justify-between items-center w-full px-margin-desktop max-w-container-max mx-auto h-16">
          <span className="text-headline-md font-headline-md font-bold text-primary">
            CareerSync
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center font-bold">
                {user.fullName.charAt(0).toUpperCase()}
              </span>
              <span className="text-body-md font-body-md font-medium text-on-surface hidden sm:inline">
                {user.fullName}
              </span>
            </div>
            <button 
              onClick={onLogout}
              className="px-4 py-2 border border-outline-variant hover:border-error hover:text-error text-label-md font-label-md rounded-lg transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-container-max w-full mx-auto px-margin-desktop py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Welcome Panel */}
          <div className="lg:col-span-3 bg-primary-container text-white p-8 rounded-2xl relative overflow-hidden shadow-lg">
            <div className="relative z-10">
              <span className="text-label-md font-label-md uppercase tracking-wider text-secondary-fixed mb-2 block">
                Dashboard
              </span>
              <h1 className="text-display font-display text-white mb-2">
                Welcome back, {user.fullName}!
              </h1>
              <p className="text-body-lg font-body-lg text-on-primary-container max-w-xl">
                Your profile is active and matching with recruiters in the <strong className="text-white">{user.desiredRole}</strong> department.
              </p>
            </div>
            <div className="absolute right-6 bottom-[-20px] opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-[180px]">dashboard</span>
            </div>
          </div>

          {/* Profile Card */}
          <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col gap-6">
            <h2 className="text-headline-md font-headline-md text-primary flex items-center gap-2 border-b border-outline-variant pb-4">
              <span className="material-symbols-outlined text-secondary">account_circle</span>
              Profile Details
            </h2>
            <div className="space-y-4">
              <div>
                <span className="text-label-sm font-label-sm text-outline block uppercase tracking-wider">Full Name</span>
                <span className="text-body-md font-body-md text-on-surface font-medium">{user.fullName}</span>
              </div>
              <div>
                <span className="text-label-sm font-label-sm text-outline block uppercase tracking-wider">Email Address</span>
                <span className="text-body-md font-body-md text-on-surface font-medium">{user.email}</span>
              </div>
              <div>
                <span className="text-label-sm font-label-sm text-outline block uppercase tracking-wider">Phone Number</span>
                <span className="text-body-md font-body-md text-on-surface font-medium">{user.phone || 'N/A'}</span>
              </div>
              <div>
                <span className="text-label-sm font-label-sm text-outline block uppercase tracking-wider">Target Department</span>
                <span className="px-3 py-1 bg-secondary-fixed text-on-secondary-fixed rounded-full text-label-sm font-label-sm inline-block mt-1">
                  {user.desiredRole}
                </span>
              </div>
            </div>
          </div>

          {/* Resume Card */}
          <div className="lg:col-span-2 bg-white border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-headline-md font-headline-md text-primary flex items-center gap-2 border-b border-outline-variant pb-4">
                <span className="material-symbols-outlined text-secondary">description</span>
                Uploaded Document
              </h2>
              <div className="mt-6 flex items-start gap-4 p-4 bg-surface-container rounded-xl border border-outline-variant">
                <span className="material-symbols-outlined text-secondary text-[48px] leading-none">
                  picture_as_pdf
                </span>
                <div className="flex-grow">
                  <h3 className="text-body-md font-body-md font-semibold text-primary">
                    {user.resumePath ? user.resumePath.split('_').slice(1).join('_') : 'Resume Document'}
                  </h3>
                  <p className="text-label-sm font-label-sm text-on-surface-variant">
                    Saved in server's uploads folder
                  </p>
                </div>
              </div>
              <p className="text-body-sm font-body-sm text-on-surface-variant mt-6">
                Recruiters use your uploaded resume to evaluate details for open roles. You can view or download your current document using the button below.
              </p>
            </div>
            
            <div className="mt-8 flex gap-4">
              <a 
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-primary text-on-primary text-label-md font-label-md rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined text-[20px]">download</span>
                Download Resume
              </a>
              <a 
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-outline-variant text-primary text-label-md font-label-md rounded-xl hover:bg-surface-container transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">visibility</span>
                View Online
              </a>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
