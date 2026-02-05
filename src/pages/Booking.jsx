import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import PaymentForm from '../components/PaymentForm'
import { packageService, bookingService } from '../services/api'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_51QcvZFRqfB5GR7MHC8z1234567890')

function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    numberOfTravelers: 1,
    travelDate: '',
    specialRequests: ''
  })
  const [showPayment, setShowPayment] = useState(false)
  const [bookingId, setBookingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (id) {
      fetchPackage()
    }
  }, [id])

  const fetchPackage = async () => {
    try {
      const response = await packageService.getById(id)
      setSelectedPackage(response.data)
    } catch (err) {
      setError('Failed to load package details')
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const bookingData = {
        ...formData,
        packageId: id,
        totalAmount: calculateTotal()
      }

      const response = await bookingService.create(bookingData)
      setBookingId(response.data._id)
      setShowPayment(true)
      setLoading(false)
    } catch (err) {
      setError('Failed to create booking. Please try again.')
      setLoading(false)
    }
  }

  const calculateTotal = () => {
    if (!selectedPackage) return 0
    return selectedPackage.price * formData.numberOfTravelers
  }

  const handlePaymentSuccess = () => {
    alert('Booking confirmed! Check your email for details.')
    navigate('/packages')
  }

  if (!selectedPackage && id) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="container">
      <div className="booking-form">
        <h2 style={{marginBottom: '1.5rem', color: '#333'}}>
          {showPayment ? 'Complete Payment' : 'Book Your Trip'}
        </h2>

        {error && <div className="error">{error}</div>}

        {!showPayment ? (
          <form onSubmit={handleSubmit}>
            {selectedPackage && (
              <div className="booking-summary">
                <h3>{selectedPackage.name}</h3>
                <p>{selectedPackage.destination} - {selectedPackage.duration}</p>
              </div>
            )}

            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Number of Travelers *</label>
              <input
                type="number"
                name="numberOfTravelers"
                min="1"
                max="10"
                value={formData.numberOfTravelers}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Travel Date *</label>
              <input
                type="date"
                name="travelDate"
                value={formData.travelDate}
                onChange={handleInputChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label>Special Requests</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleInputChange}
                rows="4"
              />
            </div>

            {selectedPackage && (
              <div className="booking-summary">
                <div className="summary-row">
                  <span>Package Price:</span>
                  <span>${selectedPackage.price}</span>
                </div>
                <div className="summary-row">
                  <span>Number of Travelers:</span>
                  <span>{formData.numberOfTravelers}</span>
                </div>
                <div className="summary-row total">
                  <span>Total Amount:</span>
                  <span>${calculateTotal()}</span>
                </div>
              </div>
            )}

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{width: '100%'}}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Proceed to Payment'}
            </button>
          </form>
        ) : (
          <Elements stripe={stripePromise}>
            <PaymentForm
              amount={calculateTotal()}
              bookingId={bookingId}
              onSuccess={handlePaymentSuccess}
            />
          </Elements>
        )}
      </div>
    </div>
  )
}

export default Booking
