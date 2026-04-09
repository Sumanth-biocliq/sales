/**
 * API Fetcher for SWR
 * Centralized axios instance for all data fetching
 * Design: Clinical Clarity - consistent error handling and logging
 */

import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050";

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor for logging
axiosInstance.interceptors.request.use((config) => {
  console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

// Add response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error(`[API Error] ${error.config?.url}`, error.message);
    return Promise.reject(error);
  }
);

/**
 * Fetcher function for SWR
 * @param url - API endpoint
 * @returns Promise with response data
 */
export const fetcher = (url: string) =>
  axiosInstance.get(url).then((res) => res.data);

/**
 * POST request helper
 * @param url - API endpoint
 * @param data - Request payload
 * @returns Promise with response data
 */
export const postData = (url: string, data: any) =>
  axiosInstance.post(url, data).then((res) => res.data);

/**
 * PUT request helper
 * @param url - API endpoint
 * @param data - Request payload
 * @returns Promise with response data
 */
export const putData = (url: string, data: any) =>
  axiosInstance.put(url, data).then((res) => res.data);

/**
 * DELETE request helper
 * @param url - API endpoint
 * @returns Promise with response data
 */
export const deleteData = (url: string) =>
  axiosInstance.delete(url).then((res) => res.data);

export default axiosInstance;
