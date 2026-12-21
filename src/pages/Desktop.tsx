import { Link } from 'react-router-dom'
import { Monitor, ArrowUpRight } from 'lucide-react'
import { navigation } from '../data/navigation'

// Temporary homepage to test the design system before the retro desktop phase.
export default function Desktop() {
  return (
    <main className="min-h-screen bg-cream px-6 py-12 text-forest sm:py-20">
      <div className="mx-auto max-w-5xl">
        <section className="mb-12">
          <div className="mb-6 flex items-center gap-3 font-pixel text-sm">
            <Monitor size={20} aria-hidden="true" /> SYSTEM ONLINE
          </div>
          <h1 className="font-editorial text-[clamp(2.8rem,10vw,8rem)] leading-none">akshayaa.exe</h1>
          <p className="mt-5 font-handwritten text-3xl sm:text-4xl">A little world of my own.</p>
          <p className="mt-6 max-w-lg text-sm leading-relaxed sm:text-base">
            Hi, I'm Akshayaa! A final-year Information Technology student at Singapore Polytechnic,
            exploring the little intersections between technology, creativity and life.
          </p>
        </section>

        <nav aria-label="Portfolio shortcuts" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.path} to={item.path}
                className="group border border-sage bg-white/20 p-6 transition-colors hover:bg-sage/25">
                <div className="mb-5 flex items-center justify-between">
                  <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                  <ArrowUpRight size={18} aria-hidden="true" className="transition-transform group-hover:-translate-y-1" />
                </div>
                <h2 className="font-editorial text-3xl font-semibold">{item.label}</h2>
                <p className="mt-2 text-sm">{item.description}</p>
              </Link>
            )
          })}
        </nav>
      </div>
    </main>
  )
}
