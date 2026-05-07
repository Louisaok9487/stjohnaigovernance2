/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Registry } from './pages/Registry';
import { IntakeForm } from './pages/IntakeForm';
import { ModelCard } from './pages/ModelCard';
import { Alerts } from './pages/Alerts';
import { CostAnalytics } from './pages/CostAnalytics';
import { PromptLibrary } from './pages/PromptLibrary';
import { Compliance } from './pages/Compliance';
import { AccessPolicies } from './pages/AccessPolicies';
import { AITool } from '@/src/types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTool, setSelectedTool] = useState<AITool | null>(null);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab !== 'registry') {
      setSelectedTool(null);
    }
  };

  const handleSelectTool = (tool: AITool) => {
    setSelectedTool(tool);
    setActiveTab('registry'); // Keep tab selected conceptually, but we will render ModelCard
  };

  const handleBackToRegistry = () => {
    setSelectedTool(null);
  };

  return (
    <Layout activeTab={activeTab === 'registry' && selectedTool ? 'registry' : activeTab} onTabChange={handleTabChange}>
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'intake' && <IntakeForm />}
      {activeTab === 'alerts' && <Alerts />}
      {activeTab === 'rbac' && <AccessPolicies />}
      {activeTab === 'cost' && <CostAnalytics />}
      {activeTab === 'prompts' && <PromptLibrary />}
      {activeTab === 'compliance' && <Compliance />}
      {activeTab === 'registry' && !selectedTool && (
        <Registry onSelectTool={handleSelectTool} />
      )}
      {activeTab === 'registry' && selectedTool && (
        <ModelCard tool={selectedTool} onBack={handleBackToRegistry} />
      )}
    </Layout>
  );
}
