'use client'

import { useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ContactRound,
  Copy,
  GitBranch,
  Mail,
  Menu,
  MoveUpRight,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
interface Project {
  title: string
  type: string
  description: string
  role: string
  result: string
  stack: string[]
  tone: string
  number: string
  url: string
  image: string
  github?: string
}

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */
const projects: Project[] = [
  {
    title: 'HomeNest Technology',
    type: 'AI, SaaS & Blockchain Platform',
    description:
      'Xây dựng website doanh nghiệp công nghệ hiệu suất cao giới thiệu các giải pháp AI, SaaS & Blockchain với hiệu ứng mượt mà và tối ưu SEO nâng cao.',
    role: 'Front-end Developer',
    result: 'Chuẩn SEO & Tối ưu chuyển đổi',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    tone: 'project-sage',
    number: '01',
    url: 'https://homenest.com.vn/',
    image: '/projects/homenest.png',
  },
  {
    title: 'Natural Nails Fountain Gate',
    type: 'Beauty Salon Showcase',
    description:
      'Thiết kế, phát triển và triển khai trọn gói website responsive cho thương hiệu salon làm đẹp tại Úc, tối ưu trải nghiệm đặt lịch trên mobile và desktop.',
    role: 'Solo Web Developer',
    result: 'Tối ưu Core Web Vitals & Tốc độ tải',
    stack: ['WordPress', 'PHP', 'CSS3', 'JavaScript'],
    tone: 'project-blue',
    number: '02',
    url: 'https://naturalnailsfoutaingate.com.au/',
    image: '/projects/natural-nails.png',
  },
  {
    title: 'Gradient Nails Fountain Gate',
    type: 'Luxury Aesthetic Platform',
    description:
      'Xây dựng nền tảng giới thiệu dịch vụ làm đẹp cao cấp từ con số 0 theo định hướng Mobile-first, quản lý toàn bộ quy trình từ UI đến SEO và server deployment.',
    role: 'Solo Web Developer',
    result: 'Trải nghiệm Mobile-first mượt mà',
    stack: ['WordPress', 'PHP', 'CSS3', 'JavaScript'],
    tone: 'project-coral',
    number: '03',
    url: 'https://gradientnailsfoutaingate.com.au/',
    image: '/projects/gradient-nails.png',
  },
]

const filters = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'WordPress',
  'PHP',
]

/* ─────────────────────────────────────────────
   Component
───────────────────────────────────────────── */
export default function Page() {
  const [language, setLanguage] = useState<'vi' | 'en'>('vi')
  const [activeFilter, setActiveFilter] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const isEnglish = language === 'en'

  const text = {
    projects: isEnglish ? 'Projects' : 'Dự án',
    about: isEnglish ? 'About me' : 'Về tôi',
    contact: isEnglish ? 'Contact' : 'Liên hệ',
    hello: isEnglish ? 'Say hello' : 'Mở lời chào',
    available: isEnglish
      ? 'Available for new projects'
      : 'Có thể bắt đầu dự án mới',
    heroTitle: isEnglish ? (
      <>
        I turn ideas
        <br />
        <em className="text-secondary">into products.</em>
      </>
    ) : (
      <>
        Tôi biến ý tưởng
        <br />
        <em className="text-secondary">thành sản phẩm.</em>
      </>
    ),
    heroDescription: isEnglish
      ? "Hi, I\u2019m Minh \u2014 a Full-stack Developer focused on building digital products that are beautiful, fast, and meaningful."
      : 'Xin chào, tôi là Vũ Anh — Full-stack Developer tập trung xây dựng những sản phẩm số vừa đẹp, vừa nhanh, vừa có tác động thật.',
    viewProjects: isEnglish ? 'View selected work' : 'Xem các dự án',
    copyEmail: isEnglish ? 'Copy email' : 'Copy email',
    copied: isEnglish ? 'Email copied' : 'Đã copy email',
    basedIn: isEnglish ? 'Based in' : 'Based in',
    location: isEnglish ? 'Ho Chi Minh, Vietnam' : 'Hồ Chí Minh, Việt Nam',
    intro: isEnglish
      ? 'I work with teams who want to make something memorable on the internet.'
      : 'Đồng hành cùng những team muốn làm điều gì đó đáng nhớ trên internet.',
    selectedWork: isEnglish
      ? 'Selected work / 2025—2026'
      : 'Selected work / 2025—2026',
    workTitle: isEnglish ? 'A few highlights.' : 'Một vài dấu ấn.',
    all: isEnglish ? 'All' : 'Tất cả',
    visitWebsite: isEnglish ? 'Visit Website' : 'Xem Website',
    caseStudy: isEnglish ? 'View case study' : 'Xem case study',
    toolkit: isEnglish ? 'The toolkit' : 'The toolkit',
    toolkitTitle: isEnglish ? (
      <>
        Work <em>with intent.</em>
      </>
    ) : (
      <>
        Làm việc <em>có chủ đích.</em>
      </>
    ),
    contactKicker: isEnglish
      ? 'Have a good one in mind?'
      : 'Have a good one in mind?',
    contactTitle: isEnglish ? (
      <>
        Let's create
        <br />
        <em>something good.</em>
      </>
    ) : (
      <>
        Hãy cùng tạo ra
        <br />
        <em>điều gì đó tốt.</em>
      </>
    ),
  }

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((p) => p.stack.includes(activeFilter)),
    [activeFilter],
  )

  const copyEmail = async () => {
    await navigator.clipboard.writeText('vuanh011024@gmail.com')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  /* ── Language toggle pill class helper ── */
  const langBtnClass = (active: boolean) =>
    `rounded-full px-2 py-1 ${active
      ? 'bg-primary text-primary-foreground'
      : 'text-muted-foreground'
    }`

  /* ── Filter button class helper ── */
  const filterBtnClass = (value: string) =>
    `rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${activeFilter === value
      ? 'border-primary bg-primary text-primary-foreground'
      : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
    }`

  return (
    <main className="overflow-hidden bg-background text-foreground">

      {/* ── Header ────────────────────────────────── */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="font-mono text-sm font-bold tracking-tight text-primary"
        >
          TVA<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <a className="transition-colors hover:text-foreground" href="#work">
            {text.projects}
          </a>
          <a className="transition-colors hover:text-foreground" href="#about">
            {text.about}
          </a>
          <a className="transition-colors hover:text-foreground" href="#contact">
            {text.contact}
          </a>
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <div className="flex items-center gap-1 rounded-full border border-border p-1 font-mono text-[10px]">
            <button onClick={() => setLanguage('vi')} className={langBtnClass(!isEnglish)}>
              VI
            </button>
            <button onClick={() => setLanguage('en')} className={langBtnClass(isEnglish)}>
              EN
            </button>
          </div>
          <a
            href="#contact"
            className="flex items-center gap-2 border-b border-primary pb-1 text-sm font-semibold"
          >
            {text.hello} <ArrowUpRight className="size-4" />
          </a>
        </div>

        <button
          aria-label="Mở menu"
          className="rounded-md p-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </header>

      {/* ── Mobile Menu ───────────────────────────── */}
      {menuOpen && (
        <nav className="flex flex-col gap-5 border-y border-border px-5 py-6 text-sm font-semibold md:hidden">
          <a href="#work" onClick={() => setMenuOpen(false)}>Dự án</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Về tôi</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Liên hệ</a>
          <div className="flex items-center gap-1 rounded-full border border-border p-1 font-mono text-[10px] w-fit">
            <button onClick={() => setLanguage('vi')} className={langBtnClass(!isEnglish)}>VI</button>
            <button onClick={() => setLanguage('en')} className={langBtnClass(isEnglish)}>EN</button>
          </div>
        </nav>
      )}

      {/* ── Hero ──────────────────────────────────── */}
      <section
        id="top"
        className="
          mx-auto grid w-full min-w-0 max-w-7xl gap-12 overflow-hidden
          px-5 pb-20 pt-16
          sm:px-8
          lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]
          lg:items-end lg:px-12 lg:pb-28 lg:pt-28
          max-h-screen
        "
      >
        <div className="min-w-0">
          <div className="hero-kicker mb-8 flex items-center gap-3 text-xs font-bold uppercase text-muted-foreground">
            <span className="size-2 animate-pulse rounded-full bg-accent shadow-[0_0_18px_var(--accent)]" />{' '}
            {text.available}
          </div>
          <h1 className="max-w-4xl text-balance font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.25] tracking-[-.07em] text-primary">
            {text.heroTitle}
          </h1>
          <p className="mt-9 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            {text.heroDescription}
          </p>
        </div>

        <div className="relative min-w-0 flex min-h-72 items-start justify-between border-l border-border pl-7 before:absolute before:left-0 before:top-0 before:h-48 before:w-px before:bg-accent lg:min-h-96 lg:pl-12 lg:before:h-72">
          <div className="pt-1">
            <p className="font-mono text-xs uppercase tracking-[.2em] text-muted-foreground">
              {text.basedIn}
            </p>
            <p className="mt-2 text-2xl font-semibold text-primary">
              {text.location}
            </p>
            <p className="mt-10 max-w-xs text-sm leading-6 text-muted-foreground">
              {text.intro}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                {text.viewProjects} <ArrowDownRight className="size-4" />
              </a>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                {copied
                  ? <Check className="size-4 text-accent" />
                  : <Copy className="size-4" />
                }
                {copied ? text.copied : text.copyEmail}
              </button>
            </div>
          </div>
          <Sparkles className="mt-1 size-8 text-accent" strokeWidth={1.5} />
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────── */}
      <section className="border-y border-primary bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-primary-foreground/20 sm:grid-cols-4">
          <div className="p-6 sm:p-8">
            <p className="font-serif text-4xl sm:text-5xl">01+</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-primary-foreground/60">
              Năm kinh nghiệm
            </p>
          </div>
          <div className="p-6 sm:p-8">
            <p className="font-serif text-4xl sm:text-5xl">9</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-primary-foreground/60">
              Dự án đã thực hiện
            </p>
          </div>
          <div className="p-6 sm:p-8">
            <p className="font-serif text-4xl sm:text-5xl">12</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-primary-foreground/60">
              Khách hàng tin tưởng
            </p>
          </div>
          <div className="p-6 sm:p-8">
            <p className="font-serif text-4xl sm:text-5xl">∞</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-primary-foreground/60">
              Ly cà phê đã uống
            </p>
          </div>
        </div>
      </section>

      {/* ── Work / Projects ───────────────────────── */}
      <section id="work" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.2em] text-accent">
              {text.selectedWork}
            </p>
            <h2 className="mt-4 font-serif text-5xl leading-[1.25em] tracking-[-.05em] text-primary sm:text-7xl">
              {text.workTitle}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              ['all', text.all],
              ...filters.map((f) => [f, f] as const),
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setActiveFilter(value)}
                className={filterBtnClass(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="group grid overflow-hidden border border-border bg-card lg:grid-cols-[.95fr_1.05fr]"
            >
              {/* Left — art panel */}
              <div className={`flex flex-col overflow-hidden ${project.tone}`}>
                {/* Header row: type badge + number */}
                <div className="flex items-start justify-between p-6 pb-0 sm:p-8 sm:pb-0">
                  <span className="rounded-full border border-primary/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary/70">
                    {project.type}
                  </span>
                  <span className="font-mono text-xs text-primary/50">
                    {project.number}
                  </span>
                </div>

                {/* Browser mockup image — above title, no overlap */}
                <div className="px-6 pt-4 sm:px-8" aria-hidden="true">
                  <div className="project-window flex flex-col overflow-hidden">
                    {project.image ? (
                      <>
                        <div className="project-bar flex shrink-0 items-center gap-1 px-2">
                          <span className="size-1.5 rounded-full bg-red-400/70" />
                          <span className="size-1.5 rounded-full bg-amber-400/70" />
                          <span className="size-1.5 rounded-full bg-emerald-400/70" />
                        </div>
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover object-top"
                        />
                      </>
                    ) : (
                      <>
                        <div className="project-bar" />
                        <div className="project-lines" />
                        <div className="project-dot" />
                      </>
                    )}
                  </div>
                </div>

                {/* Title — always below image, never overlapping */}
                <div className="p-6 pt-5 sm:p-8 sm:pt-6">
                  <h3 className="font-serif text-[26px] leading-tight tracking-[-.04em] text-primary sm:text-4xl lg:text-5xl">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Right — info panel */}
              <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
                <p className="max-w-xl text-sm leading-7 text-primary sm:text-lg sm:leading-8">
                  {project.description}
                </p>
                <dl className="grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Vai trò
                    </dt>
                    <dd className="mt-2 text-sm font-semibold">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Kết quả
                    </dt>
                    <dd className="mt-2 text-sm font-semibold">{project.result}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-muted px-3 py-1.5 font-mono text-[10px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${text.visitWebsite} ${project.title}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-accent"
                    >
                      {text.visitWebsite} <MoveUpRight className="size-4" />
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub ${project.title}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-accent"
                      >
                        <GitBranch className="size-4" /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── About ─────────────────────────────────── */}
      <section id="about" className="border-t border-border bg-muted">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:px-12 lg:py-28">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.2em] text-accent">
              {text.toolkit}
            </p>
            <h2 className="mt-4 font-serif text-[30px] tracking-[-.04em] text-primary sm:text-4xl lg:text-5xl">
              {text.toolkitTitle}
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Build
              </p>
              <p className="mt-4 text-lg leading-8 text-primary">
                TypeScript, React, Next.js, Node.js, PostgreSQL, GraphQL và những API đáng tin cậy.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Beyond code
              </p>
              <p className="mt-4 text-lg leading-8 text-primary">
                Tư duy sản phẩm, thiết kế hệ thống, giao tiếp rõ ràng và tinh thần ship đến cùng.
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="border-t border-border pt-6 text-sm leading-7 text-muted-foreground">
                Tôi tin code tốt không chỉ là code chạy được. Nó cần tạo ra trải nghiệm khiến người
                dùng muốn quay lại và giúp team đi nhanh hơn sau mỗi lần release.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ───────────────────────────────── */}
      <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="border-t-2 border-primary pt-8">
          <p className="font-mono text-xs uppercase tracking-[.2em] text-accent">
            {text.contactKicker}
          </p>
          <h2 className="mt-6 max-w-4xl font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.25em] tracking-[-.055em] text-primary">
            {text.contactTitle}
          </h2>
          <div className="mt-12 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <a
              href="mailto:vuanh011024@gmail.com"
              className="text-xl font-semibold underline decoration-accent decoration-2 underline-offset-8 sm:text-2xl"
            >
              vuanh011024@gmail.com
            </a>
            <div className="flex gap-4">
              <a
                href="tel:+84386740043"
                aria-label="Phone"
                className="rounded-full border border-border p-3 hover:bg-muted"
              >
                <Phone className="size-5" />
              </a>
              <a
                href="https://linkedin.com/in/vu-anh-tran"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-border p-3 hover:bg-muted"
              >
                <ContactRound className="size-5" />
              </a>
              <a
                href="https://github.com/tranvuanh04"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-border p-3 hover:bg-muted"
              >
                <GitBranch className="size-5" />
              </a>
              <a
                href="mailto:vuanh011024@gmail.com"
                aria-label="Email"
                className="rounded-full border border-border p-3 hover:bg-muted"
              >
                <Mail className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────── */}
      <footer className="mx-auto flex max-w-7xl justify-between border-t border-border px-5 py-6 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:px-8 lg:px-12">
        <span>© 2026 Vũ Anh</span>
        <span>Built with care & caffeine</span>
      </footer>
    </main>
  )
}
