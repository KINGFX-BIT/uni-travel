import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const packageService = {
  getAll: () => api.get('/packages'),
  getById: (id) => api.get(`/packages/${id}`)
}

export const bookingService = {
  create: (bookingData) => api.post('/bookings', bookingData),
  getById: (id) => api.get(`/bookings/${id}`)
}

export const paymentService = {
  createIntent: (amount) => api.post('/payment/create-intent', { amount }),
  confirmPayment: (paymentData) => api.post('/payment/confirm', paymentData)
}
