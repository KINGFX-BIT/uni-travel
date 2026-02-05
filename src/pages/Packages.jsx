import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { packageService } from '../services/api'

function Packages() {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchPackages()
  }, [])

  const fetchPackages = async () => {
    try {
      const response = await packageService.getAll()
      setPackages(response.data)
      setLoading(false)
    } catch (err) {
      setError('Failed to load packages')
      setLoading(false)
    }
  }

  const handleBookNow = (packageId) => {
    navigate(`/booking/${packageId}`)
  }

  if (loading) return <div className="loading">Loading packages...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="container">
      <h1 style={{textAlign: 'center', color: 'white', margin: '2rem 0'}}>
        Our Travel Packages
      </h1>
      <div className="packages-grid">
        {packages.map(pkg => (
          <div key={pkg._id} className="package-card">
            <img 
              src={pkg.image || `https://picsum.photos/400/300?random=${pkg._id}`} 
              alt={pkg.name}
              className="package-image"
            />
            <div className="package-content">
              <h3 className="package-title">{pkg.name}</h3>
              <p className="package-description">{pkg.description}</p>
              <div className="package-details">
                <span className="package-duration">⏱️ {pkg.duration}</span>
                <span className="package-price">${pkg.price}</span>
              </div>
              <div style={{marginTop: '1rem'}}>
                <p style={{fontSize: '0.9rem', color: '#666'}}>
                  📍 {pkg.destination}
                </p>
              </div>
              <button 
                className="btn btn-primary"
                style={{width: '100%', marginTop: '1rem'}}
                onClick={() => handleBookNow(pkg._id)}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Packages
