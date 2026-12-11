
import { useState } from 'react'
import './StudentDashboard.css'

const navigation = [
  { name: 'Dashboard', icon: '🏠' },
  { name: 'My Lessons', icon: '📚' },
  { name: 'AI Tutor', icon: '🤖' },
  { name: 'Achievements', icon: '🏆' },
  { name: 'Mini Games', icon: '🎮' },
  { name: 'Leaderboard', icon: '📊' },
  { name: 'Profile', icon: '👤' },
]

const subjects = [
  { name: 'Mathematics', icon: '🔢', color: 'purple', description: 'Numbers, tables and calculations' },
  { name: 'English', icon: '📖', color: 'blue', description: 'Grammar, vocabulary and stories' },
  { name: 'General Knowledge', icon: '🌍', color: 'green', description: 'Explore the world around you' },
  { name: 'Social Science', icon: '🏛️', color: 'orange', description: 'History, geography and culture' },
]

const missions = [
  { name: 'Math Champion', description: 'Complete 3 mathematics lessons', icon: '🔢', reward: '+150 XP' },
  { name: 'Word Wizard', description: 'Learn 5 new English words', icon: '📚', reward: '+100 XP' },
  { name: 'Knowledge Explorer', description: 'Explore a new GK topic', icon: '🔬', reward: '+120 XP' },
  { name: 'Smart Learner', description: 'Complete one lesson today', icon: '⚡', reward: '+80 XP' },
]

function StudentDashboard({ user, onLogout }) {
  const [activePage, setActivePage] = useState('Dashboard')

  const renderDashboard = () => (
    <>
      <section className="sl-welcome">
        <div className="sl-welcome-left">
          <div className="sl-avatar">🧑‍🎓</div>
          <div>
            <p>Good morning! ☀️</p>
            <h1>Welcome Back, {user.fullName}! 🚀</h1>
            <span>SmartLearn Student</span>

            <div className="sl-chips">
              <span>⚡ Level 1</span>
              <span>🔥 0 Day Streak</span>
              <span>⭐ 0 Points</span>
            </div>
          </div>
        </div>

        <div className="sl-level">
          <div className="sl-level-heading">
            <strong>Level 1 Progress</strong>
            <span>0%</span>
          </div>
          <div className="sl-progress">
            <div style={{ width: '0%' }} />
          </div>
          <small>0 XP / 500 XP</small>

          <div className="sl-daily-goal">
            <strong>🎯 Daily Goal</strong>
            <div className="sl-goal-circles">
              <span>○</span>
              <span>○</span>
              <span>○</span>
            </div>
            <small>0/3 lessons completed</small>
          </div>
        </div>
      </section>

      <section className="sl-stats">
        <div className="sl-stat">
          <span>⭐</span>
          <p>Total Points</p>
          <h2>0</h2>
        </div>
        <div className="sl-stat">
          <span>📚</span>
          <p>Lessons Done</p>
          <h2>0</h2>
        </div>
        <div className="sl-stat">
          <span>💯</span>
          <p>Perfect Scores</p>
          <h2>0</h2>
        </div>
        <div className="sl-stat">
          <span>⏰</span>
          <p>Time Spent</p>
          <h2>0 min</h2>
        </div>
      </section>

      <section className="sl-main-grid">
        <div className="sl-missions">
          <div className="sl-section-heading">
            <h2>🎯 Daily Missions</h2>
            <span>0/4 Done</span>
          </div>

          {missions.map((mission) => (
            <div className="sl-mission" key={mission.name}>
              <div className="sl-mission-icon">{mission.icon}</div>
              <div className="sl-mission-content">
                <div className="sl-mission-top">
                  <strong>{mission.name}</strong>
                  <span>{mission.reward}</span>
                </div>
                <p>{mission.description}</p>
                <div className="sl-mission-bottom">
                  <div className="sl-progress">
                    <div style={{ width: '0%' }} />
                  </div>
                  <small>0/1</small>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="sl-right-column">
          <div className="sl-section-heading">
            <h2>🏆 Top Learners</h2>
            <span>Coming soon</span>
          </div>

          <div className="sl-leaderboard">
            <div className="sl-trophy">🏆</div>
            <h3>Your learning journey starts here!</h3>
            <p>Complete lessons to appear on the leaderboard.</p>
          </div>

          <div className="sl-section-heading sl-badge-heading">
            <h2>🏅 Badges Earned</h2>
            <span>0 earned</span>
          </div>

          <div className="sl-badges">
            {['🌟', '🔢', '📚', '🔥'].map((badge, index) => (
              <div className="sl-badge-card" key={index}>
                <span>{badge}</span>
                <strong>Locked</strong>
                <small>Complete lessons to earn</small>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="sl-subject-section">
        <div className="sl-section-heading">
          <h2>📚 My Subjects</h2>
          <span>4 Subjects</span>
        </div>

        <div className="sl-subject-grid">
          {subjects.map((subject) => (
            <article
              className={`sl-subject-card ${subject.color}`}
              key={subject.name}
            >
              <div className="sl-subject-icon">{subject.icon}</div>
              <h3>{subject.name}</h3>
              <p>{subject.description}</p>
              <button onClick={() => setActivePage('My Lessons')}>
                Explore Lessons →
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  )

  return (
    <div className="sl-layout">
      <aside className="sl-sidebar">
        <div className="sl-brand">
          <div>🚀</div>
          <section>
            <strong>SmartLearn</strong>
            <small>AI Learning Adventure</small>
          </section>
        </div>

        <div className="sl-nav">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={activePage === item.name ? 'active' : ''}
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div className="sl-sidebar-profile">
          <div className="sl-small-avatar">🧑‍🎓</div>
          <div>
            <strong>{user.fullName}</strong>
            <small>⭐ Level 1</small>
          </div>
        </div>
      </aside>

      <main className="sl-main">
        <header className="sl-topbar">
          <h2>{activePage}</h2>
          <div className="sl-top-actions">
            <span>⭐ 0</span>
            <span>🔥 0 days</span>
            <button className="sl-profile-button" onClick={() => setActivePage('Profile')}>
              👤
            </button>
            <button className="sl-logout" onClick={onLogout}>Logout ↗</button>
          </div>
        </header>

        <div className="sl-content">
          {activePage === 'Dashboard' ? renderDashboard() : (
            <section className="sl-placeholder">
              <div>🚀</div>
              <h1>{activePage}</h1>
              <p>This SmartLearn section is coming soon!</p>
              <button onClick={() => setActivePage('Dashboard')}>
                ← Back to Dashboard
              </button>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default StudentDashboard
