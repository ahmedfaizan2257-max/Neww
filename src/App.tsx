/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AuthProvider, useAuth } from './context/AuthContext';
import { Shell } from './components/layout/Shell';
import { Dashboard } from './components/Dashboard';
import { LeadsList } from './components/LeadsList';
import { AIConversationAgent } from './components/AIConversationAgent';
import { CRMIntegration } from './components/CRMIntegration';
import { useState } from 'react';

function AppContent() {
  const { user, loading, signIn } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-zinc-950 p-6 text-center">
        <h1 className="mb-4 text-4xl font-bold text-white tracking-tighter">NEXUS AI SALES</h1>
        <p className="mb-8 max-w-md text-zinc-400">
          The ultimate AI-powered sales cockpit. Capture leads, score prospects, and automate your CRM.
        </p>
        <button
          onClick={signIn}
          className="rounded-full bg-orange-600 px-8 py-3 font-semibold text-white transition-all hover:bg-orange-500 hover:scale-105 active:scale-95"
        >
          Sign in with Google
        </button>
      </div>
    );
  }

  return (
    <Shell activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'leads' && <LeadsList />}
      {activeTab === 'agent' && <AIConversationAgent />}
      {activeTab === 'crm' && <CRMIntegration />}
    </Shell>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
