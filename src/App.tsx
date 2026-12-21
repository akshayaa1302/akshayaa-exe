import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import PageLayout from './layouts/PageLayout'
import Desktop from './pages/Desktop'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Experience from './pages/Experience'
import Life from './pages/Life'
import Skills from './pages/Skills'
import Resume from './pages/Resume'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center text-forest">
      <p className="font-pixel text-xl">ERROR 404</p>
      <h1 className="mt-4 font-editorial text-6xl">Lost in my little world?</h1>
      <p className="mt-4">This page does not exist yet.</p>
      <Link to="/" className="mt-8 bg-forest px-6 py-3 font-pixel text-cream">Return to Desktop</Link>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Desktop />} />
        <Route element={<PageLayout />}>
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/life" element={<Life />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
