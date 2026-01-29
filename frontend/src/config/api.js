// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

export const API_ENDPOINTS = {
	BASE: API_BASE_URL,
	MODELS: `${API_BASE_URL}/models`,
	UPLOAD: `${API_BASE_URL}/upload`,
	ANALYZE: `${API_BASE_URL}/analyze`,
};

export default API_ENDPOINTS;
