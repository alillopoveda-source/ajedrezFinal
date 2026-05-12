/**
 * Tipos para API
 * Frontend/src/types/api.ts
 */

export interface ApiConfig {
  baseURL: string;
  timeout: number;
}

export interface RequestConfig {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  url: string;
  data?: any;
  params?: any;
}
