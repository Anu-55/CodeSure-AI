
import { useState } from 'react'

import {
  LayoutDashboard,
  Code2,
  Sparkles,
  FlaskConical,
  ShieldCheck,
  GraduationCap,
  Layers3,
  TriangleAlert,
  CircleCheck,
  Zap,
  ArrowRight,
  Play,
  Rocket,
  Activity
} from 'lucide-react'

import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Code Analyzer', icon: Code2 },
    { name: 'AI Code Review', icon: Sparkles },
    { name: 'Test Generator', icon: FlaskConical },
    { name: 'Security Checker', icon: ShieldCheck },
    { name: 'Learning Mode', icon: GraduationCap }
  ]

  const stats = [
    {
      title: 'Total Reviews',
      value: '0',
      description: 'Start your first review',
      icon: Layers3,
      style: 'blue'
    },
    {
      title: 'Issues Found',
      value: '0',
      description: 'Keep your code clean',
      icon: TriangleAlert,
      style: 'purple'
    },
    {
      title: 'Tests Run',
      value: '0',
      description: 'Run your first test',
      icon: CircleCheck,
      style: 'green'
    }
  ]

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <Code2 size={43} />

          <h2>
            CodeSure <span>AI</span>
          </h2>

          <p>Code Smarter. Build Better.</p>
        </div>

        <nav className="navigation">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? 'active' : ''
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={22} />
                <span>{item.name}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-promo">
          <Rocket size={30} />

          <p>
            Build Better Code
            <br />
            with AI ✨
          </p>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Welcome Section */}
        <section className="welcome-section">

          <div className="welcome-text">

            <p className="welcome-small">
              WELCOME TO
            </p>

            <h1>
              CodeSure <span>AI</span>
            </h1>

            <p className="welcome-description">
              Your AI-powered code review and testing platform.
            </p>

            <div className="neon-line"></div>

          </div>

          {/* Animated AI Robot */}
          <div className="robot-area">

            <div className="robot-glow"></div>

            {/* Floating Code Hologram */}
            <div className="code-hologram">
              <Code2 size={38} />
            </div>

            <svg
              className="robot-illustration"
              viewBox="0 0 300 270"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Futuristic AI coding robot"
            >

              <defs>

                <linearGradient
                  id="robotBody"
                  x1="70"
                  y1="70"
                  x2="240"
                  y2="240"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#F4FCFF" />
                  <stop offset="0.5" stopColor="#8ABBEF" />
                  <stop offset="1" stopColor="#344D83" />
                </linearGradient>

                <linearGradient
                  id="robotFace"
                  x1="90"
                  y1="80"
                  x2="220"
                  y2="170"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#142B54" />
                  <stop offset="1" stopColor="#020C20" />
                </linearGradient>

                <filter id="robotGlow">
                  <feGaussianBlur
                    stdDeviation="5"
                    result="blur"
                  />

                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

              </defs>

              {/* Robot Body */}
              <path
                d="M105 175 Q150 150 200 175 L230 245 Q150 270 75 245 Z"
                fill="url(#robotBody)"
                stroke="#65CFFF"
                strokeWidth="3"
              />

              {/* Chest Display */}
              <rect
                x="125"
                y="195"
                width="65"
                height="40"
                rx="12"
                fill="#09234A"
                stroke="#26DFFF"
                strokeWidth="2"
              />

              <text
                x="157"
                y="221"
                textAnchor="middle"
                fill="#32E8FF"
                fontSize="21"
                fontWeight="bold"
              >
                {'</>'}
              </text>

              {/* Robot Head */}
              <rect
                x="75"
                y="45"
                width="150"
                height="125"
                rx="43"
                fill="url(#robotBody)"
                stroke="#8CE5FF"
                strokeWidth="3"
              />

              {/* Robot Face */}
              <rect
                x="88"
                y="59"
                width="124"
                height="93"
                rx="34"
                fill="url(#robotFace)"
                stroke="#285A96"
                strokeWidth="2"
              />

              {/* Animated Glowing Eyes */}
              <g
                className="robot-eyes"
                filter="url(#robotGlow)"
              >
                <ellipse
                  cx="125"
                  cy="104"
                  rx="10"
                  ry="17"
                  fill="#16E9FF"
                />

                <ellipse
                  cx="177"
                  cy="104"
                  rx="10"
                  ry="17"
                  fill="#16E9FF"
                />
              </g>

              {/* Robot Ears */}
              <circle
                cx="75"
                cy="107"
                r="13"
                fill="#193A68"
                stroke="#38DFFF"
                strokeWidth="3"
              />

              <circle
                cx="225"
                cy="107"
                r="13"
                fill="#193A68"
                stroke="#38DFFF"
                strokeWidth="3"
              />

              {/* Antenna */}
              <path
                d="M150 45 V25"
                stroke="#9DEBFF"
                strokeWidth="6"
              />

              <circle
                cx="150"
                cy="19"
                r="8"
                fill="#20DFFF"
                filter="url(#robotGlow)"
              />

              {/* Robot Arm */}
              <path
                d="M85 185 L55 155 L35 150"
                stroke="url(#robotBody)"
                strokeWidth="20"
                strokeLinecap="round"
              />

              <circle
                cx="35"
                cy="150"
                r="10"
                fill="#BDEAFF"
                stroke="#42DFFF"
                strokeWidth="2"
              />

              {/* Animated Neon Orbit */}
              <ellipse
                className="robot-orbit"
                cx="150"
                cy="220"
                rx="125"
                ry="23"
                stroke="#258FFF"
                strokeWidth="3"
                opacity="0.8"
                transform="rotate(-10 150 220)"
              />

            </svg>

            <p>AI Coding Assistant</p>

          </div>

        </section>

        {/* Statistics */}
        <section className="stats">

          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                className={`stat-card ${stat.style}`}
                key={stat.title}
              >

                <div className="stat-icon">
                  <Icon size={30} />
                </div>

                <div className="stat-information">

                  <h3>{stat.title}</h3>

                  <h2>{stat.value}</h2>

                  <p>{stat.description}</p>

                </div>

                <Activity className="stat-decoration" />

              </div>
            )
          })}

        </section>

        {/* Recent Activity */}
        <section className="activity">

          <div className="activity-header">

            <h2>
              <Zap size={25} />
              Recent Activity
            </h2>

            <button className="view-button">
              View All
              <ArrowRight size={16} />
            </button>

          </div>

          <div className="activity-content">

            <div className="laptop-art">

              <div className="laptop-glow"></div>

              <Code2 size={75} />

              <span>AI CODE ANALYSIS</span>

            </div>

            <div className="activity-message">

              <h3>No code reviews yet.</h3>

              <p>Start your first analysis!</p>

              <button
                className="analyze-button"
                onClick={() => setActivePage('Code Analyzer')}
              >
                <Play size={16} fill="currentColor" />
                Analyze Code
              </button>

            </div>

          </div>

        </section>

        {/* Footer */}
        <footer className="dashboard-footer">

          <span>CodeSure AI</span>

          <span>Intelligent Code. Better Software.</span>

        </footer>

      </main>

    </div>
  )
}

export default App
