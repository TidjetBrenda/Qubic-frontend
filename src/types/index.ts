export interface AnalysisData {
  status: string;
  timestamp: string;
  analysis_id: string;
  agent_1_emotional_network: EmotionalNetworkAgent;
  agent_2_whale_behavior: WhaleBehaviorAgent;
  agent_3_shadow_wallets: ShadowWalletsAgent;
  agent_4_multiverse: MultiverseAgent;
  agent_5_governance: GovernanceAgent;
  agent_6_futures_impact: FuturesImpactAgent;
}

export interface EmotionalNetworkAgent {
  agent_name: string;
  status: string;
  data: {
    dominant_emotion: string;
    emotion_score: number;
    emotion_breakdown: {
      panic: number;
      euphoria: number;
      stress: number;
      accumulation: number;
      neutral: number;
    };
    wallets_analyzed: number;
    wallets_in_stress: number;
    wallets_neutral: number;
    wallets_accumulating: number;
    avg_balance_delta_pct: number;
    total_volume_moved: number;
    transaction_velocity: number;
    anomaly_score: number;
    network_pressure: number;
    volatility_index: number;
    whale_activity_detected: boolean;
    risk_level: string;
    interpretation: string;
    alerts: string[];
    history_24h: any[];
  };
}

export interface WhaleBehaviorAgent {
  agent_name: string;
  status: string;
  data: {
    whales_tracked: number;
    overall_sentiment: string;
    risk_score: number;
    whales_accumulating: number;
    whales_distributing: number;
    whales_idle: number;
    patterns_detected: any[];
    total_whale_balance: number;
    balance_change_24h_pct: number;
    avg_transaction_size: number;
    whale_activity_index: number;
    connected_wallets_detected: number;
    suspicious_transfers: number;
    prediction: string;
    confidence: number;
    risk_level: string;
    alerts: string[];
    history_24h: any[];
  };
}

export interface ShadowWalletsAgent {
  agent_name: string;
  status: string;
  data: {
    total_suspicious_wallets: number;
    new_wallets_detected_24h: number;
    high_risk_wallets: number;
    medium_risk_wallets: number;
    network_threat_level: string;
    avg_risk_score: number;
    suspicious_wallets: any[];
    clusters_detected: number;
    largest_cluster_size: number;
    circular_transfers_count: number;
    isolated_suspicious_wallets: number;
    patterns_matched: any[];
    prediction: string;
    confidence: number;
    risk_level: string;
    alerts: string[];
    history_24h: any[];
  };
}

export interface MultiverseAgent {
  agent_name: string;
  status: string;
  data: {
    contract_address: string;
    total_scenarios_explored: number;
    simulation_horizons: number[];
    dangerous_states_found: number;
    safe_states: number;
    uncertain_states: number;
    overall_safety: string;
    max_risk_score: number;
    current_state: any;
    dangerous_scenarios: any[];
    safe_scenarios_count: number;
    safe_scenario_examples: string[];
    simulation_by_horizon: any[];
    prediction: string;
    confidence: number;
    risk_level: string;
    alerts: string[];
    recommendations: string[];
    history_24h: any[];
  };
}

export interface GovernanceAgent {
  agent_name: string;
  status: string;
  data: {
    event_name: string;
    event_type: string;
    vote_start_date: string;
    vote_end_date: string;
    time_until_vote: string;
    predicted_outcome: string;
    confidence: number;
    approval_probability: number;
    rejection_probability: number;
    governance_token: string;
    total_supply: number;
    tokens_in_circulation: number;
    tokens_held_by_whales: number;
    influential_wallets_tracked: number;
    wallets_accumulating_tokens: number;
    wallets_distributing_tokens: number;
    wallets_idle: number;
    token_accumulation_7d: number;
    accumulation_trend: string;
    avg_whale_position_change_pct: number;
    key_whales: any[];
    voting_power_likely_approve: number;
    voting_power_likely_reject: number;
    voting_power_uncertain: number;
    prediction: string;
    risk_level: string;
    alerts: string[];
    history_7d: any[];
  };
}

export interface FuturesImpactAgent {
  agent_name: string;
  status: string;
  data: {
    transaction_type: string;
    wallet_id: string;
    hypothetical_volume: number;
    current_wallet_balance: number;
    transaction_pct_of_balance: number;
    impact_level: string;
    confidence: number;
    price_impact_pct: number;
    network_reaction: string;
    current_market_conditions: any;
    similar_transactions_analyzed: number;
    historical_patterns: any[];
    avg_historical_impact_pct: number;
    predicted_chain_reaction: any;
    smart_contract_effects: any[];
    prediction: string;
    recommended_actions: string[];
    risk_level: string;
    alerts: string[];
    alternative_scenarios: any[];
    history_24h: any[];
  };
}
