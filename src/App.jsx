import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    attendanceType: 'in-person'
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    console.log('Registration Data:', formData)
  }

  if (submitted) {
    return (
      <div className="container">
        <div className="success-message">
          <h1>Registration Successful!</h1>
          <p>Thank you for registering for SHILOH 2025 - BREAKING NEW GROUND</p>
          <p>We look forward to seeing you at the event.</p>
          <button onClick={() => setSubmitted(false)} className="btn-secondary">
            Register Another Person
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="header">
        <div className="logo-container">
          <img src="/logo.jpeg" alt="Winners Chapel International Barrie" className="logo" />
        </div>
        <h1>SHILOH 2025</h1>
        <h2>BREAKING NEW GROUND</h2>
        <p className="event-info">Join us for this powerful event</p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-group">
          <label htmlFor="firstName">First Name *</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last Name *</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="attendanceType">Attendance Type *</label>
          <select
            id="attendanceType"
            name="attendanceType"
            value={formData.attendanceType}
            onChange={handleChange}
            required
          >
            <option value="in-person">In-Person</option>
            <option value="online">Online</option>
          </select>
        </div>

        <button type="submit" className="btn-primary">
          Register Now
        </button>
      </form>
    </div>
  )
}

export default App
