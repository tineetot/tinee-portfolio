import { Fragment, useEffect, useRef, useState } from 'react'
import { FaDatabase, FaEnvelope, FaGithub, FaJava, FaLinkedin } from 'react-icons/fa'
import {
  SiAndroidstudio,
  SiCss,
  SiDiagramsdotnet,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGooglecolab,
  SiHtml5,
  SiJavascript,
  SiNumpy,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import skyImage from './assets/sky/sky-red.jpg'

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim()

const technologyNames = {
  javaScript: 'JavaScript',
  typeScript: 'TypeScript',
  java: 'Java',
  python: 'Python',
  sql: 'SQL',
  html: 'HTML',
  css: 'CSS',
  react: 'React',
  vite: 'Vite',
  tailwindCss: 'Tailwind CSS',
  firebase: 'Firebase',
  numpy: 'NumPy',
  git: 'Git',
  github: 'GitHub',
  vsCode: 'VS Code',
  figma: 'Figma',
  androidStudio: 'Android Studio',
  googleColab: 'Google Colab',
  drawIo: 'Draw.io',
}

const technologyIcons = {
  javaScript: SiJavascript,
  typeScript: SiTypescript,
  java: FaJava,
  python: SiPython,
  sql: FaDatabase,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  vite: SiVite,
  tailwindCss: SiTailwindcss,
  firebase: SiFirebase,
  numpy: SiNumpy,
  git: SiGit,
  github: SiGithub,
  vsCode: VscVscode,
  figma: SiFigma,
  androidStudio: SiAndroidstudio,
  googleColab: SiGooglecolab,
  drawIo: SiDiagramsdotnet,
}

const quickSignalTechnologies = [
  'javaScript',
  'typeScript',
  'java',
  'python',
  'sql',
  'react',
  'tailwindCss',
  'firebase',
]

const technologyGroups = [
  { name: 'Languages', technologies: ['java', 'python', 'javaScript', 'typeScript', 'sql'] },
  { name: 'Web', technologies: ['html', 'css', 'react', 'vite', 'tailwindCss', 'firebase'] },
  { name: 'Libraries', technologies: ['numpy'] },
  {
    name: 'Tools',
    technologies: ['git', 'github', 'vsCode', 'figma', 'androidStudio', 'googleColab', 'drawIo'],
  },
]

function TechnologyList({ technologies, label = 'Technology stack' }) {
  return (
    <ul
      className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3"
      aria-label={label}
    >
      {technologies.map((technology) => {
        const Icon = technologyIcons[technology]
        return (
          <li
            key={technology}
            className="flex min-h-8 items-center gap-2 font-display text-sm text-[#672331] sm:text-base"
          >
            <Icon
              aria-hidden="true"
              focusable="false"
              className="size-5 shrink-0 text-[#b72d40]"
            />
            <span>{technologyNames[technology]}</span>
          </li>
        )
      })}
    </ul>
  )
}

function ContactLinks({ className = '' }) {
  const links = [
    {
      label: 'GitHub',
      href: 'https://github.com/tineetot',
      external: true,
      icon: FaGithub,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kristineborres/',
      external: true,
      icon: FaLinkedin,
    },
    ...(contactEmail
      ? [{ label: 'Email', href: `mailto:${contactEmail}`, icon: FaEnvelope }]
      : []),
  ]

  return (
    <nav aria-label="Contact links" className={className}>
      <ul className="flex flex-wrap gap-2">
        {links.map(({ label, href, external, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="inline-flex min-h-12 items-center justify-center gap-2 border-2 border-[#b72d40] bg-[#fff8e9] px-4 py-2 font-display text-sm text-[#672331] no-underline transition-colors hover:border-[#702233] hover:bg-[#f2bb68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#702233] focus-visible:ring-2 focus-visible:ring-[#f2bb68] motion-reduce:transition-none"
            >
              <Icon
                aria-hidden="true"
                focusable="false"
                className="size-4 shrink-0 text-[#b72d40]"
              />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ViewMasthead({ isPlain = false, onSwitch }) {
  return (
    <div className="absolute inset-x-4 top-4 z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 sm:inset-x-8 sm:top-6">
      <p
        className={`pixel-small-text ${
          isPlain ? '' : 'pixel-small-text--on-dark'
        } hidden font-display text-xs tracking-wide min-[380px]:block ${
          isPlain ? 'text-[#672331]' : 'text-white'
        } sm:text-sm`}
      >
        TINE / PORTFOLIO DESKTOP
      </p>
      <button
        type="button"
        onClick={onSwitch}
        className={`masthead-switch ml-auto shrink-0 whitespace-nowrap border border-white/80 bg-[#8e2638] px-3 py-2 text-sm font-semibold text-white underline decoration-white/70 underline-offset-4 transition-colors hover:bg-[#762132] focus-visible:outline-2 focus-visible:outline-offset-4 ${
          isPlain
            ? 'focus-visible:outline-[#8e2638]'
            : 'focus-visible:outline-white'
        } motion-reduce:transition-none`}
      >
        {isPlain ? 'Switch to interactive view' : 'Switch to plain view'}
      </button>
    </div>
  )
}

function PixelCursorTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const colors = ['#702233', '#f2bb68', '#f25563', '#fff8e9']
    const maxParticles = 32
    const lifetime = 480
    const particles = []
    let enabled = false
    let frameId = null
    let pixelRatio = 1

    function resizeCanvas() {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * pixelRatio)
      canvas.height = Math.round(window.innerHeight * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    function clearParticle(particle) {
      if (!particle.wasPainted) return
      context.clearRect(
        particle.x - 1,
        particle.y - 1,
        particle.size + 2,
        particle.size + 2,
      )
      particle.wasPainted = false
    }

    function drawFrame(timestamp) {
      frameId = null
      if (!enabled) return

      particles.forEach(clearParticle)
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index]
        const progress = (timestamp - particle.createdAt) / lifetime

        if (progress >= 1) {
          particles.splice(index, 1)
          continue
        }

        context.globalAlpha = 1 - Math.floor(progress * 4) / 4
        context.fillStyle = particle.color
        context.fillRect(particle.x, particle.y, particle.size, particle.size)
        particle.wasPainted = true
      }
      context.globalAlpha = 1

      if (particles.length > 0) {
        frameId = window.requestAnimationFrame(drawFrame)
      }
    }

    function handlePointerMove(event) {
      if (!enabled || event.pointerType !== 'mouse') return

      for (let index = 0; index < 2; index += 1) {
        if (particles.length >= maxParticles) {
          clearParticle(particles.shift())
        }
        particles.push({
          x: event.clientX + (Math.random() - 0.5) * 12,
          y: event.clientY + (Math.random() - 0.5) * 12,
          size: 2 + Math.floor(Math.random() * 2),
          color: colors[Math.floor(Math.random() * colors.length)],
          createdAt: performance.now(),
        })
      }

      if (frameId === null) {
        frameId = window.requestAnimationFrame(drawFrame)
      }
    }

    function enableTrail() {
      if (enabled) return
      enabled = true
      resizeCanvas()
      canvas.style.visibility = 'visible'
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('resize', resizeCanvas)
    }

    function disableTrail() {
      if (!enabled) return
      enabled = false
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', resizeCanvas)
      if (frameId !== null) window.cancelAnimationFrame(frameId)
      frameId = null
      particles.length = 0
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
      canvas.style.visibility = 'hidden'
    }

    function syncPreferences() {
      if (pointerQuery.matches && !reducedMotionQuery.matches) {
        enableTrail()
      } else {
        disableTrail()
      }
    }

    pointerQuery.addEventListener('change', syncPreferences)
    reducedMotionQuery.addEventListener('change', syncPreferences)
    syncPreferences()

    return () => {
      disableTrail()
      pointerQuery.removeEventListener('change', syncPreferences)
      reducedMotionQuery.removeEventListener('change', syncPreferences)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pixel-cursor-trail"
      aria-hidden="true"
      tabIndex="-1"
    />
  )
}

function PlainView({ onSwitchToInteractive, plainTitleRef }) {
  return (
    <main
      id="plain-view"
      aria-labelledby="plain-view-title"
      className="relative min-h-svh bg-[#fff8e9] px-5 pb-14 pt-24 text-[#352025] sm:px-8 sm:pb-16"
    >
      <ViewMasthead isPlain onSwitch={onSwitchToInteractive} />
      <div className="mx-auto max-w-3xl">
        <h1
          ref={plainTitleRef}
          id="plain-view-title"
          tabIndex="-1"
          className="font-display text-3xl leading-tight text-[#8e2638] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8e2638] sm:text-4xl"
        >
          Plain view
        </h1>
        <p className="mt-4 max-w-[65ch] text-base leading-7 sm:text-lg">
          Kristine Joice Borres, known as Tine, is a 2nd-year BS Information
          Technology student specializing in Mobile and Web Applications at
          National University - Mall of Asia (NU MOA), and a DOST-SEI Merit
          Scholar.
        </p>
        <p className="mt-3 max-w-[65ch] text-base leading-7 sm:text-lg">
          Her focus is software and AI/ML engineering.
        </p>
        <ContactLinks className="mt-6" />
        <div className="mt-8 border-t border-[#d9b8ad] pt-6">
          <h3 className="font-display text-xl text-[#672331] sm:text-2xl">
            Technology stack
          </h3>
          <div className="mt-4 space-y-5">
            {technologyGroups.map(({ name, technologies }) => (
              <section key={name}>
                <h4 className="pixel-small-text font-display text-sm tracking-wide text-[#672331]">
                  {name}
                </h4>
                <TechnologyList technologies={technologies} label={name} />
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

function WindowBar({ title }) {
  return (
    <div className="flex min-h-11 items-center justify-between border-b-2 border-[#7d2838] bg-[#f7e8d2] px-4">
      <p className="pixel-small-text font-display text-sm text-[#672331] sm:text-base">
        {title}
      </p>
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="size-2.5 border border-[#8e2638] bg-[#f25563]" />
        <span className="size-2.5 border border-[#8e2638] bg-[#f2bb68]" />
        <span className="size-2.5 border border-[#8e2638] bg-[#fff8e9]" />
      </div>
    </div>
  )
}

function PixelSky() {
  return (
    <div
      className="pixel-sky"
      style={{ backgroundImage: `url("${skyImage}")` }}
      aria-hidden="true"
    />
  )
}

function BootScreen({
  onStart,
  onSwitchToPlain,
  startButtonRef,
  welcomeTitleRef,
}) {
  return (
    <main className="boot-screen pixel-wallpaper relative flex min-h-svh items-center justify-center px-4 pb-10 pt-20 sm:px-8 sm:pb-14">
      <PixelSky />
      <ViewMasthead onSwitch={onSwitchToPlain} />

      <section
        aria-labelledby="welcome-title"
        className="welcome-window w-full max-w-3xl border-2 border-white bg-[#fff8e9] text-[#352025]"
      >
        <WindowBar title="WELCOME" />
        <div className="p-5 sm:p-8 lg:p-10">
          <h1
            ref={welcomeTitleRef}
            id="welcome-title"
            tabIndex="0"
            aria-label="Kristine Joice Borres"
            className="welcome-name max-w-[18ch] break-words font-display text-[clamp(2rem,7vw,3.8rem)] leading-[1.08] tracking-[-0.035em] text-[#8e2638] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8e2638]"
          >
            {'Kristine Joice Borres'.split(' ').map((word, wordIndex) => (
              <Fragment key={`${word}-${wordIndex}`}>
                <span className="welcome-name__word" aria-hidden="true">
                  {Array.from(word).map((letter, letterIndex) => (
                    <span key={letterIndex} className="welcome-name__letter">
                      {letter}
                    </span>
                  ))}
                </span>
                {wordIndex < 2 ? ' ' : null}
              </Fragment>
            ))}
          </h1>
          <p className="mt-2 font-display text-lg text-[#672331] sm:text-xl">
            Known as Tine
          </p>
          <p className="mt-5 max-w-[65ch] text-base leading-7 sm:text-lg">
            2nd-year BSIT student at National University MOA and a DOST-SEI
            Merit Scholar.
          </p>
          <p className="mt-2 max-w-[65ch] text-base leading-7 sm:text-lg">
            Currently learning{' '}
            <span className="inline-flex translate-y-[-1px] items-center whitespace-nowrap border border-[#b72d40] bg-[#f7e8d2] px-1.5 py-0.5 align-middle font-display text-sm leading-tight text-[#672331] sm:text-base">
              full-stack
            </span>{' '}
            and{' '}
            <span className="inline-flex translate-y-[-1px] items-center whitespace-nowrap border border-[#b72d40] bg-[#f7e8d2] px-1.5 py-0.5 align-middle font-display text-sm leading-tight text-[#672331] sm:text-base">
              AI/ML
            </span>
            , and I love exploring{' '}
            <span className="whitespace-nowrap">
              how things work{' '}
              <span className="inline-flex translate-y-[-1px] items-center whitespace-nowrap border border-[#b72d40] bg-[#f7e8d2] px-1.5 py-0.5 align-middle font-display text-sm leading-tight text-[#672331] sm:text-base">
                behind the scenes
              </span>
            </span>
            , because I get better by understanding what I can&apos;t see.
          </p>

          <ContactLinks className="mt-5" />

          <div className="mt-6">
            <h2 className="pixel-small-text font-display text-sm tracking-wide text-[#672331] sm:text-base">
              TECH STACK
            </h2>
            <TechnologyList technologies={quickSignalTechnologies} />
          </div>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <button
              ref={startButtonRef}
              type="button"
              onClick={onStart}
              aria-describedby="start-keyboard-hint"
              className="pixel-button min-h-12 w-full px-7 py-3 font-display text-lg text-white transition-colors hover:bg-[#8e2638] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8e2638] sm:w-auto sm:text-xl motion-reduce:transition-none"
            >
              Press Start
            </button>
            <span id="start-keyboard-hint" className="sr-only">
              Press Enter or Space to start.
            </span>
          </div>
        </div>
      </section>
    </main>
  )
}

function DesktopPlaceholder({ onReturn, onSwitchToPlain, desktopRef }) {
  return (
    <main
      id="desktop"
      ref={desktopRef}
      tabIndex="-1"
      aria-labelledby="desktop-title"
      className="pixel-wallpaper relative flex min-h-svh items-center justify-center px-4 pb-10 pt-20 text-white sm:px-8 sm:pb-14"
    >
      <PixelSky />
      <ViewMasthead onSwitch={onSwitchToPlain} />

      <section className="welcome-window w-full max-w-2xl border-2 border-white bg-[#fff8e9] text-[#352025]">
        <WindowBar title="DESKTOP" />
        <div className="grid min-h-[min(60svh,30rem)] place-content-center px-6 py-12 text-center sm:px-10">
          <span
            aria-hidden="true"
            className="pixel-caret mx-auto mb-5 block h-8 w-2 bg-[#d64050]"
          />
          <h1
            id="desktop-title"
            className="font-display text-3xl text-[#8e2638] sm:text-4xl"
          >
            No windows open
          </h1>
          <p role="status" className="mt-3 text-base leading-7 text-[#672331]">
            This desktop is an empty placeholder for now.
          </p>
          <button
            type="button"
            onClick={onReturn}
            className="pixel-button mx-auto mt-8 min-h-12 px-6 py-3 font-display text-lg text-white transition-colors hover:bg-[#8e2638] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8e2638] motion-reduce:transition-none"
          >
            Return to welcome
          </button>
        </div>
      </section>
    </main>
  )
}

function App() {
  const [isStarted, setIsStarted] = useState(false)
  const [isPlain, setIsPlain] = useState(false)
  const desktopRef = useRef(null)
  const startButtonRef = useRef(null)
  const plainTitleRef = useRef(null)
  const welcomeTitleRef = useRef(null)
  const focusAfterTransitionRef = useRef(null)

  useEffect(() => {
    const focusTarget = focusAfterTransitionRef.current
    if (!focusTarget) return

    focusAfterTransitionRef.current = null
    const nextFocus =
      focusTarget === 'heading'
        ? isPlain
          ? plainTitleRef.current
          : welcomeTitleRef.current
        : focusTarget === 'desktop'
          ? desktopRef.current
          : startButtonRef.current
    nextFocus?.focus()
  }, [isPlain, isStarted])

  function startDesktop() {
    focusAfterTransitionRef.current = 'desktop'
    setIsStarted(true)
  }

  function returnToWelcome() {
    focusAfterTransitionRef.current = 'start'
    setIsStarted(false)
  }

  function switchToPlain() {
    focusAfterTransitionRef.current = 'heading'
    setIsPlain(true)
  }

  function switchToInteractive() {
    focusAfterTransitionRef.current = 'heading'
    setIsStarted(false)
    setIsPlain(false)
  }

  return (
    <>
      {!isPlain && <PixelCursorTrail key={isStarted ? 'desktop' : 'boot'} />}
      {isPlain ? (
        <PlainView
          onSwitchToInteractive={switchToInteractive}
          plainTitleRef={plainTitleRef}
        />
      ) : isStarted ? (
        <DesktopPlaceholder
          onReturn={returnToWelcome}
          onSwitchToPlain={switchToPlain}
          desktopRef={desktopRef}
        />
      ) : (
        <BootScreen
          onStart={startDesktop}
          onSwitchToPlain={switchToPlain}
          startButtonRef={startButtonRef}
          welcomeTitleRef={welcomeTitleRef}
        />
      )}
    </>
  )
}

export default App
