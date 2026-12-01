import { type ReactNode, useEffect, useState } from 'react'

const projects = [
  {
    number: '01',
    name: 'Forma',
    type: 'Brand direction · Web design',
    description: 'A calmer digital home for a more considered way of living.',
    artwork: 'forma',
  },
  {
    number: '02',
    name: 'Offscript',
    type: 'Product design · Development',
    description: 'Making room for the ideas that do not fit in a box.',
    artwork: 'offscript',
  },
]

const skills = [
  { name: 'Frontend', level: 84 },
  { name: 'Backend', level: 58 },
  { name: 'React', level: 79 },
  { name: 'Python', level: 63 },
  { name: 'TypeScript', level: 74 },
  { name: 'Node.js', level: 56 },
  { name: 'UI / UX', level: 81 },
  { name: 'Design systems', level: 68 },
]

function getSkillLabel(level: number) {
  if (level < 45) return 'Pemula'
  if (level < 70) return 'Menengah'
  return 'Mahir'
}

const socialLinks = [
  { name: 'Facebook', handle: 'fajarnurprasetyo.2', icon: 'facebook', href: 'https://facebook.com/fajarnurprasetyo.2' },
  { name: 'Instagram', handle: '@fajarnurprasetyo.2', icon: 'instagram', href: 'https://instagram.com/fajarnurprasetyo.2' },
  { name: 'WhatsApp', handle: 'fajarnurprasetyo.2', icon: 'whatsapp', href: 'https://wa.me/fajarnurprasetyo.2' },
  { name: 'LinkedIn', handle: 'in/fajarnurprasetyo', icon: 'linkedin', href: 'https://linkedin.com/in/fajarnurprasetyo' },
  { name: 'GitHub', handle: 'Segera hadir', icon: 'github' },
  { name: 'X', handle: 'Segera hadir', icon: 'x' },
  { name: 'Threads', handle: 'Segera hadir', icon: 'threads' },
  { name: 'TikTok', handle: 'Segera hadir', icon: 'tiktok' },
]

type SocialIconName = (typeof socialLinks)[number]['icon']

function SocialIcon({ name }: { name: SocialIconName }) {
  const iconPaths: Record<SocialIconName, ReactNode> = {
    facebook: <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V3.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.3V13h2.8v8h3.4Z" />,
    instagram: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.7" cy="6.5" r="1.1" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3.8 20l1.2-4.1a8.2 8.2 0 1 1 15.2-4.2Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M8.6 8.1c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.9c.1.2.1.4 0 .6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.3.6-.1.6-.5 1.4-1.1 1.7-.6.4-1.4.6-2.3.3-1-.3-2.3-.8-3.7-2.1-1.1-1-1.9-2.3-2.2-3.3-.3-1 .1-2.1.5-2.7Z" />
      </>
    ),
    linkedin: <path d="M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v10h-3V10Zm5 0h2.9v1.4h.1c.4-.8 1.4-1.7 2.9-1.7 3.1 0 3.7 2 3.7 4.6V20h-3v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3V10Z" />,
    github: <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-4.8 0-1 .4-1.8 1-2.4-.1-.3-.4-1.3.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.2.2 2.2.1 2.5.6.6 1 1.4 1 2.4 0 3.7-2.3 4.5-4.5 4.8.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" />,
    x: <path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.8 6.2 21H3l7.3-8.4L2.8 3h6.5l4.4 5.8L18.9 3Zm-1.1 16h1.7L8.3 4.9H6.5L17.8 19Z" />,
    threads: <path d="M12.1 2.5c-5.8 0-9.4 3.9-9.4 9.7 0 5.7 3.5 9.3 9.1 9.3 4.3 0 7.3-2.3 7.3-5.8 0-2.6-1.8-4.4-4.9-5.1-.2-2.1-1.2-3.2-2.9-3.2-1.3 0-2.3.8-2.7 2.1l2.1.7c.1-.5.3-.8.7-.8.6 0 .8.6.9 1.2-3.3-.1-5.4 1.4-5.4 4 0 2.1 1.5 3.5 3.7 3.5 2.5 0 4-1.7 4.5-4.3 1.2.5 1.8 1.2 1.8 2.2 0 2.1-2 3.5-5.1 3.5-4.3 0-6.9-2.8-6.9-7.5 0-4.7 2.8-7.7 7.2-7.7 2.2 0 4.1.7 5.7 2.2l1.5-1.6c-2-1.8-4.2-2.6-7.2-2.6Zm-1.4 13c0-1.1 1-1.8 2.7-1.8h.7c-.2 1.7-1 2.7-2.2 2.7-.8 0-1.2-.3-1.2-.9Z" />,
    tiktok: <path d="M19.6 8.4a7.4 7.4 0 0 1-4.4-1.4v7.1a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.4a2.8 2.8 0 1 0 1.6 2.5V2.5h3.3c.2 2.4 2 4.3 4.4 4.6v3.4Z" />,
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="currentColor">
      {iconPaths[name]}
    </svg>
  )
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function App() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const progressBar = document.querySelector<HTMLElement>('.scroll-progress')
    let frame = 0

    const updateScrollProgress = () => {
      frame = 0
      const maxScroll = root.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0
      progressBar?.style.setProperty('--scroll-progress', `${progress * 100}%`)
    }

    const scheduleScrollProgress = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollProgress)
    }

    updateScrollProgress()
    window.addEventListener('scroll', scheduleScrollProgress, { passive: true })
    window.addEventListener('resize', scheduleScrollProgress)

    return () => {
      window.removeEventListener('scroll', scheduleScrollProgress)
      window.removeEventListener('resize', scheduleScrollProgress)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      className={`site-shell relative isolate min-h-screen overflow-x-clip transition-colors duration-500 ${
        isDark ? 'bg-[#141713] text-[#f4f2e9]' : 'bg-[#f7f6f2] text-[#20251f]'
      }${isDark ? ' dark' : ''}`}
    >
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header sticky top-0 z-50 w-full border-b border-black/[0.06] bg-[#f7f6f2]/85 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#141713]/85">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
          <a
            href="#home"
            className="group flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.04em]"
            aria-label="Fajar, kembali ke beranda"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#8fb2ff] text-sm font-bold text-[#20251f] transition-transform group-hover:rotate-12">
              f.
            </span>
            <span>Fajar Nur Prasetyo</span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-9 text-[13px] sm:flex">
            <a className="opacity-65 transition-opacity hover:opacity-100" href="#work">Karya</a>
            <a className="opacity-65 transition-opacity hover:opacity-100" href="#skills">Kemampuan</a>
            <a className="opacity-65 transition-opacity hover:opacity-100" href="#about">Tentang</a>
            <a className="opacity-65 transition-opacity hover:opacity-100" href="#contact">Kontak</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={isDark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
              aria-pressed={isDark}
              onClick={() => setIsDark((current) => !current)}
              className={`grid h-10 w-10 place-items-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                isDark
                  ? 'border-white/15 bg-white/5 text-[#8fb2ff] hover:bg-white/10'
                  : 'border-black/10 bg-white/70 text-[#20251f] hover:bg-white'
              }`}
            >
              {isDark ? (
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]">
                  <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2m14-5.8-1.4 1.4m-8.8 8.8-1.4 1.4m11.6 0-1.4-1.4m-8.8-8.8L4.2 4.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]">
                  <path d="M16.4 12.2A7 7 0 0 1 7.8 3.6a7 7 0 1 0 8.6 8.6Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <a
              href="#contact"
              className="talk-cta group relative isolate flex h-10 items-center gap-2 overflow-hidden rounded-full border border-white/10 bg-[#20251f] px-4 text-[12px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 dark:border-[#20251f]/10 dark:bg-[#8fb2ff] dark:text-[#20251f] sm:px-5 sm:text-[13px]"
            >
              <span className="relative z-10">Let&apos;s talk</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowIcon diagonal />
              </span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section
          id="home"
          className="hero-section mx-auto grid min-h-[650px] w-full max-w-[1320px] items-center gap-12 px-5 pb-20 pt-16 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:pb-28 md:pt-20 lg:px-12"
        >
          <div className="hero-copy relative z-10">
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-black/10 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] dark:border-white/15">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#527de0] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#527de0]" />
              </span>
              Available for select projects
              <span className="ml-1 border-l border-current/20 pl-2 text-[#858980] dark:text-white/45">2026</span>
            </div>
            <h1 className="max-w-[740px] text-[clamp(3.35rem,8vw,7.3rem)] font-medium leading-[0.94] tracking-[-0.075em]">
              Making the web feel{' '}
              <span className="font-serif italic font-normal text-[#416bd8] dark:text-[#8fb2ff]">
                more human.
              </span>
            </h1>
            <p className="mt-7 max-w-[440px] text-[15px] leading-7 text-[#656961] dark:text-[#a9aea2] sm:text-base">
              Halo, saya Fajar — desainer dan front-end developer yang mengubah ide menjadi pengalaman digital yang hangat dan mudah digunakan.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#8fb2ff] px-5 text-[13px] font-semibold text-[#20251f] transition-all hover:-translate-y-0.5 hover:bg-[#b0c8ff]"
              >
                Lihat karya
                <span className="transition-transform group-hover:translate-x-1"><ArrowIcon /></span>
              </a>
              <a
                href="#about"
                className="inline-flex h-12 items-center rounded-full px-5 text-[13px] font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/5"
              >
                Kenali saya
              </a>
            </div>
            <div className="mt-14 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.15em] text-[#858980]">
              <span className="h-px w-9 bg-[#aeb1a8]" />
              Scroll to explore
              <span aria-hidden="true" className="scroll-cue-arrow text-[#416bd8]">↓</span>
            </div>
          </div>

          <div className="hero-visual group relative mx-auto w-full max-w-[510px] md:ml-auto md:mr-2">
            <div className="absolute -right-3 -top-5 z-10 grid h-[82px] w-[82px] -rotate-12 place-items-center rounded-full border border-[#20251f]/10 bg-[#8fb2ff] text-center text-[9px] font-semibold uppercase leading-[1.35] tracking-[0.1em] text-[#20251f] shadow-lg transition-transform duration-500 group-hover:rotate-0 sm:-right-5 sm:-top-6 sm:h-[96px] sm:w-[96px]">
              <span>Design<br />with intent<br /><span className="text-base">✳</span></span>
            </div>
            <div className="hero-canvas relative aspect-[1.08/1] overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
              <div className="hero-canvas-grid absolute inset-0" />
              <div className="absolute left-[8%] top-[8%] flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8fb2ff] shadow-[0_0_12px_#8fb2ff]" />
                Digital craft / 001
              </div>
              <div className="hero-orbit hero-orbit--outer absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
              <div className="hero-orbit hero-orbit--inner absolute left-1/2 top-1/2 h-[54%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8fb2ff]/30" />
              <div className="hero-core absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
              <div className="absolute left-[22%] top-[34%] h-2 w-2 rounded-full bg-[#8fb2ff] shadow-[0_0_18px_#8fb2ff]" />
              <div className="absolute right-[20%] top-[58%] h-1.5 w-1.5 rounded-full bg-white/75 shadow-[0_0_12px_white]" />
              <div className="absolute bottom-[8%] left-[8%] font-mono text-[9px] uppercase leading-[1.8] tracking-[0.14em] text-white/45">
                Human first<br /><span className="text-white/75">Always in progress</span>
              </div>
              <div className="absolute bottom-[8%] right-[8%] font-mono text-[9px] text-white/45">ID — 01</div>
              <div className="hero-crosshair absolute right-[11%] top-[12%] h-7 w-7 rounded-full border border-white/20" />
            </div>
            <div className="hero-note absolute -bottom-5 -left-2 rounded-xl border border-black/5 bg-[#f7f6f2]/90 px-4 py-3 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#242821]/90 sm:-left-8">
              <p className="text-[9px] uppercase tracking-[0.16em] text-[#858980]">Currently exploring</p>
              <p className="mt-1 text-[12px] font-medium">Design systems & small details</p>
            </div>
          </div>
        </section>

        <section id="work" className="border-t border-black/10 dark:border-white/10">
          <div className="mx-auto w-full max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
            <div className="mb-10 flex items-end justify-between gap-5 sm:mb-14">
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#416bd8] dark:text-[#8fb2ff]">A few things I made</p>
                <h2 className="text-4xl font-medium tracking-[-0.06em] sm:text-5xl">Selected work<span className="text-[#416bd8] dark:text-[#8fb2ff]">.</span></h2>
              </div>
              <span className="mb-1 hidden text-[12px] text-[#858980] sm:block">2023 — 2026</span>
            </div>

            <div className="grid gap-5 md:grid-cols-2 md:gap-7">
              {projects.map((project) => (
                <a
                  className="project-card group block"
                  href="#contact"
                  key={project.number}
                  aria-label={`Tanya tentang project ${project.name}`}
                >
                  <div className={`project-art relative aspect-[1.32/1] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] ${project.artwork === 'forma' ? 'bg-[#dce4ce]' : 'bg-[#e7d7ca]'}`}>
                    {project.artwork === 'forma' ? (
                      <>
                        <div className="absolute inset-[8%] rounded-[1.2rem] bg-[#f2f1e8] transition-transform duration-700 group-hover:scale-[1.03]">
                          <div className="absolute left-[8%] top-[10%] text-[9px] uppercase tracking-[0.2em] text-[#747c66]">forma / objects for living</div>
                          <div className="absolute left-[9%] top-[33%] max-w-[45%] text-[clamp(1.7rem,4vw,3.8rem)] leading-[0.9] tracking-[-0.08em] text-[#293326]">Live a little<br /><span className="font-serif italic">lighter.</span></div>
                          <div className="absolute bottom-[10%] left-[9%] text-[9px] uppercase tracking-[0.15em] text-[#747c66]">Thoughtful objects, made to last</div>
                          <div className="absolute right-[8%] top-[18%] h-[68%] w-[34%] rounded-t-[48%] bg-[#d2aa84]">
                            <div className="absolute -left-[12%] top-[20%] h-[50%] w-[124%] rounded-[45%] bg-[#b78862]" />
                            <div className="absolute -left-[28%] top-[43%] h-[15%] w-[156%] rounded-full bg-[#e8d9b9]" />
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="absolute inset-0 overflow-hidden bg-[#c4c0dc] transition-transform duration-700 group-hover:scale-[1.03]">
                        <div className="absolute -right-[8%] -top-[18%] h-[85%] w-[62%] rotate-[18deg] rounded-[48%] bg-[#f9a47a]" />
                        <div className="absolute -bottom-[23%] -left-[3%] h-[78%] w-[75%] -rotate-[20deg] rounded-[48%] bg-[#3f3c67]" />
                        <div className="absolute left-[9%] top-[12%] text-[9px] uppercase tracking-[0.2em] text-[#3f3c67]">offscript / create your own path</div>
                        <div className="absolute left-[10%] top-[37%] z-10 max-w-[54%] text-[clamp(2rem,5vw,4.8rem)] font-medium leading-[0.82] tracking-[-0.09em] text-[#f7f1e8]">Make<br />your<br /><span className="font-serif italic font-normal">own</span><br />rules.</div>
                        <div className="absolute bottom-[12%] right-[10%] z-10 grid h-14 w-14 rotate-12 place-items-center rounded-full bg-[#8fb2ff] text-2xl text-[#3f3c67]">↗</div>
                      </div>
                    )}
                    <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-[#f7f6f2] text-[#20251f] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowIcon diagonal />
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4 px-1 pt-4">
                    <div>
                      <h3 className="text-lg font-medium tracking-[-0.04em]">{project.name}</h3>
                      <p className="mt-1 text-[12px] text-[#777c73] dark:text-[#a9aea2]">{project.type}</p>
                    </div>
                    <span className="pt-1 text-[11px] text-[#858980]">{project.number}</span>
                  </div>
                  <p className="px-1 pt-2 text-[13px] text-[#656961] dark:text-[#a9aea2]">{project.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="border-t border-black/10 dark:border-white/10">
          <div className="mx-auto grid w-full max-w-[1320px] gap-10 px-5 py-20 sm:px-8 md:grid-cols-[0.7fr_1.3fr] md:gap-20 md:py-28 lg:px-12">
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#416bd8] dark:text-[#8fb2ff]">Skills & toolkit</p>
              <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.06em] sm:text-5xl">Things I work<br />with<span className="text-[#416bd8] dark:text-[#8fb2ff]">.</span></h2>
              <p className="mt-5 max-w-[340px] text-sm leading-6 text-[#656961] dark:text-[#a9aea2]">
                Dari merancang antarmuka hingga membangun pengalaman web yang utuh.
              </p>
              <p className="mt-5 max-w-[340px] text-[11px] leading-5 text-[#858980] dark:text-[#a9aea2]">
                Level dan progress bar ini masih contoh sementara, silakan sesuaikan nanti.
              </p>
            </div>
            <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 md:pt-2">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <h3 className="text-[13px] font-medium">{skill.name}</h3>
                    <span className="rounded-full border border-black/10 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.1em] text-[#656961] dark:border-white/15 dark:text-[#a9aea2]">
                      {getSkillLabel(skill.level)}
                    </span>
                  </div>
                  <div
                    className="h-1.5 overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.1]"
                    role="progressbar"
                    aria-label={`${skill.name}: ${getSkillLabel(skill.level)}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={skill.level}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#416bd8] to-[#8fb2ff]"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto grid w-full max-w-[1320px] gap-8 px-5 py-20 sm:px-8 md:grid-cols-[0.7fr_1.3fr] md:gap-20 md:py-28 lg:px-12">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#416bd8] dark:text-[#8fb2ff]">A little about me</p>
            <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.06em] sm:text-5xl">Curious by nature.<br />Thoughtful by design.</h2>
          </div>
          <div className="max-w-[600px] md:pt-7">
            <p className="text-lg leading-8 text-[#656961] dark:text-[#a9aea2]">
              Saya suka merapikan hal-hal yang rumit menjadi sesuatu yang terasa sederhana. Dari konsep awal sampai detail terakhir, saya percaya pengalaman digital yang baik harus terasa jelas, berguna, dan menyenangkan.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['UI / UX', 'Frontend', 'Creative coding', 'Design systems'].map((skill) => (
                <span key={skill} className="rounded-full border border-black/10 px-3.5 py-2 text-[11px] dark:border-white/15">{skill}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto w-full max-w-[1320px] px-5 pb-20 sm:px-8 md:pb-28 lg:px-12">
          <div className="relative grid gap-12 overflow-hidden rounded-[1.5rem] bg-[#8fb2ff] px-6 py-12 text-[#20251f] sm:rounded-[2rem] sm:px-12 sm:py-16 md:grid-cols-[1fr_0.9fr] md:gap-10 md:px-16">
            <div className="pointer-events-none absolute -right-12 -top-28 h-72 w-72 rounded-full border border-[#20251f]/10 sm:right-[8%] sm:top-[-55%]" />
            <div className="pointer-events-none absolute -right-2 -top-20 h-52 w-52 rounded-full border border-[#20251f]/10 sm:right-[13%] sm:top-[-35%]" />
            <div className="relative z-10">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em]">Have something in mind?</p>
              <h2 className="max-w-[600px] text-[clamp(2.6rem,7vw,5.7rem)] font-medium leading-[0.95] tracking-[-0.075em]">Let&apos;s make it<br className="sm:hidden" /> happen<span className="font-serif italic">.</span></h2>
              <a
                href="mailto:?subject=Let%27s%20work%20together"
                className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-[#20251f] px-5 text-[13px] font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                Say hello
                <span className="transition-transform group-hover:translate-x-1"><ArrowIcon /></span>
              </a>
            </div>
            <div className="relative z-10">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em]">Find me around the web</p>
              <div className="grid grid-cols-2 gap-2">
                {socialLinks.map((social) => {
                  const content = (
                    <>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#20251f]/[0.07]">
                        <SocialIcon name={social.icon} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12px] font-semibold">{social.name}</span>
                        <span className="block truncate text-[10px] text-[#20251f]/60">{social.handle}</span>
                      </span>
                      {social.href && <span className="ml-auto text-[12px] text-[#20251f]/55">↗</span>}
                    </>
                  )

                  return social.href ? (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="social-link flex min-w-0 items-center gap-2 rounded-xl border border-[#20251f]/10 bg-white/25 p-2.5 transition-all duration-200 hover:bg-white/55 focus-visible:outline-[#20251f]"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={social.name}
                      className="flex min-w-0 items-center gap-2 rounded-xl border border-[#20251f]/10 bg-white/10 p-2.5 opacity-65"
                    >
                      {content}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-[1320px] flex-col gap-3 border-t border-black/10 px-5 py-6 text-[11px] text-[#777c73] dark:border-white/10 dark:text-[#a9aea2] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span>© 2026 Fajar Nur Prasetyo</span>
        <a href="#home" className="transition-colors hover:text-current">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
