import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, NavLink, Route, Routes, Navigate } from 'react-router-dom'
import './styles.css'

const pages = [
  {
    label: 'NASA Eyes Portal',
    path: '/',
    file: '/stitch/nasa_eyes_portal_interstellar_command/code.html',
  },
  {
    label: 'Star Maps',
    path: '/star-maps',
    file: '/stitch/star_maps_celestial_navigation/code.html',
  },
  {
    label: 'Telemetry',
    path: '/telemetry',
    file: '/stitch/telemetry_mission_control_data/code.html',
  },
  {
    label: '3D Solar System',
    path: '/three',
    file: '/stitch/three.js/code.html',
  },
]

function FramePage({ file, title }) {
  return (
    <main className="frame-page">
      <iframe
        title={title}
        src={file}
        className="stitch-frame"
        allow="fullscreen; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </main>
  )
}

function Shell() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="Stellar Horizon Explorer Home">
          <span className="brand-mark">SH</span>
          <span>
            <span className="brand-title">STELLAR HORIZON</span>
            <span className="brand-subtitle">Stitch Preserved React Build</span>
          </span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary navigation">
          {pages.map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              end={page.path === '/'}
            >
              {page.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <Routes>
        {pages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<FramePage file={page.file} title={page.label} />}
          />
        ))}
        <Route path="/nasa-eyes" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  </React.StrictMode>
)
