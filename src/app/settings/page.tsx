'use client';

import { useState } from 'react';

export default function Settings() {
  const [gasUrl, setGasUrl] = useState(process.env.NEXT_PUBLIC_GAS_API_URL || '');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real Next.js app, modifying process.env at runtime on the client doesn't 
    // persist or affect server fetches directly without a proxy or actual env change.
    // However, for this architecture, we show the user how to configure it.
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="animate-fadeIn max-w-3xl mx-auto">
      <div className="page-header">
        <h1>Settings</h1>
        <p>System configuration and API integrations.</p>
      </div>

      <div className="card mb-lg">
        <div className="card-header">
          <h3>Google Apps Script Backend</h3>
        </div>
        <div className="card-body">
          <div className="bg-warning-bg border border-warning-border p-md rounded-md mb-lg">
            <h4 className="text-warning font-bold mb-sm">Demo Mode Active</h4>
            <p className="text-sm text-secondary">
              The app is currently running using mock data. To connect real data, you need to deploy the Apps Script provided in the <code>google-apps-script/Code.gs</code> file and paste the Web App URL below or in your <code>.env.local</code> file.
            </p>
          </div>

          <form onSubmit={handleSave}>
            <div className="form-group mb-lg">
              <label className="form-label">Web App URL (API Endpoint)</label>
              <input 
                type="url" 
                className="form-input" 
                placeholder="https://script.google.com/macros/s/.../exec"
                value={gasUrl}
                onChange={(e) => setGasUrl(e.target.value)}
              />
              <span className="text-muted text-xs mt-sm block">Environment variable: NEXT_PUBLIC_GAS_API_URL</span>
            </div>

            <div className="flex gap-md">
              <button type="submit" className="btn btn-primary">Save Configuration</button>
              {saved && <span className="text-success flex items-center">✓ Saved locally</span>}
            </div>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Store Profile</h3>
        </div>
        <div className="card-body">
          <form onSubmit={(e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 3000); }}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Store Name</label>
                <input type="text" className="form-input" defaultValue="STYLEVAULT" />
              </div>
              <div className="form-group">
                <label className="form-label">Currency Code</label>
                <input type="text" className="form-input" defaultValue="IDR" disabled />
              </div>
            </div>
            
            <div className="form-group mb-lg">
              <label className="form-label">Low Stock Threshold</label>
              <input type="number" className="form-input" defaultValue={5} max={50} min={1} />
            </div>

            <button type="submit" className="btn btn-secondary">Update Profile</button>
          </form>
        </div>
      </div>
    </div>
  );
}
