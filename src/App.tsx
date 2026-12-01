import useEmblaCarousel from "embla-carousel-react"
import MarqueeImport from "react-fast-marquee"
import {
  siC,
  siCplusplus,
  siGo,
  siJavascript,
  siKotlin,
  siPhp,
  siPython,
  siRust,
  siSwift,
  siTypescript,
  type SimpleIcon,
} from "simple-icons"
import { type ReactNode, useEffect, useRef, useState } from "react"

const marqueeModule = MarqueeImport as typeof MarqueeImport & {
  default?: typeof MarqueeImport
}
const Marquee = marqueeModule.default ?? MarqueeImport

const projects = [
  {
    number: "01",
    name: "Forma",
    type: "Brand direction · Web design",
    description: "A calmer digital home for a more considered way of living.",
    artwork: "forma",
  },
  {
    number: "02",
    name: "Offscript",
    type: "Product design · Development",
    description: "Making room for the ideas that do not fit in a box.",
    artwork: "offscript",
  },
  {
    number: "03",
    name: "Coming soon",
    type: "Case study · In progress",
    description: "A new project is taking shape.",
    artwork: "coming-soon",
  },
]

const carouselProjects = [...projects, ...projects]

const skills = [
  { name: "Frontend", level: 84 },
  { name: "Backend", level: 58 },
  { name: "React", level: 79 },
  { name: "Python", level: 63 },
  { name: "TypeScript", level: 74 },
  { name: "Node.js", level: 56 },
  { name: "API Development", level: 81 },
  { name: "Databases", level: 68 },
]

const partnerLanguages: SimpleIcon[] = [
  siJavascript,
  siTypescript,
  siPython,
  siC,
  siCplusplus,
  siGo,
  siPhp,
  siRust,
  siKotlin,
  siSwift,
]

function getSkillLabel(level: number) {
  if (level < 45) return "Pemula"
  if (level < 70) return "Menengah"
  return "Mahir"
}

function SkillProgress({ name, level }: { name: string; level: number }) {
  const progressRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const progress = progressRef.current
    if (!progress) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsVisible(true)
        observer.unobserve(progress)
      },
      { threshold: 0.25 },
    )

    observer.observe(progress)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={progressRef}
      className="bg-black/[0.07] dark:bg-white/[0.1] rounded-full h-1.5 overflow-hidden"
      role="progressbar"
      aria-label={`${name}: ${getSkillLabel(level)}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={level}
    >
      <div
        className="bg-gradient-to-r from-[#416bd8] to-[#8fb2ff] rounded-full h-full transition-[width] motion-reduce:transition-none duration-1000 ease-out"
        style={{ width: isVisible ? `${level}%` : "0%" }}
      />
    </div>
  )
}

const socialLinks = [
  {
    name: "GitHub",
    username: "fajarnurprasetyo",
    icon: "github",
    href: "https://github.com/fajarnurprasetyo",
  },
  {
    name: "WhatsApp",
    username: "fajarnurprasetyo.2",
    icon: "whatsapp",
    href: "https://wa.me/6285887888157",
  },
  {
    name: "Facebook",
    username: "fajarnurprasetyo.2",
    icon: "facebook",
    href: "https://facebook.com/fajarnurprasetyo.2",
  },
  {
    name: "Instagram",
    username: "@fajarnurprasetyo.2",
    icon: "instagram",
    href: "https://instagram.com/fajarnurprasetyo.2",
  },
  {
    name: "Threads",
    username: "@fajarnurprasetyo.2",
    icon: "threads",
    href: "https://threads.com/@fajarnurprasetyo.2",
  },
  {
    name: "X",
    username: "@_fajar_np_",
    icon: "x",
    href: "https://x.com/_fajar_np_",
  },
]

type SocialIconName = (typeof socialLinks)[number]["icon"]

function SocialIcon({ name }: { name: SocialIconName }) {
  const iconPaths: Record<SocialIconName, ReactNode> = {
    facebook: (
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V3.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.3V13h2.8v8h3.4Z" />
    ),
    instagram: (
      <>
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="17.7" cy="6.5" r="1.1" />
      </>
    ),
    whatsapp: (
      <>
        <path
          d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3.8 20l1.2-4.1a8.2 8.2 0 1 1 15.2-4.2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M8.6 8.1c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.9c.1.2.1.4 0 .6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.3.6-.1.6-.5 1.4-1.1 1.7-.6.4-1.4.6-2.3.3-1-.3-2.3-.8-3.7-2.1-1.1-1-1.9-2.3-2.2-3.3-.3-1 .1-2.1.5-2.7Z" />
      </>
    ),
    github: (
      <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-4.8 0-1 .4-1.8 1-2.4-.1-.3-.4-1.3.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.2.2 2.2.1 2.5.6.6 1 1.4 1 2.4 0 3.7-2.3 4.5-4.5 4.8.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" />
    ),
    x: (
      <path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.8 6.2 21H3l7.3-8.4L2.8 3h6.5l4.4 5.8L18.9 3Zm-1.1 16h1.7L8.3 4.9H6.5L17.8 19Z" />
    ),
    threads: (
      <path d="M12.1 2.5c-5.8 0-9.4 3.9-9.4 9.7 0 5.7 3.5 9.3 9.1 9.3 4.3 0 7.3-2.3 7.3-5.8 0-2.6-1.8-4.4-4.9-5.1-.2-2.1-1.2-3.2-2.9-3.2-1.3 0-2.3.8-2.7 2.1l2.1.7c.1-.5.3-.8.7-.8.6 0 .8.6.9 1.2-3.3-.1-5.4 1.4-5.4 4 0 2.1 1.5 3.5 3.7 3.5 2.5 0 4-1.7 4.5-4.3 1.2.5 1.8 1.2 1.8 2.2 0 2.1-2 3.5-5.1 3.5-4.3 0-6.9-2.8-6.9-7.5 0-4.7 2.8-7.7 7.2-7.7 2.2 0 4.1.7 5.7 2.2l1.5-1.6c-2-1.8-4.2-2.6-7.2-2.6Zm-1.4 13c0-1.1 1-1.8 2.7-1.8h.7c-.2 1.7-1 2.7-2.2 2.7-.8 0-1.2-.3-1.2-.9Z" />
    ),
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px] shrink-0"
      fill="currentColor"
    >
      {iconPaths[name]}
    </svg>
  )
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="w-4 h-4">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="w-4 h-4">
      <path
        d="M3.5 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  )
}

function getStoredTheme() {
  try {
    return window.localStorage.getItem("theme") === "dark"
  } catch (error) {
    console.error("Unable to read the saved theme from local storage.", error)
    return false
  }
}

function App() {
  const [isDark, setIsDark] = useState(getStoredTheme)
  const [projectIndex, setProjectIndex] = useState(0)
  const [isCarouselHovered, setIsCarouselHovered] = useState(false)
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  })

  useEffect(() => {
    try {
      window.localStorage.setItem("theme", isDark ? "dark" : "light")
    } catch (error) {
      console.error("Unable to save the selected theme to local storage.", error)
    }
  }, [isDark])

  useEffect(() => {
    if (!emblaApi) return

    const updateProjectIndex = () => {
      setProjectIndex(emblaApi.selectedScrollSnap() % projects.length)
    }

    updateProjectIndex()
    emblaApi.on("select", updateProjectIndex)
    emblaApi.on("reInit", updateProjectIndex)

    return () => {
      emblaApi.off("select", updateProjectIndex)
      emblaApi.off("reInit", updateProjectIndex)
    }
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi || isCarouselHovered) return

    const intervalId = window.setInterval(() => {
      emblaApi.scrollNext()
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [emblaApi, isCarouselHovered])

  useEffect(() => {
    const root = document.documentElement
    const progressBar = document.querySelector<HTMLElement>(".scroll-progress")
    let frame = 0

    const updateScrollProgress = () => {
      frame = 0
      const maxScroll = root.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0
      progressBar?.style.setProperty("--scroll-progress", `${progress * 100}%`)
    }

    const scheduleScrollProgress = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollProgress)
    }

    updateScrollProgress()
    window.addEventListener("scroll", scheduleScrollProgress, { passive: true })
    window.addEventListener("resize", scheduleScrollProgress)

    return () => {
      window.removeEventListener("scroll", scheduleScrollProgress)
      window.removeEventListener("resize", scheduleScrollProgress)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      className={`site-shell relative isolate min-h-screen overflow-x-clip transition-colors duration-500 ${
        isDark ? "bg-[#141713] text-[#f4f2e9]" : "bg-[#f7f6f2] text-[#20251f]"
      }${isDark ? " dark" : ""}`}
    >
      <div className="scroll-progress" aria-hidden="true" />
      <header className="top-0 z-50 sticky bg-[#f7f6f2]/70 dark:bg-[#141713]/70 backdrop-blur-md border-black/[0.06] dark:border-white/[0.08] border-b w-full site-header">
        <div className="flex justify-between items-center mx-auto px-5 sm:px-8 lg:px-12 py-3.5 w-full max-w-[1320px]">
          <a
            href="#home"
            className="group flex items-center gap-2.5 font-semibold text-[15px] tracking-[-0.04em]"
            aria-label="Fajar, kembali ke beranda"
          >
            <span className="place-items-center grid bg-[#8fb2ff] rounded-full w-8 h-8 font-bold text-[#20251f] text-sm group-hover:rotate-12 transition-transform">
              f.
            </span>
            <span>Fajar Nur Prasetyo</span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden sm:flex items-center gap-9 text-[13px]"
          >
            <a
              className="opacity-65 hover:opacity-100 transition-opacity"
              href="#work"
            >
              Karya
            </a>
            <a
              className="opacity-65 hover:opacity-100 transition-opacity"
              href="#skills"
            >
              Kemampuan
            </a>
            <a
              className="opacity-65 hover:opacity-100 transition-opacity"
              href="#about"
            >
              Tentang
            </a>
            <a
              className="opacity-65 hover:opacity-100 transition-opacity"
              href="#contact"
            >
              Kontak
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={
                isDark ? "Ganti ke tema terang" : "Ganti ke tema gelap"
              }
              aria-pressed={isDark}
              onClick={() => setIsDark((current) => !current)}
              className={`relative grid h-10 w-10 place-items-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                isDark
                  ? "border-white/15 bg-white/5 text-[#8fb2ff] hover:bg-white/10"
                  : "border-black/10 bg-white/70 text-[#20251f] hover:bg-white"
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className={`pointer-events-none absolute h-[18px] w-[18px] transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isDark
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-75 opacity-0"
                }`}
              >
                <circle
                  cx="10"
                  cy="10"
                  r="3.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2m14-5.8-1.4 1.4m-8.8 8.8-1.4 1.4m11.6 0-1.4-1.4m-8.8-8.8L4.2 4.2"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className={`pointer-events-none absolute h-[18px] w-[18px] transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isDark
                    ? "rotate-90 scale-75 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
              >
                <path
                  d="M16.4 12.2A7 7 0 0 1 7.8 3.6a7 7 0 1 0 8.6 8.6Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <a
              href="#contact"
              className="group isolate relative flex items-center gap-2 bg-[#20251f] dark:bg-[#8fb2ff] px-4 sm:px-5 border border-white/10 dark:border-[#20251f]/10 rounded-full h-10 overflow-hidden font-medium text-[12px] text-white sm:text-[13px] dark:text-[#20251f] transition-all hover:-translate-y-0.5 duration-300 talk-cta"
            >
              <span className="z-10 relative">Let&apos;s talk</span>
              <span className="z-10 relative transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 duration-300">
                <ArrowIcon diagonal />
              </span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section
          id="home"
          className="items-center gap-12 md:gap-8 grid md:grid-cols-[1.05fr_0.95fr] mx-auto px-5 sm:px-8 lg:px-12 pt-16 md:pt-20 pb-20 md:pb-28 w-full max-w-[1320px] min-h-[650px] hero-section"
        >
          <div className="z-10 relative hero-copy">
            <div className="inline-flex items-center gap-2.5 mb-8 px-3.5 py-2 border border-black/10 dark:border-white/15 rounded-full font-medium text-[10px] uppercase tracking-[0.16em]">
              <span className="relative flex w-2 h-2">
                <span className="inline-flex absolute bg-[#527de0] opacity-60 rounded-full w-full h-full animate-ping" />
                <span className="inline-flex relative bg-[#527de0] rounded-full w-2 h-2" />
              </span>
              Available for select projects
              <span className="ml-1 pl-2 border-current/20 border-l text-[#858980] dark:text-white/45">
                2026
              </span>
            </div>
            <h1 className="max-w-[740px] font-medium text-[clamp(3.35rem,8vw,7.3rem)] leading-[0.94] tracking-[-0.075em]">
              Building the systems behind{" "}
              <span className="font-serif font-normal text-[#416bd8] dark:text-[#8fb2ff] italic">
                digital experiences.
              </span>
            </h1>
            <p className="mt-7 max-w-[440px] text-[#656961] text-[15px] dark:text-[#a9aea2] sm:text-base leading-7">
              Halo, saya Fajar — developer yang membangun berbagai produk
              digital seperti website, aplikasi, hingga game. Saya senang
              merancang dan mengembangkan sistem secara menyeluruh dari balik
              layar hingga siap digunakan.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-9">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 bg-[#8fb2ff] hover:bg-[#b0c8ff] px-5 rounded-full h-12 font-semibold text-[#20251f] text-[13px] transition-all hover:-translate-y-0.5"
              >
                Lihat karya
                <span className="transition-transform group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
              <a
                href="#about"
                className="inline-flex items-center hover:bg-black/5 dark:hover:bg-white/5 px-5 rounded-full h-12 font-medium text-[13px] transition-colors"
              >
                Kenali saya
              </a>
            </div>
            <div className="flex items-center gap-4 mt-14 font-medium text-[#858980] text-[11px] uppercase tracking-[0.15em]">
              <span className="bg-[#aeb1a8] w-9 h-px" />
              Scroll to explore
              <span
                aria-hidden="true"
                className="text-[#416bd8] scroll-cue-arrow"
              >
                ↓
              </span>
            </div>
          </div>

          <div className="group relative mx-auto md:mr-2 md:ml-auto w-full max-w-[510px] hero-visual">
            <div className="-top-5 sm:-top-6 -right-3 sm:-right-5 z-10 absolute place-items-center grid bg-[#8fb2ff] shadow-lg border border-[#20251f]/10 rounded-full w-[82px] sm:w-[96px] h-[82px] sm:h-[96px] font-semibold text-[#20251f] text-[9px] text-center uppercase leading-[1.35] tracking-[0.1em] -rotate-12 group-hover:rotate-0 transition-transform duration-500">
              <span>
                Build
                <br />
                from within
                <br />
                <span className="text-base">✳</span>
              </span>
            </div>
            <div className="relative rounded-[2rem] sm:rounded-[2.5rem] aspect-[1.08/1] overflow-hidden hero-canvas">
              <div className="absolute inset-0 hero-canvas-grid" />
              <div className="top-[8%] left-[8%] absolute flex items-center gap-2 font-mono text-[9px] text-white/55 uppercase tracking-[0.18em]">
                <span className="bg-[#8fb2ff] shadow-[0_0_12px_#8fb2ff] rounded-full w-1.5 h-1.5" />
                Digital craft / 001
              </div>
              <div className="top-1/2 left-1/2 absolute border border-white/10 rounded-full w-[72%] h-[72%] -translate-x-1/2 -translate-y-1/2 hero-orbit hero-orbit--outer" />
              <div className="top-1/2 left-1/2 absolute border border-[#8fb2ff]/30 rounded-full w-[82%] h-[54%] -translate-x-1/2 -translate-y-1/2 hero-orbit hero-orbit--inner" />
              <div className="top-1/2 left-1/2 absolute rounded-full w-[34%] h-[34%] -translate-x-1/2 -translate-y-1/2 hero-core" />
              <div className="top-[34%] left-[22%] absolute bg-[#8fb2ff] shadow-[0_0_18px_#8fb2ff] rounded-full w-2 h-2" />
              <div className="top-[58%] right-[20%] absolute bg-white/75 shadow-[0_0_12px_white] rounded-full w-1.5 h-1.5" />
              <div className="bottom-[8%] left-[8%] absolute font-mono text-[9px] text-white/45 uppercase leading-[1.8] tracking-[0.14em]">
                Human first
                <br />
                <span className="text-white/75">Always in progress</span>
              </div>
              <div className="right-[8%] bottom-[8%] absolute font-mono text-[9px] text-white/45">
                ID — 01
              </div>
              <div className="top-[12%] right-[11%] absolute border border-white/20 rounded-full w-7 h-7 hero-crosshair" />
            </div>
            <div className="-bottom-5 -left-2 sm:-left-8 absolute bg-[#f7f6f2]/90 dark:bg-[#242821]/90 shadow-xl backdrop-blur-md px-4 py-3 border border-black/5 dark:border-white/10 rounded-xl hero-note">
              <p className="text-[#858980] text-[9px] uppercase tracking-[0.16em]">
                Currently exploring
              </p>
              <p className="mt-1 font-medium text-[12px]">
                Backend systems & architecture
              </p>
            </div>
          </div>
        </section>

        <section
          id="work"
          className="border-black/10 dark:border-white/10 border-t"
        >
          <div className="mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28 w-full max-w-[1320px]">
            <div className="flex justify-between items-end gap-5 mb-10 sm:mb-14">
              <div>
                <p className="mb-3 font-semibold text-[#416bd8] text-[10px] dark:text-[#8fb2ff] uppercase tracking-[0.2em]">
                  A few things I made
                </p>
                <h2 className="font-medium text-4xl sm:text-5xl tracking-[-0.06em]">
                  Selected work
                  <span className="text-[#416bd8] dark:text-[#8fb2ff]">.</span>
                </h2>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <button
                  type="button"
                  aria-label="Project sebelumnya"
                  onClick={() => emblaApi?.scrollPrev()}
                  className="place-items-center grid hover:bg-black/[0.04] dark:hover:bg-white/[0.07] border border-black/10 dark:border-white/15 rounded-full w-10 h-10 transition-all hover:-translate-x-0.5"
                >
                  <span className="-rotate-180">
                    <ArrowIcon />
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Project berikutnya"
                  onClick={() => emblaApi?.scrollNext()}
                  className="place-items-center grid hover:bg-black/[0.04] dark:hover:bg-white/[0.07] border border-black/10 dark:border-white/15 rounded-full w-10 h-10 transition-all hover:translate-x-0.5"
                >
                  <ArrowIcon />
                </button>
              </div>
            </div>

            <div
              ref={emblaRef}
              className="relative -mx-12 px-6 py-5 overflow-hidden carousel-container"
              role="region"
              aria-roledescription="carousel"
              aria-label="Selected work"
              onPointerEnter={() => setIsCarouselHovered(true)}
              onPointerLeave={() => setIsCarouselHovered(false)}
            >
              <div className="flex touch-pan-y">
                {carouselProjects.map((project, index) => (
                  <div
                    className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333333%] px-6 min-w-0"
                    key={`${project.number}-${index}`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${Number(project.number)} dari ${projects.length}`}
                  >
                    <a
                      className="group block project-card"
                      href="#contact"
                      aria-label={`Tanya tentang project ${project.name}`}
                    >
                      <div
                        className={`project-art relative aspect-[1.32/1] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] ${project.artwork === "forma" ? "bg-[#dce4ce]" : "bg-[#e7d7ca]"}`}
                      >
                        {project.artwork === "forma" ? (
                          <div className="absolute inset-0 bg-[#dce4ce] overflow-hidden group-hover:scale-[1.03] transition-transform duration-700">
                            <div className="-top-[20%] right-[2%] absolute bg-[#d2aa84] rounded-[48%] w-[57%] h-[78%] -rotate-[18deg]" />
                            <div className="right-[10%] -bottom-[28%] absolute bg-[#747c66] rounded-[48%] w-[78%] h-[76%] rotate-[17deg]" />
                            <div className="top-[12%] left-[9%] absolute text-[#53604d] text-[9px] uppercase tracking-[0.2em]">
                              forma / objects for living
                            </div>
                            <div className="top-[32%] left-[10%] z-10 absolute max-w-[54%] font-medium text-[#293326] text-[clamp(1.25rem,4vw,3rem)] leading-[0.86] tracking-[-0.09em]">
                              Live a<br />
                              <span className="font-serif font-normal italic">
                                little
                              </span>
                              <br />
                              lighter.
                            </div>
                            <div className="right-[10%] bottom-[12%] z-10 absolute place-items-center grid bg-[#f2f1e8] rounded-full w-14 h-14 text-[#747c66] text-2xl -rotate-12">
                              ✳
                            </div>
                          </div>
                        ) : project.artwork === "offscript" ? (
                          <div className="absolute inset-0 bg-[#c4c0dc] overflow-hidden group-hover:scale-[1.03] transition-transform duration-700">
                            <div className="-top-[18%] -right-[8%] absolute bg-[#f9a47a] rounded-[48%] w-[62%] h-[85%] rotate-[18deg]" />
                            <div className="-bottom-[23%] -left-[3%] absolute bg-[#3f3c67] rounded-[48%] w-[75%] h-[78%] -rotate-[20deg]" />
                            <div className="top-[12%] left-[9%] absolute text-[#3f3c67] text-[9px] uppercase tracking-[0.2em]">
                              offscript / create your own path
                            </div>
                            <div className="top-[30%] left-[10%] z-10 absolute max-w-[54%] font-medium text-[#f7f1e8] text-[clamp(1.25rem,4vw,3rem)] leading-[0.82] tracking-[-0.09em]">
                              Make
                              <br />
                              your
                              <br />
                              <span className="font-serif font-normal italic">
                                own
                              </span>
                              <br />
                              rules.
                            </div>
                            <div className="right-[10%] bottom-[12%] z-10 absolute place-items-center grid bg-[#8fb2ff] rounded-full w-14 h-14 text-[#3f3c67] text-2xl rotate-12">
                              ↗
                            </div>
                          </div>
                        ) : (
                          <div className="absolute inset-0 bg-[#e6e9e1] dark:bg-[#252a23] overflow-hidden group-hover:scale-[1.03] transition-transform duration-700">
                            <div className="-top-[18%] -right-[10%] absolute bg-[#dce4ce] dark:bg-[#353d30] rounded-full w-[65%] h-[75%]" />
                            <div className="-bottom-[32%] -left-[10%] absolute bg-[#8fb2ff]/70 rounded-full w-[75%] h-[72%]" />
                            <div className="top-[12%] left-[10%] absolute text-[#656961] text-[9px] dark:text-[#c2c8bc] uppercase tracking-[0.2em]">
                              FNP / in progress
                            </div>
                            <div className="top-[38%] left-[10%] z-10 absolute max-w-[70%] font-medium text-[#20251f] text-[clamp(1.7rem,4vw,3rem)] dark:text-[#f4f2e9] leading-[0.9] tracking-[-0.08em]">
                              Something
                              <br />
                              new is
                              <br />
                              <span className="font-serif font-normal italic">
                                taking shape.
                              </span>
                            </div>
                            <div className="right-[10%] bottom-[12%] z-10 absolute place-items-center grid bg-[#f7f6f2] dark:bg-[#141713] rounded-full w-12 h-12 text-[#416bd8] dark:text-[#8fb2ff] rotate-12">
                              <ArrowIcon diagonal />
                            </div>
                          </div>
                        )}
                        <span className="right-4 bottom-4 absolute place-items-center grid bg-[#f7f6f2] opacity-0 group-hover:opacity-100 rounded-full w-10 h-10 text-[#20251f] transition-all translate-y-2 group-hover:translate-y-0 duration-300">
                          <ArrowIcon diagonal />
                        </span>
                      </div>
                      <div className="flex justify-between items-start gap-4 px-1 pt-4">
                        <div>
                          <h3 className="font-medium text-lg tracking-[-0.04em]">
                            {project.name}
                          </h3>
                          <p className="mt-1 text-[#777c73] text-[12px] dark:text-[#a9aea2]">
                            {project.type}
                          </p>
                        </div>
                        <span className="pt-1 text-[#858980] text-[11px]">
                          {project.number}
                        </span>
                      </div>
                      <p className="px-1 pt-2 text-[#656961] text-[13px] dark:text-[#a9aea2]">
                        {project.description}
                      </p>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="flex justify-center items-center gap-2 mt-7"
              aria-label="Navigasi project"
            >
              {projects.map((project, index) => (
                <button
                  key={project.number}
                  type="button"
                  aria-label={`Tampilkan project ${project.name}`}
                  aria-current={projectIndex === index ? "true" : undefined}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    projectIndex === index
                      ? "w-8 bg-[#416bd8] dark:bg-[#8fb2ff]"
                      : "w-1.5 bg-black/20 hover:bg-black/40 dark:bg-white/20 dark:hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="border-black/10 dark:border-white/10 border-t"
        >
          <div className="gap-10 md:gap-20 grid md:grid-cols-[0.7fr_1.3fr] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28 w-full max-w-[1320px]">
            <div>
              <p className="mb-3 font-semibold text-[#416bd8] text-[10px] dark:text-[#8fb2ff] uppercase tracking-[0.2em]">
                Skills & toolkit
              </p>
              <h2 className="font-medium text-4xl sm:text-5xl leading-[1.05] tracking-[-0.06em]">
                Things I work
                <br />
                with
                <span className="text-[#416bd8] dark:text-[#8fb2ff]">.</span>
              </h2>
              <p className="mt-5 max-w-[340px] text-[#656961] dark:text-[#a9aea2] text-sm leading-6">
                Dari backend dan API hingga web, aplikasi, serta game.
              </p>
              <p className="mt-5 max-w-[340px] text-[#858980] text-[11px] dark:text-[#a9aea2] leading-5">
                Level dan progress bar ini masih contoh sementara, silakan
                sesuaikan nanti.
              </p>
            </div>
            <div className="gap-x-10 gap-y-7 grid sm:grid-cols-2 md:pt-2">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center gap-3 mb-2">
                    <h3 className="font-medium text-[13px]">{skill.name}</h3>
                    <span className="px-2.5 py-1 border border-black/10 dark:border-white/15 rounded-full font-medium text-[#656961] text-[9px] dark:text-[#a9aea2] uppercase tracking-[0.1em]">
                      {getSkillLabel(skill.level)}
                    </span>
                  </div>
                  <SkillProgress name={skill.name} level={skill.level} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="gap-8 md:gap-20 grid md:grid-cols-[0.7fr_1.3fr] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28 w-full max-w-[1320px]"
        >
          <div>
            <p className="mb-3 font-semibold text-[#416bd8] text-[10px] dark:text-[#8fb2ff] uppercase tracking-[0.2em]">
              A little about me
            </p>
            <h2 className="font-medium text-4xl sm:text-5xl leading-[1.05] tracking-[-0.06em]">
              Curious by nature.
              <br />
              Building beyond the interface.
            </h2>
          </div>
          <div className="md:pt-7 max-w-[600px]">
            <p className="text-[#656961] dark:text-[#a9aea2] text-lg leading-8">
              Saya menikmati mengurai masalah dan membangun fondasi di balik
              produk digital—mulai dari logika backend dan API hingga sistem
              yang menggerakkan website, aplikasi, dan game.
            </p>
            <div className="flex flex-wrap gap-2 mt-7">
              {[
                "Backend development",
                "API & systems",
                "Web & apps",
                "Game development",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-2 border border-black/10 dark:border-white/15 rounded-full text-[11px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 sm:py-10 border-black/10 border-y dark:border-white/10">
          <div
            className="overflow-hidden"
            role="region"
            aria-label="Bahasa pemrograman yang digunakan"
          >
            <Marquee
              className="overflow-hidden"
              direction="left"
              loop={0}
              pauseOnHover
              speed={40}
              autoFill
            >
              <div
                className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14"
                role="list"
              >
                {partnerLanguages.map((language) => (
                  <div
                    className="flex items-center gap-3 text-[#656961] dark:text-[#a9aea2] shrink-0"
                    key={language.title}
                    role="listitem"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="w-6 h-6"
                      fill={`#${language.hex}`}
                    >
                      <path d={language.path} />
                    </svg>
                    <span className="font-medium text-sm tracking-[-0.02em]">
                      {language.title}
                    </span>
                  </div>
                ))}
              </div>
            </Marquee>
          </div>
        </section>

        <section
          id="contact"
          className="mx-auto px-5 sm:px-8 lg:px-12 pt-16 md:pt-20 pb-20 md:pb-28 w-full max-w-[1320px]"
        >
          <div className="relative gap-8 md:gap-4 grid md:grid-cols-[1fr_0.9fr] bg-[#8fb2ff] px-6 sm:px-12 md:px-16 py-12 sm:py-16 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden text-[#20251f]">
            <div className="-top-28 sm:top-[-55%] -right-12 sm:right-[8%] absolute border border-[#20251f]/10 rounded-full w-72 h-72 pointer-events-none" />
            <div className="-top-20 sm:top-[-35%] -right-2 sm:right-[13%] absolute border border-[#20251f]/10 rounded-full w-52 h-52 pointer-events-none" />
            <div className="z-10 relative">
              <p className="mb-4 font-semibold text-[10px] uppercase tracking-[0.2em]">
                Have something in mind?
              </p>
              <h2 className="max-w-[600px] font-medium text-[clamp(2.6rem,7vw,5.7rem)] leading-[0.95] tracking-[-0.075em]">
                Let&apos;s make it
                <br className="sm:hidden" /> happen
                <span className="font-serif italic">.</span>
              </h2>
              <a
                href="mailto:?subject=Let%27s%20work%20together"
                className="group inline-flex items-center gap-3 bg-[#20251f] mt-8 px-5 rounded-full h-12 font-medium text-[13px] text-white transition-transform hover:-translate-y-0.5"
              >
                Say hello
                <span className="transition-transform group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
            </div>
            <div className="z-10 relative md:flex md:flex-col md:justify-center">
              <p className="mb-4 font-semibold text-[10px] uppercase tracking-[0.2em]">
                Find me around the web
              </p>
              <div className="gap-2.5 sm:gap-3 grid grid-cols-2">
                {socialLinks.map((social) => {
                  const content = (
                    <>
                      <span className="place-items-center grid bg-[#20251f]/[0.07] rounded-full w-8 h-8 shrink-0">
                        <SocialIcon name={social.icon} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-[11px] sm:text-[12px] truncate">
                          {social.name}
                        </span>
                        <span className="block text-[#20251f]/60 text-[9px] sm:text-[10px] truncate">
                          {social.username}
                        </span>
                      </span>
                      {social.href && (
                        <span className="hidden sm:inline ml-auto text-[#20251f]/55 text-[12px] shrink-0">
                          ↗
                        </span>
                      )}
                    </>
                  )

                  return social.href ? (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-white/25 hover:bg-white/55 p-2.5 sm:p-3 border border-[#20251f]/10 rounded-xl focus-visible:outline-[#20251f] min-w-0 min-h-[72px] sm:min-h-[80px] transition-all duration-200 social-link"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={social.name}
                      className="flex items-center gap-2 bg-white/10 opacity-65 p-2.5 sm:p-3 border border-[#20251f]/10 rounded-xl min-w-0 min-h-[72px] sm:min-h-[80px]"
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

      <footer className="flex justify-between sm:items-center gap-3 mx-auto px-5 sm:px-8 lg:px-12 py-6 border-black/10 dark:border-white/10 border-t w-full max-w-[1320px] text-[#777c73] text-[11px] dark:text-[#a9aea2]">
        <span>© 2026 Fajar Nur Prasetyo</span>
        <a href="#home" className="hover:text-current transition-colors">
          Back to top ↑
        </a>
      </footer>
    </div>
  )
}

export default App
