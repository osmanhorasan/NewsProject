import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from "axios";

class ApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string, timeout: number = 10000) {
    this.client = axios.create({
      baseURL,
      timeout,
    });

    // İstek interceptor
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem("token");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Yanıt interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        return response.data;
      },
      (error) => {
        if (error.response && error.response.status === 401) {
          console.warn("Oturumunuz sona erdi. Yeniden giriş yapınız.");
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }
    );
  }

  // GET isteği
  public get<T>(url: string, params?: Record<string, any>, config?: InternalAxiosRequestConfig): Promise<T> {
    return this.client.get(url, { params, ...config });
  }

  // POST isteği
  public post<T>(url: string, data?: any, config?: InternalAxiosRequestConfig): Promise<T> {
    return this.client.post(url, data, { ...config });
  }

  // PUT isteği
  public put<T>(url: string, data?: any, config?: InternalAxiosRequestConfig): Promise<T> {
    return this.client.put(url, data, { ...config });
  }

  // DELETE isteği
  public delete<T>(url: string, config?: InternalAxiosRequestConfig): Promise<T> {
    return this.client.delete(url, { ...config });
  }
}

export default ApiClient;
