import axios from 'axios';
import { Country, Risk, ReportRequest, ReportResponse, ApiResponse } from '../types/api';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Error interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const apiService = {
  // Get all African countries
  getCountries: async (): Promise<Country[]> => {
    try {
      const response = await api.get<Country[]>('/countries/');
      return response.data;
    } catch (error) {
      console.error('Error fetching countries:', error);
      throw error;
    }
  },

  // Get all risk types
  getRisks: async (): Promise<Risk[]> => {
    try {
      const response = await api.get<Risk[]>('/risks/');
      return response.data;
    } catch (error) {
      console.error('Error fetching risks:', error);
      throw error;
    }
  },

  // Generate a risk analysis report
  generateReport: async (reportData: ReportRequest): Promise<ReportResponse> => {
    try {
      const response = await api.post<ReportResponse>('/report/', reportData);
      return response.data;
    } catch (error) {
      console.error('Error generating report:', error);
      throw error;
    }
  },

  // Get all generated reports
  getReports: async (): Promise<ApiResponse<any[]>> => {
    try {
      const response = await api.get<ApiResponse<any[]>>('/reports/');
      return response.data;
    } catch (error) {
      console.error('Error fetching reports:', error);
      throw error;
    }
  },

  // Process voice input (future feature)
  processVoiceInput: async (audioData: any): Promise<ApiResponse<any>> => {
    try {
      const response = await api.post<ApiResponse<any>>('/voice/', audioData);
      return response.data;
    } catch (error) {
      console.error('Error processing voice input:', error);
      throw error;
    }
  },
};

export default apiService;