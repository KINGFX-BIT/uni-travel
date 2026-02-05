import { useState } from 'react'
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { paymentService } from '../services/api'

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#424770',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#9e2146',
    },
  },
}

function PaymentForm({ amount, bookingId, onSuccess }) {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Create payment intent
      const { data } = await paymentService.createIntent(amount)

      // Confirm payment
      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      })

      if (result.error) {
        setError(result.error.message)
        setLoading(false)
      } else {
        // Payment successful
        await paymentService.confirmPayment({
          bookingId,
          paymentIntentId: result.paymentIntent.id,
        })
        
        setSuccess(true)
        setLoading(false)
        
        setTimeout(() => {
          onSuccess()
        }, 2000)
      }
    } catch (err) {
      setError('Payment failed. Please try again.')
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="success">
        <h3>✓ Payment Successful!</h3>
        <p>Your booking has been confirmed. Redirecting...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="payment-section">
        <h3 style={{marginBottom: '1rem'}}>Payment Details</h3>
        <div style={{marginBottom: '1.5rem'}}>
          <div className="summary-row total">
            <span>Amount to Pay:</span>
            <span>${amount}</span>
          </div>
        </div>

        <div className="form-group">
          <label>Card Information</label>
          <div style={{
            padding: '12px',
            border: '2px solid #e2e8f0',
            borderRadius: '6px',
            background: 'white'
          }}>
            <CardElement options={CARD_ELEMENT_OPTIONS} />
          </div>
        </div>

        {error && <div className="error">{error}</div>}

        <button
          type="submit"
          className="btn btn-success"
          style={{width: '100%', marginTop: '1rem'}}
          disabled={!stripe || loading}
        >
          {loading ? 'Processing...' : `Pay $${amount}`}
        </button>

        <p style={{textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: '#666'}}>
          🔒 Your payment is secure and encrypted
        </p>
      </div>
    </form>
  )
}

export default PaymentForm
