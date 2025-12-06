import React, { useState, useEffect } from 'react';
import Sidebar, { AgentType } from './Sidebar';
import EmotionalNetwork from './EmotionalNetwork';
import WhaleBehavior from './WhaleBehavior';
import ShadowWallets from './ShadowWallets';
import ContractMultiverse from './ContractMultiverse';
import Governance from './Governance';
import FuturesImpact from './FuturesImpact';
import { analysisAPI } from '../services/api';
import { AnalysisData } from '../types/index';
import '../styles/Dashboard.css';

const Dashboard: React.FC = () => {
  const [activeAgent, setActiveAgent] = useState<AgentType>('emotional');
  const [data, setData] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await analysisAPI.getAnalysis();
      setData(result);
      setLastUpdate(new Date());
    } catch (err) {
      setError('Failed to fetch analysis data. Please check if the API is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const renderAgentContent = () => {
    if (loading) {
      return (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading analysis data...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3>Error Loading Data</h3>
          <p>{error}</p>
          <button className="retry-button" onClick={fetchData}>
            Retry
          </button>
        </div>
      );
    }

    if (!data) {
      return (
        <div className="empty-container">
          <p>No data available</p>
        </div>
      );
    }

    switch (activeAgent) {
      case 'emotional':
        return <EmotionalNetwork data={data.agent_1_emotional_network} />;
      case 'whale':
        return <WhaleBehavior data={data.agent_2_whale_behavior} />;
      case 'shadow':
        return <ShadowWallets data={data.agent_3_shadow_wallets} />;
      case 'multiverse':
        return <ContractMultiverse data={data.agent_4_multiverse} />;
      case 'governance':
        return <Governance data={data.agent_5_governance} />;
      case 'futures':
        return <FuturesImpact data={data.agent_6_futures_impact} />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard">
      <Sidebar activeAgent={activeAgent} onAgentChange={setActiveAgent} />

      <main className="main-content">
        <header className="dashboard-header">
          <div className="header-info">
            <h1 className="dashboard-title">Multi-Agent Analysis Dashboard</h1>
            {data && (
              <div className="header-meta">
                <span className="analysis-id">Analysis ID: {data.analysis_id}</span>
                <span className="status-badge success">{data.status}</span>
              </div>
            )}
          </div>

          <div className="header-actions">
            {lastUpdate && (
              <span className="last-update">
                Last update: {lastUpdate.toLocaleTimeString()}
              </span>
            )}
            <button className="refresh-button" onClick={fetchData} disabled={loading}>
              {loading ? '↻ Updating...' : '↻ Refresh'}
            </button>
          </div>
        </header>

        <div className="content-wrapper">{renderAgentContent()}</div>
      </main>
    </div>
  );
};

export default Dashboard;
