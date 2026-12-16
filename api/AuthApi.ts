import { type APIRequestContext, type APIResponse } from '@playwright/test';
import { ENV } from '../config/env';

export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  login(email: string, password: string): Promise<APIResponse> {
    return this.request.post(`${ENV.apiUrl}/users/login`, {
      data: { email, password },
    });
  }

  /** Logs in and returns only the JWT. Throws if login fails. */
  async getToken(email: string, password: string): Promise<string> {
    const response = await this.login(email, password);
    if (!response.ok()) {
      throw new Error(`Login failed: ${response.status()} ${await response.text()}`);
    }
    const body = (await response.json()) as LoginResponse;
    return body.access_token;
  }

  me(token?: string): Promise<APIResponse> {
    return this.request.get(`${ENV.apiUrl}/users/me`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  }
}
