import React from 'react';
import { MultiverseAgent } from '../types/index';
import '../styles/AgentCard.css';

interface Props {
  data: MultiverseAgent;
}

const ContractMultiverse: React.FC<Props> = ({ data }) => {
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
          <h2 className="agent-title">🌌 {data.agent_name}</h2>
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
          <div className="metric-label">Overall Safety</div>
          <div className="metric-value large">{agentData.overall_safety}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Scenarios Explored</div>
          <div className="metric-value">{agentData.total_scenarios_explored}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Dangerous States</div>
          <div className="metric-value danger">{agentData.dangerous_states_found}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Max Risk Score</div>
          <div className="metric-value">{agentData.max_risk_score}</div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Contract: {agentData.contract_address}</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Safe States</span>
            <span className="stat-value success">{agentData.safe_states}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Dangerous States</span>
            <span className="stat-value danger">{agentData.dangerous_states_found}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Uncertain States</span>
            <span className="stat-value">{agentData.uncertain_states}</span>
          </div>
        </div>
      </div>

      {agentData.dangerous_scenarios && agentData.dangerous_scenarios.length > 0 && (
        <div className="section">
          <h3 className="section-title">Dangerous Scenarios</h3>
          <div className="scenarios-list">
            {agentData.dangerous_scenarios.map((scenario: any, index: number) => (
              <div key={index} className="scenario-card">
                <div className="scenario-header">
                  <span className="scenario-id">{scenario.scenario_id}</span>
                  <span
                    className="scenario-risk-badge"
                    style={{ backgroundColor: getRiskColor(scenario.risk_level) }}
                  >
                    {scenario.risk_level} ({scenario.risk_score})
                  </span>
                </div>
                <div className="scenario-horizon">
                  Horizon: {scenario.horizon_ticks} ticks
                </div>
                <div className="scenario-trigger">
                  <strong>Trigger:</strong> {scenario.trigger_condition}
                </div>
                <div className="scenario-outcome">
                  <strong>Outcome:</strong> {scenario.outcome}
                </div>
                <div className="scenario-impact">
                  <strong>Impact:</strong> {scenario.impact}
                </div>
                <div className="scenario-probability">
                  Probability: {(scenario.probability * 100).toFixed(0)}%
                </div>
                {scenario.recommended_fix && (
                  <div className="scenario-fix">
                    <strong>Fix:</strong> {scenario.recommended_fix}
                  </div>
                )}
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

      {agentData.recommendations && agentData.recommendations.length > 0 && (
        <div className="section">
          <h3 className="section-title">Recommendations</h3>
          <ul className="recommendations-list">
            {agentData.recommendations.map((rec, index) => (
              <li key={index} className="recommendation-item">
                {rec}
              </li>
            ))}
          </ul>
        </div>
      )}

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

export default ContractMultiverse;
