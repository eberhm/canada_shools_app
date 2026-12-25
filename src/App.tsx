import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, type ComponentType } from 'react'
import MapPage from './pages/MapPage'
import SchoolsPage from './pages/SchoolsPage'
import SchoolPage from './pages/SchoolPage'
import ComparePage from './pages/ComparePage'
import AreaPage from './pages/AreaPage'
import { LensProvider, useLens } from './lens'
import { AreaIcon, CompareIcon, MapIcon, SchoolIcon } from './components/Icons'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const TABS: { to: string; label: string; Icon: ComponentType<{ filled?: boolean }>; end?: boolean }[] = [
  { to: '/', label: 'Map', Icon: MapIcon, end: true },
  { to: '/schools', label: 'Schools', Icon: SchoolIcon },
  { to: '/compare', label: 'Compare', Icon: CompareIcon },
  { to: '/area', label: 'Area', Icon: AreaIcon },
]

function TabBar() {
  const { compare } = useLens()
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map(({ to, label, Icon, end }) => (
        <NavLink key={to} to={to} end={end} className="tab">
          {({ isActive }) => (
            <>
              <span className="tab-icon">
                <Icon filled={isActive} />
                {to === '/compare' && compare.length > 0 && <span className="tab-badge">{compare.length}</span>}
              </span>
              <span className="tab-label">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <main className="app" key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<MapPage />} />
        <Route path="/schools" element={<SchoolsPage />} />
        <Route path="/schools/:id" element={<SchoolPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/area" element={<AreaPage />} />
        <Route path="*" element={<SchoolsPage />} />
      </Routes>
    </main>
  )
}

export default function App() {
  return (
    <HashRouter>
      <LensProvider>
        <ScrollToTop />
        <AnimatedRoutes />
        <TabBar />
      </LensProvider>
    </HashRouter>
  )
}
