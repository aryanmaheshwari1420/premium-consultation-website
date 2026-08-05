/**
 * API Client
 * Centralized HTTP client for making API requests
 */

import { APIResponse } from '@/lib/types';

interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean>;
  timeout?: number;
}

class APIClient {
  private baseURL: string;

  constructor(baseURL: string = process.env.NEXT_PUBLIC_API_URL || '') {
    this.baseURL = baseURL;
  }

  /**
   * Build URL with query parameters
   */
  private buildURL(endpoint: string, params?: Record<string, string | number | boolean>): string {
    const url = new URL(`${this.baseURL}${endpoint}`, typeof window !== 'undefined' ? window.location.origin : 'http://localhost');

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, String(value));
      });
    }

    return url.toString();
  }

  /**
   * Handle timeout
   */
  private async withTimeout<T>(
    promise: Promise<T>,
    ms: number = 30000
  ): Promise<T> {
    return Promise.race([
      promise,
      new Promise<T>((_, reject) =>
        setTimeout(() => reject(new Error('Request timeout')), ms)
      ),
    ]);
  }

  /**
   * Make GET request
   */
  async get<T = unknown>(
    endpoint: string,
    options?: RequestOptions
  ): Promise<APIResponse<T>> {
    try {
      const url = this.buildURL(endpoint, options?.params);

      const response = await this.withTimeout(
        fetch(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
          ...options,
        }),
        options?.timeout
      );

      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Make POST request
   */
  async post<T = unknown>(
    endpoint: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<APIResponse<T>> {
    try {
      const url = this.buildURL(endpoint);

      const response = await this.withTimeout(
        fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
          body: data ? JSON.stringify(data) : undefined,
          ...options,
        }),
        options?.timeout
      );

      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Make PUT request
   */
  async put<T = unknown>(
    endpoint: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<APIResponse<T>> {
    try {
      const url = this.buildURL(endpoint);

      const response = await this.withTimeout(
        fetch(url, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
          body: data ? JSON.stringify(data) : undefined,
          ...options,
        }),
        options?.timeout
      );

      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Make DELETE request
   */
  async delete<T = unknown>(
    endpoint: string,
    options?: RequestOptions
  ): Promise<APIResponse<T>> {
    try {
      const url = this.buildURL(endpoint, options?.params);

      const response = await this.withTimeout(
        fetch(url, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
          ...options,
        }),
        options?.timeout
      );

      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Handle successful response
   */
  private async handleResponse<T>(response: Response): Promise<APIResponse<T>> {
    const contentType = response.headers.get('content-type');
    let data: unknown;

    if (contentType?.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      throw new Error(
        typeof data === 'object' && data !== null && 'message' in data
          ? (data as { message: string }).message
          : `HTTP ${response.status}`
      );
    }

    return {
      success: true,
      message: 'Request successful',
      data: data as T,
    };
  }

  /**
   * Handle error
   */
  private handleError<T = unknown>(error: unknown): APIResponse<T> {
    const message =
      error instanceof Error ? error.message : 'An unknown error occurred';

    console.error('API Error:', message);

    return {
      success: false,
      message: 'Request failed',
      error: message,
    } as APIResponse<T>;
  }
}

// Export singleton instance
export const apiClient = new APIClient();

// Export class for testing
export default APIClient;
