const apiBaseUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  projects: `${apiBaseUrl}/api/projects`,
  skills: `${apiBaseUrl}/api/skills`,
  about: `${apiBaseUrl}/api/about`,
  contact: `${apiBaseUrl}/api/contact`
};

export default apiBaseUrl;
