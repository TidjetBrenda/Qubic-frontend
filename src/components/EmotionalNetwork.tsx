import React from 'react';
import { EmotionalNetworkAgent } from '../types/index';
import '../styles/AgentCard.css';

interface Props {
  data: EmotionalNetworkAgent;
}

const EmotionalNetwork: React.FC<Props> = ({ data }) => {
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

  const getEmotionColor = (emotion: string) => {
    const colors: { [key: string]: string } = {
      panic: '#ef4444',
      stress: '#f59e0b',
      neutral: '#6b7280',
      accumulation: '#22c55e',
      euphoria: '#3b82f6',
    };
    return colors[emotion.toLowerCase()] || '#6b7280';
  };

  return (
    <div className="agent-container">
      <div className="agent-header">
        <div className="agent-title-section">
          <h2 className="agent-title">🧠 {data.agent_name}</h2>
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
          <div className="metric-label">Dominant Emotion</div>
          <div
            className="metric-value large"
            style={{ color: getEmotionColor(agentData.dominant_emotion) }}
          >
            {agentData.dominant_emotion.toUpperCase()}
          </div>
          <div className="metric-sublabel">Score: {agentData.emotion_score}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Network Pressure</div>
          <div
            className="metric-value"
            style={{ color: agentData.network_pressure < 0 ? '#ef4444' : '#22c55e' }}
          >
            {agentData.network_pressure > 0 ? '+' : ''}
            {agentData.network_pressure}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Volatility Index</div>
          <div className="metric-value">{agentData.volatility_index}%</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Anomaly Score</div>
          <div className="metric-value">{agentData.anomaly_score}</div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Emotion Breakdown</h3>
        <div className="emotion-bars">
          {Object.entries(agentData.emotion_breakdown).map(([emotion, value]) => (
            <div key={emotion} className="emotion-bar-container">
              <div className="emotion-bar-label">
                <span>{emotion}</span>
                <span>{value}%</span>
              </div>
              <div className="emotion-bar-track">
                <div
                  className="emotion-bar-fill"
                  style={{
                    width: `${value}%`,
                    backgroundColor: getEmotionColor(emotion),
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Wallet Analysis</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Total Analyzed</span>
            <span className="stat-value">{agentData.wallets_analyzed}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">In Stress</span>
            <span className="stat-value danger">{agentData.wallets_in_stress}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Neutral</span>
            <span className="stat-value">{agentData.wallets_neutral}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Accumulating</span>
            <span className="stat-value success">{agentData.wallets_accumulating}</span>
          </div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Interpretation</h3>
        <p className="interpretation-text">{agentData.interpretation}</p>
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
    </div>
  );
};

export default EmotionalNetwork;
