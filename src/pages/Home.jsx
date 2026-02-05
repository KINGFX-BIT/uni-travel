import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>✨ Discover Your Next Adventure</h1>
        <p>Explore amazing destinations with our curated travel packages around the world</p>
        <Link to="/packages">
          <button className="btn btn-primary" style={{marginTop: '2.5rem'}}>
            🚀 Explore Packages
          </button>
        </Link>
      </div>
      
      <div className="container">
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)', 
          backdropFilter: 'blur(20px)',
          padding: '4rem', 
          borderRadius: '30px', 
          marginTop: '2rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
          border: '1px solid rgba(255, 255, 255, 0.3)'
        }}>
          <h2 style={{
            textAlign: 'center', 
            marginBottom: '3rem', 
            fontSize: '2.5rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>✨ Why Choose Us?</h2>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem'}}>
            <div style={{
              textAlign: 'center', 
              padding: '2rem',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
              borderRadius: '20px',
              transition: 'transform 0.3s',
              cursor: 'pointer'
            }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{fontSize: '4rem', marginBottom: '1rem'}}>✈️</div>
              <h3 style={{color: '#667eea', marginBottom: '0.5rem'}}>Best Destinations</h3>
              <p style={{color: '#666'}}>Handpicked locations worldwide</p>
            </div>
            <div style={{
              textAlign: 'center', 
              padding: '2rem',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
              borderRadius: '20px',
              transition: 'transform 0.3s',
              cursor: 'pointer'
            }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{fontSize: '4rem', marginBottom: '1rem'}}>💰</div>
              <h3 style={{color: '#667eea', marginBottom: '0.5rem'}}>Best Prices</h3>
              <p style={{color: '#666'}}>Affordable packages for everyone</p>
            </div>
            <div style={{
              textAlign: 'center', 
              padding: '2rem',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
              borderRadius: '20px',
              transition: 'transform 0.3s',
              cursor: 'pointer'
            }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{fontSize: '4rem', marginBottom: '1rem'}}>🛡️</div>
              <h3 style={{color: '#667eea', marginBottom: '0.5rem'}}>Secure Payment</h3>
              <p style={{color: '#666'}}>Safe and encrypted transactions</p>
            </div>
            <div style={{
              textAlign: 'center', 
              padding: '2rem',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
              borderRadius: '20px',
              transition: 'transform 0.3s',
              cursor: 'pointer'
            }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{fontSize: '4rem', marginBottom: '1rem'}}>⭐</div>
              <h3 style={{color: '#667eea', marginBottom: '0.5rem'}}>5-Star Service</h3>
              <p style={{color: '#666'}}>24/7 customer support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
