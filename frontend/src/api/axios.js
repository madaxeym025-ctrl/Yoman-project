import axios from 'axios'

// Base URL of the Express backend (Backend/index.js listens on port 5000)
export const API_BASE_URL = 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL
})

export default api
