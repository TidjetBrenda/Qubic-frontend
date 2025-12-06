import React from 'react';
import { WhaleBehaviorAgent } from '../types/index';
import '../styles/AgentCard.css';

interface Props {
  data: WhaleBehaviorAgent;
}

const WhaleBehavior: React.FC<Props> = ({ data }) => {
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

  const getSentimentColor = (sentiment: string) => {
    return sentiment.toLowerCase() === 'bearish' ? '#ef4444' : '#22c55e';
  };

  return (
    <div className="agent-container">
      <div className="agent-header">
        <div className="agent-title-section">
          <h2 className="agent-title">🐋 {data.agent_name}</h2>
          <span className={`agent-status ${data.status}`}>{data.status}</span>
        </div>
        <div
          className="risk-badge"
          style={{ backgroundColor: getRiskColor(agentData.risk_level) }}
        >
          Risk: {agentData.risk_level}
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card highlight">
          <div className="metric-label">Overall Sentiment</div>
          <div
            className="metric-value large"
            style={{ color: getSentimentColor(agentData.overall_sentiment) }}
          >
            {agentData.overall_sentiment.toUpperCase()}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Risk Score</div>
          <div className="metric-value">{agentData.risk_score}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Whales Tracked</div>
          <div className="metric-value">{agentData.whales_tracked}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Confidence</div>
          <div className="metric-value">{(agentData.confidence * 100).toFixed(0)}%</div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Whale Activity Distribution</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Accumulating</span>
            <span className="stat-value success">{agentData.whales_accumulating}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Distributing</span>
            <span className="stat-value danger">{agentData.whales_distributing}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Idle</span>
            <span className="stat-value">{agentData.whales_idle}</span>
          </div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Key Metrics</h3>
        <div className="metrics-list">
          <div className="metric-row">
            <span className="metric-row-label">Total Whale Balance</span>
            <span className="metric-row-value">
              {(agentData.total_whale_balance / 1000000).toFixed(2)}M
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">Balance Change (24h)</span>
            <span
              className="metric-row-value"
              style={{
                color: agentData.balance_change_24h_pct < 0 ? '#ef4444' : '#22c55e',
              }}
            >
              {agentData.balance_change_24h_pct > 0 ? '+' : ''}
              {agentData.balance_change_24h_pct}%
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">Avg Transaction Size</span>
            <span className="metric-row-value">
              {(agentData.avg_transaction_size / 1000000).toFixed(2)}M
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">Activity Index</span>
            <span className="metric-row-value">{agentData.whale_activity_index}</span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">Connected Wallets</span>
            <span className="metric-row-value">
              {agentData.connected_wallets_detected}
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">Suspicious Transfers</span>
            <span className="metric-row-value danger">
              {agentData.suspicious_transfers}
            </span>
          </div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Prediction</h3>
        <p className="interpretation-text">{agentData.prediction}</p>
      </div>

      {agentData.alerts && agentData.alerts.length > 0 && (
        <div className="section">
          <h3 className="section-title">Alerts</h3>
          <div className="alerts-list">
            {agentData.alerts.map((alert, index) => (
              <div key={index} className="alert-item">
                <span className="alert-icon">⚠️</span>
                <span className="alert-text">{alert}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {agentData.patterns_detected && agentData.patterns_detected.length > 0 && (
        <div className="section">
          <h3 className="section-title">Detected Patterns</h3>
          <div className="patterns-list">
            {agentData.patterns_detected.map((pattern: any, index: number) => (
              <div key={index} className="pattern-card">
                <div className="pattern-header">
                  <span className="pattern-whale">{pattern.whale_id}</span>
                  <span className="pattern-stage">{pattern.pattern_stage}</span>
                </div>
                <div className="pattern-name">{pattern.current_pattern}</div>
                {pattern.estimated_time_to_action && (
                  <div className="pattern-time">
                    ETA: {pattern.estimated_time_to_action}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WhaleBehavior;
