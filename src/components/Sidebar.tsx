import React from 'react';
import '../styles/Sidebar.css';

export type AgentType =
  | 'emotional'
  | 'whale'
  | 'shadow'
  | 'multiverse'
  | 'governance'
  | 'futures';

interface SidebarProps {
  activeAgent: AgentType;
  onAgentChange: (agent: AgentType) => void;
}

const agents = [
  {
    id: 'emotional' as AgentType,
    name: 'Emotional Network',
    icon: '🧠',
    color: '#6366f1',
  },
  {
    id: 'whale' as AgentType,
    name: 'Whale Behavior',
    icon: '🐋',
    color: '#8b5cf6',
  },
  {
    id: 'shadow' as AgentType,
    name: 'Shadow Wallets',
    icon: '👻',
    color: '#ec4899',
  },
  {
    id: 'multiverse' as AgentType,
    name: 'Contract Multiverse',
    icon: '🌌',
    color: '#14b8a6',
  },
  {
    id: 'governance' as AgentType,
    name: 'Governance',
    icon: '🏛️',
    color: '#f59e0b',
  },
  {
    id: 'futures' as AgentType,
    name: 'Futures Impact',
    icon: '📊',
    color: '#ef4444',
  },
];

const Sidebar: React.FC<SidebarProps> = ({ activeAgent, onAgentChange }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">
          <span className="title-icon">🤖</span>
          AI Agents
        </h1>
        <p className="sidebar-subtitle">Multi-Agent Analysis Dashboard</p>
      </div>

      <nav className="sidebar-nav">
        {agents.map((agent) => (
          <button
            key={agent.id}
            className={`nav-item ${activeAgent === agent.id ? 'active' : ''}`}
            onClick={() => onAgentChange(agent.id)}
            style={
              {
                '--agent-color': agent.color,
              } as React.CSSProperties
            }
          >
            <span className="nav-icon">{agent.icon}</span>
            <span className="nav-name">{agent.name}</span>
            {activeAgent === agent.id && <span className="nav-indicator"></span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="status-indicator">
          <span className="status-dot"></span>
          <span className="status-text">System Active</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
