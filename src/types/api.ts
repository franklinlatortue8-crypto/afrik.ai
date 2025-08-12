export interface Country {
  id: number;
  name: string;
  code: string;
  latitude: number;
  longitude: number;
  population?: number;
  capital?: string;
  created_at: string;
  updated_at: string;
}

export interface Risk {
  id: number;
  name: string;
  category: 'NATURAL' | 'HEALTH' | 'SECURITY' | 'ECONOMIC' | 'POLITICAL' | 'ENVIRONMENTAL';
  category_display: string;
  description: string;
  severity_level: number;
  created_at: string;
  updated_at: string;
}

export interface ReportRequest {
  country: number;
  risks: number[];
  time_objective: number;
}

export interface ReportResponse {
  success: boolean;
  message: string;
  data: {
    id: number;
    country: Country;
    risks: Risk[];
    time_objective: number;
    time_objective_display: string;
    content: string;
    created_at: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: any;
}