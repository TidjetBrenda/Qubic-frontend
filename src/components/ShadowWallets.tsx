import React from 'react';
import { ShadowWalletsAgent } from '../types/index';
import '../styles/AgentCard.css';

interface Props {
  data: ShadowWalletsAgent;
}

const ShadowWallets: React.FC<Props> = ({ data }) => {
  const { data: agentData } = data;

  const getRiskColor = (level: string) => {
    switch (level.toUpperCase()) {
      case 'HIGH':
      case 'CRITICAL':
        return '#ef4444';
      case 'MEDIUM':
        return '#f59e0b';
      case 'LOW':
        return '#22c55e';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="agent-container">
      <div className="agent-header">
        <div className="agent-title-section">
          <h2 className="agent-title">👻 {data.agent_name}</h2>
          <span className={`agent-status ${data.status}`}>{data.status}</span>
        </div>
        <div
          className="risk-badge"
          style={{ backgroundColor: getRiskColor(agentData.network_threat_level) }}
        >
          Threat: {agentData.network_threat_level}
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card highlight">
          <div className="metric-label">Suspicious Wallets</div>
          <div className="metric-value large">{agentData.total_suspicious_wallets}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">New (24h)</div>
          <div className="metric-value danger">{agentData.new_wallets_detected_24h}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">High Risk</div>
          <div className="metric-value danger">{agentData.high_risk_wallets}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Avg Risk Score</div>
          <div className="metric-value">{agentData.avg_risk_score.toFixed(1)}</div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Threat Analysis</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Clusters Detected</span>
            <span className="stat-value danger">{agentData.clusters_detected}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Largest Cluster</span>
            <span className="stat-value">{agentData.largest_cluster_size}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Circular Transfers</span>
            <span className="stat-value danger">
              {agentData.circular_transfers_count}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Isolated Suspicious</span>
            <span className="stat-value">{agentData.isolated_suspicious_wallets}</span>
          </div>
        </div>
      </div>

      {agentData.suspicious_wallets && agentData.suspicious_wallets.length > 0 && (
        <div className="section">
          <h3 className="section-title">Suspicious Wallets</h3>
          <div className="wallets-list">
            {agentData.suspicious_wallets.map((wallet: any, index: number) => (
              <div key={index} className="wallet-card">
                <div className="wallet-header">
                  <span className="wallet-id">{wallet.wallet_id}</span>
                  <span
                    className="wallet-risk-badge"
                    style={{ backgroundColor: getRiskColor(wallet.risk_level) }}
                  >
                    {wallet.risk_level} ({wallet.risk_score})
                  </span>
                </div>
                <div className="wallet-type">{wallet.threat_type}</div>
                <div className="wallet-age">Age: {wallet.age_hours}h</div>
                {wallet.indicators && (
                  <ul className="wallet-indicators">
                    {wallet.indicators.map((indicator: string, idx: number) => (
                      <li key={idx}>{indicator}</li>
                    ))}
                  </ul>
                )}
                <div className="wallet-action">
                  Action: <strong>{wallet.recommended_action}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="section">
        <h3 className="section-title">Prediction</h3>
        <p className="interpretation-text">{agentData.prediction}</p>
        <div className="confidence-bar">
          <span>Confidence: {(agentData.confidence * 100).toFixed(0)}%</span>
        </div>
      </div>

      {agentData.alerts && agentData.alerts.length > 0 && (
        <div className="section">
          <h3 className="section-title">Alerts</h3>
          <div className="alerts-list">
            {agentData.alerts.map((alert, index) => (
              <div key={index} className="alert-item">
                <span className="alert-text">{alert}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShadowWallets;
