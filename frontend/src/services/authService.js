import api from './api'

export const authService = {
  async register(email, username, password) {
    const { data } = await api.post('/auth/register', { email, username, password })
    return data
  },

  async login(email, password) {
    const { data } = await api.post('/auth/login', { email, password })
    // Store the token so api.js interceptor can attach it to future requests
    localStorage.setItem('token', data.access_token)
    return data
  },

  logout() {
    localStorage.removeItem('token')
  },

  isLoggedIn() {
    return !!localStorage.getItem('token')
  }
}
