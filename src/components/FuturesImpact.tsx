import React from 'react';
import { FuturesImpactAgent } from '../types/index';
import '../styles/AgentCard.css';

interface Props {
  data: FuturesImpactAgent;
}

const FuturesImpact: React.FC<Props> = ({ data }) => {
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
          <h2 className="agent-title">📊 {data.agent_name}</h2>
          <span className={`agent-status ${data.status}`}>{data.status}</span>
        </div>
        <div
          className="risk-badge"
          style={{ backgroundColor: getRiskColor(agentData.impact_level) }}
        >
          Impact: {agentData.impact_level}
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card highlight">
          <div className="metric-label">Price Impact</div>
          <div className="metric-value large danger">
            {agentData.price_impact_pct > 0 ? '+' : ''}
            {agentData.price_impact_pct}%
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Transaction Type</div>
          <div className="metric-value">{agentData.transaction_type}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Volume</div>
          <div className="metric-value">
            {(agentData.hypothetical_volume / 1000000).toFixed(2)}M
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Confidence</div>
          <div className="metric-value">{(agentData.confidence * 100).toFixed(0)}%</div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Transaction Details</h3>
        <div className="metrics-list">
          <div className="metric-row">
            <span className="metric-row-label">Wallet ID</span>
            <span className="metric-row-value">{agentData.wallet_id}</span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">Wallet Balance</span>
            <span className="metric-row-value">
              {(agentData.current_wallet_balance / 1000000).toFixed(2)}M
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">% of Balance</span>
            <span className="metric-row-value">
              {agentData.transaction_pct_of_balance}%
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-row-label">Network Reaction</span>
            <span className="metric-row-value danger">
              {agentData.network_reaction}
            </span>
          </div>
        </div>
      </div>

      {agentData.predicted_chain_reaction && (
        <div className="section">
          <h3 className="section-title">Predicted Chain Reaction</h3>
          <div className="chain-reaction">
            {agentData.predicted_chain_reaction.phase_1_immediate && (
              <div className="phase-card">
                <div className="phase-title">Phase 1: Immediate</div>
                <div className="phase-time">
                  {agentData.predicted_chain_reaction.phase_1_immediate.time}
                </div>
                <div className="phase-impact danger">
                  {agentData.predicted_chain_reaction.phase_1_immediate.price_drop_pct}
                  %
                </div>
              </div>
            )}
            {agentData.predicted_chain_reaction.phase_2_cascade && (
              <div className="phase-card">
                <div className="phase-title">Phase 2: Cascade</div>
                <div className="phase-time">
                  {agentData.predicted_chain_reaction.phase_2_cascade.time}
                </div>
                <div className="phase-impact danger">
                  {
                    agentData.predicted_chain_reaction.phase_2_cascade
                      .total_price_drop_pct
                  }
                  %
                </div>
              </div>
            )}
            {agentData.predicted_chain_reaction.phase_3_stabilization && (
              <div className="phase-card">
                <div className="phase-title">Phase 3: Stabilization</div>
                <div className="phase-time">
                  {agentData.predicted_chain_reaction.phase_3_stabilization.time}
                </div>
                <div className="phase-impact danger">
                  {
                    agentData.predicted_chain_reaction.phase_3_stabilization
                      .total_price_drop_pct
                  }
                  %
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="section">
        <h3 className="section-title">Prediction</h3>
        <p className="interpretation-text">{agentData.prediction}</p>
      </div>

      {agentData.recommended_actions && agentData.recommended_actions.length > 0 && (
        <div className="section">
          <h3 className="section-title">Recommended Actions</h3>
          <ul className="recommendations-list">
            {agentData.recommended_actions.map((action, index) => (
              <li key={index} className="recommendation-item">
                {action}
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

      {agentData.alternative_scenarios &&
        agentData.alternative_scenarios.length > 0 && (
          <div className="section">
            <h3 className="section-title">Alternative Scenarios</h3>
            <div className="scenarios-list">
              {agentData.alternative_scenarios.map((scenario: any, index: number) => (
                <div
                  key={index}
                  className={`scenario-card ${scenario.recommended ? 'recommended' : ''}`}
                >
                  <div className="scenario-name">{scenario.scenario}</div>
                  <div className="scenario-impact">
                    Impact: {scenario.price_impact_pct}%
                  </div>
                  <div className="scenario-probability">
                    Panic Probability: {(scenario.panic_probability * 100).toFixed(0)}%
                  </div>
                  {scenario.recommended && (
                    <span className="recommended-badge">Recommended</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
    </div>
  );
};

export default FuturesImpact;
