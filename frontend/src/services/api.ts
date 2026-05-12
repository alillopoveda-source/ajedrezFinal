/**
 * Servicio de API
 * Frontend/src/services/api.ts
 */

import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Interceptor de errores
    this.client.interceptors.response.use(
      response => response,
      error => {
        console.error('API Error:', error);
        return Promise.reject(error);
      }
    );
  }

  async createGame(whiteName: string, blackName: string) {
    const response = await this.client.post('/games', {
      whiteName,
      blackName
    });
    return response.data.data;
  }

  async getGameStatus(gameId: string) {
    const response = await this.client.get(`/games/${gameId}`);
    return response.data.data;
  }

  async makeMove(gameId: string, from: string, to: string, playerColor: string, promotion?: string) {
    const response = await this.client.post(`/games/${gameId}/moves`, {
      from,
      to,
      playerColor,
      promotion
    });
    return response.data;
  }

  async analyzePosition(gameId: string) {
    const response = await this.client.post(`/games/${gameId}/analyze`);
    return response.data.data;
  }

  async listGames() {
    const response = await this.client.get('/games');
    return response.data.data;
  }
}

export const apiClient = new ApiClient();
