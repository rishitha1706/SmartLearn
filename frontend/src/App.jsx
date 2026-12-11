
import { useState } from 'react'
import axios from 'axios'
import './App.css'
import StudentDashboard from './StudentDashboard'

const subjects = [
  {
    name: 'Mathematics',
    icon: '🔢',
    color: 'purple',
    description: 'Numbers, calculations and fun challenges',
    tags: ['Tables', 'Arithmetic', 'Logic']
  },
  {
    name: 'English',
    icon: '🌍',
    color: 'blue',
    description: 'Vocabulary, grammar and reading',
    tags: ['Vocabulary', 'Grammar', 'Reading']
  },
  {
    name: 'General Knowledge',
    icon: '🧠',
    color: 'orange',
    description: 'Discover amazing things around you',
    tags: ['Science', 'Nature', 'World']
  },
  {
    name: 'Social Science',
    icon: '🏛️',
    color: 'teal',
    description: 'History, geography and society',
    tags: ['History', 'Geography', 'Culture']
  },
]

function App() {
  const [authMode, setAuthMode] = useState(null)
  const [userRole, setUserRole] = useState('STUDENT')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('smartlearnUser')
      return savedUser ? JSON.parse(savedUser) : null
    } catch {
      return null
    }
  })

  const handleAuthSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setMessageType('')

    const form = e.currentTarget
    const formData = new FormData(form)

    const email = formData.get('email').trim()
    const password = formData.get('password')

    if (authMode === 'signup') {

      const confirmPassword = formData.get('confirmPassword')

      if (password !== confirmPassword) {
        setMessage('Passwords do not match!')
        setMessageType('error')
        return
      }

      const requestData = {
        fullName: formData.get('fullName').trim(),
        email,
        password,
        role: userRole
      }

      try {
        setLoading(true)

        const response = await axios.post(
          'http://localhost:8081/api/auth/register',
          requestData
        )

        setMessage(response.data.message)
        setMessageType('success')

        form.reset()
        setUserRole('STUDENT')

      } catch (error) {
        setMessage(
          error.response?.data?.message ||
          'Registration failed. Please check your backend connection.'
        )
        setMessageType('error')

      } finally {
        setLoading(false)
      }

    } else {

      try {
        setLoading(true)

        const response = await axios.post(
          'http://localhost:8081/api/auth/login',
          {
            email,
            password
          }
        )

        const { token, fullName, role } = response.data

        const user = {
          fullName,
          email,
          role
        }

        localStorage.setItem('smartlearnToken', token)
        localStorage.setItem(
          'smartlearnUser',
          JSON.stringify(user)
        )

        setLoggedInUser(user)
        setAuthMode(null)
        setMessage('')

      } catch (error) {
        setMessage(
          error.response?.data?.message ||
          'Login failed. Please try again.'
        )
        setMessageType('error')

      } finally {
        setLoading(false)
      }
    }
  }

  // Show the student dashboard after student login
  if (loggedInUser?.role === 'STUDENT') {
    return (
      <StudentDashboard
        user={loggedInUser}
        onLogout={() => {
          localStorage.removeItem('smartlearnToken')
          localStorage.removeItem('smartlearnUser')
          setLoggedInUser(null)
          setAuthMode(null)
        }}
      />
    )
  }

  return (
    <div className="game-page">

      <header className="top-bar">
        <div className="mini-logo">🧠</div>

        <div className="top-items">
          <span>🎓 SmartLearn Academy</span>
          <span>❓ Help</span>
          <span>🏆 0 Points</span>
          <span>⭐ My Learning</span>
        </div>

        <div className="auth-buttons">

          <button
            className="login-btn"
            onClick={() => {
              setAuthMode('login')
              setMessage('')
            }}
          >
            Login
          </button>

          <button
            className="signup-btn"
            onClick={() => {
              setAuthMode('signup')
              setMessage('')
            }}
          >
            Sign Up
          </button>

        </div>
      </header>

      <main>

        <section className="hero">

          <div className="sun">☀️</div>
          <div className="floating float-one">📚</div>
          <div className="floating float-two">✏️</div>
          <div className="floating float-three">⭐</div>
          <div className="floating float-four">🧩</div>

          <div className="hero-heading">
            <div className="school-icon">🏫</div>
            <h1>SmartLearn</h1>
          </div>

          <p className="hero-subtitle">
            Learn, play and discover something amazing every day!
          </p>

          <div className="welcome-label">
            🌈 YOUR LEARNING ADVENTURE STARTS HERE 🌈
          </div>

        </section>

        <section className="subject-section">

          <div className="subject-grid">

            {subjects.map((subject, index) => (
              <article
                className={`game-card ${subject.color}`}
                key={subject.name}
              >

                <div className="card-number">
                  0{index + 1}
                </div>

                <div className="card-icon">
                  {subject.icon}
                </div>

                <h2>{subject.name}</h2>

                <p>{subject.description}</p>

                <div className="tag-list">
                  {subject.tags.map((tag) => (
                    <div className="tag-pill" key={tag}>
                      ✨ {tag}
                    </div>
                  ))}
                </div>

                <button className="play-button">
                  Start Learning <span>→</span>
                </button>

              </article>
            ))}

          </div>

        </section>

        <section className="bottom-message">
          <h2>🌟 Every Day Is a New Adventure!</h2>
          <p>
            Learn new skills, earn stars and become a SmartLearn champion.
          </p>
        </section>

      </main>

      {authMode && (

        <div className="auth-overlay">

          <div className="auth-box">

            <button
              className="close-auth"
              onClick={() => {
                setAuthMode(null)
                setMessage('')
              }}
            >
              ✕
            </button>

            <div className="auth-logo">🎓</div>

            <h2>
              {authMode === 'login'
                ? 'Welcome Back!'
                : 'Join SmartLearn!'}
            </h2>

            <p>
              {authMode === 'login'
                ? 'Login to continue your learning adventure.'
                : 'Create your free learning account.'}
            </p>

            <form onSubmit={handleAuthSubmit}>

              {authMode === 'signup' && (
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  required
                  maxLength="100"
                />
              )}

              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value)}
              >
                <option value="STUDENT">Student</option>
                <option value="PARENT">Parent</option>
                <option value="FACULTY">Faculty</option>
              </select>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                minLength="8"
                required
              />

              {authMode === 'signup' && (
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  minLength="8"
                  required
                />
              )}

              {message && (
                <p
                  className={
                    messageType === 'success'
                      ? 'auth-success'
                      : 'auth-error'
                  }
                  role="status"
                >
                  {message}
                </p>
              )}

              <button
                className="auth-submit"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? 'Please wait...'
                  : authMode === 'login'
                    ? 'Login Now'
                    : 'Create Account'}
              </button>

            </form>

            <div className="auth-switch">

              {authMode === 'login'
                ? "Don't have an account?"
                : 'Already have an account?'}

              <button
                onClick={() => {
                  setAuthMode(
                    authMode === 'login'
                      ? 'signup'
                      : 'login'
                  )
                  setMessage('')
                }}
              >
                {authMode === 'login' ? 'Sign Up' : 'Login'}
              </button>

            </div>

          </div>

        </div>

      )}

      <footer className="game-footer">
        © 2026 SmartLearn · Learning is fun!
      </footer>

    </div>
  )
}

export default App
