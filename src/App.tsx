import { useMemo, useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Command,
  ExternalLink,
  Gauge,
  Home,
  LayoutDashboard,
  Menu,
  MessageSquare,
  PackageCheck,
  PanelRight,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'

type Page = 'home' | 'admin'

type Project = {
  name: string
  type: string
  status: string
  progress: number
}

const services = [
  'Sites vitrines rapides',
  'Applications React modernes',
  'Automatisations IA',
  'Tableaux de bord admin',
]

const projects: Project[] = [
  { name: 'Portfolio Dakar', type: 'Site vitrine', status: 'En ligne', progress: 100 },
  { name: 'Momo Shop', type: 'E-commerce', status: 'Design', progress: 62 },
  { name: 'Assistant Support', type: 'IA', status: 'Prototype', progress: 38 },
]

const messages = [
  { name: 'Awa Diop', subject: 'Refonte page accueil', time: '09:14' },
  { name: 'Karim Studio', subject: 'Dashboard client', time: '11:32' },
  { name: 'Nafi Digital', subject: 'Connexion IA', time: '14:05' },
]

function Navigation({
  activePage,
  isMenuOpen,
  onNavigate,
  onToggleMenu,
}: {
  activePage: Page
  isMenuOpen: boolean
  onNavigate: (page: Page) => void
  onToggleMenu: () => void
}) {
  const items: { label: string; page: Page; icon: typeof Home }[] = [
    { label: 'Accueil', page: 'home', icon: Home },
    { label: 'Admin', page: 'admin', icon: LayoutDashboard },
  ]

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-[#f7f3ea]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <button
          className="group flex items-center gap-3 text-left"
          onClick={() => onNavigate('home')}
          type="button"
        >
          <span className="grid size-11 place-items-center rounded-lg bg-[#17231f] text-[#f6d36b] shadow-[6px_6px_0_#d8c7a2] transition group-hover:-translate-y-0.5">
            <Command className="size-5" />
          </span>
          <span>
            <span className="block font-display text-2xl font-black tracking-wide text-[#17231f]">MOMO_DEV</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6a4c]">
              Web studio
            </span>
          </span>
        </button>

        <div className="hidden items-center gap-2 rounded-xl border border-stone-200 bg-white/70 p-1 shadow-sm md:flex">
          {items.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.page
            return (
              <button
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${
                  isActive
                    ? 'bg-[#17231f] text-white shadow-sm'
                    : 'text-[#5f5543] hover:bg-[#efe7d7] hover:text-[#17231f]'
                }`}
                key={item.page}
                onClick={() => onNavigate(item.page)}
                type="button"
              >
                <Icon className="size-4" />
                {item.label}
              </button>
            )
          })}
        </div>

        <button
          className="grid size-11 place-items-center rounded-lg border border-stone-200 bg-white text-[#17231f] md:hidden"
          onClick={onToggleMenu}
          type="button"
          title="Menu"
        >
          {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-stone-200 bg-[#f7f3ea] px-5 py-3 md:hidden">
          <div className="grid gap-2">
            {items.map((item) => {
              const Icon = item.icon
              return (
                <button
                  className="flex items-center gap-2 rounded-lg px-3 py-3 text-left font-bold text-[#17231f] hover:bg-white"
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  type="button"
                >
                  <Icon className="size-4" />
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}

function HomePage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <main className="bg-[#f7f3ea] text-[#17231f]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-20 h-px bg-[#17231f]/10" />
        <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-[1.05fr_0.95fr] md:px-8 lg:py-16">
          <div className="relative z-10">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d8c7a2] bg-white/65 px-4 py-2 text-sm font-bold text-[#6e5e3f]">
              <Sparkles className="size-4 text-[#b25b36]" />
              Creation web, interfaces admin et IA
            </p>
            <h1 className="max-w-3xl font-display text-[clamp(3.8rem,10vw,8.8rem)] font-black uppercase leading-[0.82] tracking-normal">
              MOMO
              <span className="block text-[#b25b36]">DEV</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#514837] md:text-xl">
              Une page d'accueil claire pour presenter les services, et un espace admin propre pour suivre les
              demandes, projets et activites du site.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#17231f] px-6 py-4 font-bold text-white shadow-[8px_8px_0_#d8c7a2] transition hover:-translate-y-0.5 hover:shadow-[10px_10px_0_#d8c7a2]"
                onClick={() => onNavigate('admin')}
                type="button"
              >
                Ouvrir admin
                <ArrowRight className="size-5" />
              </button>
              <a
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#17231f]/20 bg-white/70 px-6 py-4 font-bold text-[#17231f] transition hover:bg-white"
                href="#services"
              >
                Voir les services
                <ExternalLink className="size-4" />
              </a>
            </div>
          </div>

          <div className="relative min-h-[460px]">
            <div className="absolute right-0 top-2 h-64 w-64 rounded-full border-[24px] border-[#f6d36b]" />
            <div className="absolute bottom-8 left-0 h-44 w-44 rounded-lg bg-[#b25b36] shadow-[14px_14px_0_#17231f]" />
            <div className="absolute right-3 top-24 w-[88%] max-w-md rotate-2 rounded-xl border-2 border-[#17231f] bg-white p-5 shadow-[12px_12px_0_#d8c7a2]">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="size-3 rounded-full bg-[#b25b36]" />
                  <span className="size-3 rounded-full bg-[#f6d36b]" />
                  <span className="size-3 rounded-full bg-[#6b8f71]" />
                </div>
                <Code2 className="size-5 text-[#7a6a4c]" />
              </div>
              <div className="space-y-3 font-mono text-sm">
                <p>
                  <span className="text-[#b25b36]">const</span> site = 'MOMO_DEV'
                </p>
                <p>
                  <span className="text-[#b25b36]">build</span>(home, admin, ai)
                </p>
                <p className="rounded-lg bg-[#17231f] px-3 py-3 text-[#f6d36b]">status: pret pour lancer</p>
              </div>
            </div>
            <div className="absolute bottom-0 right-8 w-64 rounded-xl bg-[#17231f] p-5 text-white shadow-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f6d36b]">Focus</p>
              <p className="mt-3 text-3xl font-black">3 projets actifs</p>
              <p className="mt-2 text-sm leading-6 text-stone-300">Vue rapide pour suivre le travail sans quitter le site.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white" id="services">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[0.75fr_1.25fr] md:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#b25b36]">Services</p>
            <h2 className="mt-3 font-display text-4xl font-black md:text-5xl">Ce que MOMO_DEV construit</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <article className="rounded-lg border border-stone-200 bg-[#f7f3ea] p-5" key={service}>
                <CheckCircle2 className="mb-4 size-6 text-[#6b8f71]" />
                <h3 className="text-xl font-black">{service}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5f5543]">
                  Une presentation nette, responsive et pensee pour convertir les visiteurs en demandes concretes.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function AdminPage() {
  const completion = useMemo(
    () => Math.round(projects.reduce((total, project) => total + project.progress, 0) / projects.length),
    [],
  )

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#ebe2d1] text-[#17231f]">
      <section className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#b25b36]">Espace admin</p>
            <h1 className="mt-2 font-display text-4xl font-black md:text-6xl">Tableau de bord MOMO_DEV</h1>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#17231f] px-5 py-3 font-bold text-white shadow-[6px_6px_0_#c6b48f]">
            <PanelRight className="size-5" />
            Nouvelle demande
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <StatCard icon={MessageSquare} label="Demandes" value="12" helper="+4 cette semaine" />
          <StatCard icon={PackageCheck} label="Projets actifs" value="3" helper={`${completion}% progression moyenne`} />
          <StatCard icon={Gauge} label="Performance" value="94" helper="Score interface" />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <section className="rounded-xl border border-[#c6b48f] bg-white p-5 shadow-[8px_8px_0_#d8c7a2]">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black">Projets</h2>
                <p className="text-sm text-[#6b604d]">Suivi rapide de l'avancement actuel.</p>
              </div>
              <BarChart3 className="size-6 text-[#b25b36]" />
            </div>
            <div className="space-y-4">
              {projects.map((project) => (
                <article className="rounded-lg border border-stone-200 bg-[#fbf8f1] p-4" key={project.name}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-black">{project.name}</h3>
                      <p className="text-sm text-[#6b604d]">{project.type}</p>
                    </div>
                    <span className="rounded-full bg-[#17231f] px-3 py-1 text-xs font-bold text-white">{project.status}</span>
                  </div>
                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#e1d4bd]">
                    <div className="h-full rounded-full bg-[#6b8f71]" style={{ width: `${project.progress}%` }} />
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-xl border border-[#c6b48f] bg-[#17231f] p-5 text-white shadow-[8px_8px_0_#c6b48f]">
              <ShieldCheck className="size-7 text-[#f6d36b]" />
              <h2 className="mt-4 text-2xl font-black">Admin pret</h2>
              <p className="mt-3 text-sm leading-6 text-stone-300">
                Cette page donne une base visuelle pour gerer le site. Les donnees sont statiques pour le moment.
              </p>
            </section>

            <section className="rounded-xl border border-[#c6b48f] bg-white p-5 shadow-[8px_8px_0_#d8c7a2]">
              <h2 className="text-2xl font-black">Messages recents</h2>
              <div className="mt-4 space-y-3">
                {messages.map((message) => (
                  <article className="rounded-lg bg-[#f7f3ea] p-4" key={`${message.name}-${message.time}`}>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-black">{message.name}</h3>
                      <span className="text-xs font-bold text-[#b25b36]">{message.time}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#6b604d]">{message.subject}</p>
                  </article>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  )
}

function StatCard({ icon: Icon, label, value, helper }: { icon: typeof MessageSquare; label: string; value: string; helper: string }) {
  return (
    <article className="rounded-xl border border-[#c6b48f] bg-white p-5 shadow-[6px_6px_0_#d8c7a2]">
      <div className="flex items-center justify-between">
        <Icon className="size-6 text-[#b25b36]" />
        <span className="rounded-full bg-[#f7f3ea] px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-[#6b604d]">
          Live
        </span>
      </div>
      <p className="mt-5 text-sm font-black uppercase tracking-[0.18em] text-[#6b604d]">{label}</p>
      <p className="mt-2 font-display text-5xl font-black">{value}</p>
      <p className="mt-2 text-sm text-[#6b604d]">{helper}</p>
    </article>
  )
}

export function App() {
  const [activePage, setActivePage] = useState<Page>('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function navigate(page: Page) {
    setActivePage(page)
    setIsMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Navigation
        activePage={activePage}
        isMenuOpen={isMenuOpen}
        onNavigate={navigate}
        onToggleMenu={() => setIsMenuOpen((current) => !current)}
      />
      {activePage === 'home' ? <HomePage onNavigate={navigate} /> : <AdminPage />}
    </>
  )
}
