import axios from 'axios';
import { AnalysisData } from '../types/index';

const API_BASE_URL = 'http://localhost:8002/api';

export const analysisAPI = {
  getAnalysis: async (): Promise<AnalysisData> => {
    try {
      const response = await axios.get<AnalysisData>(`${API_BASE_URL}/analysis`);
      return response.data;
    } catch (error) {
      console.error('Error fetching analysis data:', error);
      throw error;
    }
  },
};
