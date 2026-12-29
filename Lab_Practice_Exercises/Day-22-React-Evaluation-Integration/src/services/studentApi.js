import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/students';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function extractErrorMessage(error) {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.response?.status) {
    return `Server returned HTTP ${error.response.status}: ${error.response.statusText || 'Request failed'}`;
  }
  if (error?.code === 'ECONNABORTED') {
    return 'Request timed out while contacting the Spring Boot backend.';
  }
  return `Unable to reach backend at ${API_BASE_URL}. Ensure the Spring Boot server is running with CORS enabled, or toggle "Demo Mode (Mock Data)" above to preview offline.`;
}

export async function getAllStudents() {
  const response = await apiClient.get('');
  return Array.isArray(response.data) ? response.data : [];
}

export async function getStudentById(id) {
  const response = await apiClient.get(`/${id}`);
  return response.data;
}

export async function createStudent(student) {
  const response = await apiClient.post('', student);
  return response.data;
}

export async function updateStudent(id, student) {
  const response = await apiClient.put(`/${id}`, student);
  return response.data;
}

export async function deleteStudent(id) {
  await apiClient.delete(`/${id}`);
}
