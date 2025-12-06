import React from 'react';
import { GovernanceAgent } from '../types/index';
import '../styles/AgentCard.css';

interface Props {
  data: GovernanceAgent;
}

const Governance: React.FC<Props> = ({ data }) => {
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

  const getOutcomeColor = (outcome: string) => {
    return outcome.toLowerCase() === 'approve' ? '#22c55e' : '#ef4444';
  };

  return (
    <div className="agent-container">
      <div className="agent-header">
        <div className="agent-title-section">
          <h2 className="agent-title">🏛️ {data.agent_name}</h2>
          <span className={`agent-status ${data.status}`}>{data.status}</span>
        </div>
        <div
          className="risk-badge"
          style={{ backgroundColor: getRiskColor(agentData.risk_level) }}
        >
          Risk: {agentData.risk_level}
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Event</h3>
        <div className="event-name">{agentData.event_name}</div>
        <div className="event-type">{agentData.event_type}</div>
        <div className="event-time">Time until vote: {agentData.time_until_vote}</div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card highlight">
          <div className="metric-label">Predicted Outcome</div>
          <div
            className="metric-value large"
            style={{ color: getOutcomeColor(agentData.predicted_outcome) }}
          >
            {agentData.predicted_outcome}
          </div>
          <div className="metric-sublabel">
            Confidence: {(agentData.confidence * 100).toFixed(0)}%
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Approval Probability</div>
          <div className="metric-value success">
            {(agentData.approval_probability * 100).toFixed(0)}%
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Rejection Probability</div>
          <div className="metric-value danger">
            {(agentData.rejection_probability * 100).toFixed(0)}%
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Influential Wallets</div>
          <div className="metric-value">{agentData.influential_wallets_tracked}</div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Voting Power Distribution</h3>
        <div className="voting-power-chart">
          <div className="voting-power-bar">
            <div
              className="voting-power-segment approve"
              style={{ width: `${agentData.voting_power_likely_approve}%` }}
            >
              <span>{agentData.voting_power_likely_approve.toFixed(1)}%</span>
            </div>
            <div
              className="voting-power-segment reject"
              style={{ width: `${agentData.voting_power_likely_reject}%` }}
            >
              <span>{agentData.voting_power_likely_reject.toFixed(1)}%</span>
            </div>
            <div
              className="voting-power-segment uncertain"
              style={{ width: `${agentData.voting_power_uncertain}%` }}
            >
              <span>{agentData.voting_power_uncertain.toFixed(1)}%</span>
            </div>
          </div>
          <div className="voting-power-legend">
            <div className="legend-item">
              <span className="legend-color approve"></span>
              <span>Approve</span>
            </div>
            <div className="legend-item">
              <span className="legend-color reject"></span>
              <span>Reject</span>
            </div>
            <div className="legend-item">
              <span className="legend-color uncertain"></span>
              <span>Uncertain</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Token Metrics</h3>
        <div className="metrics-list">
          <div className="metric-row">
            <span className="metric-row-label">Total Supply</span>
            <span className="metric-row-value">
              {(agentData.total_supply / 1000000000).toFixed(2)}B
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">In Circulation</span>
            <span className="metric-row-value">
              {(agentData.tokens_in_circulation / 1000000000).toFixed(2)}B
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">Held by Whales</span>
            <span className="metric-row-value">
              {(agentData.tokens_held_by_whales / 1000000000).toFixed(2)}B
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">Accumulation (7d)</span>
            <span className="metric-row-value success">
              +{(agentData.token_accumulation_7d / 1000000).toFixed(2)}M
            </span>
          </div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Whale Activity</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Accumulating</span>
            <span className="stat-value success">
              {agentData.wallets_accumulating_tokens}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Distributing</span>
            <span className="stat-value danger">
              {agentData.wallets_distributing_tokens}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Idle</span>
            <span className="stat-value">{agentData.wallets_idle}</span>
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
                <span className="alert-text">{alert}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Governance;
