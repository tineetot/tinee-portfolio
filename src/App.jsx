import { useEffect, useRef, useState } from 'react'

const technologies = ['Java', 'React', 'Vite', 'Firebase', 'Python', 'NumPy']

function TechnologyList() {
  return (
    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technology stack">
      {technologies.map((technology) => (
        <li
          key={technology}
          className="border border-[#b72d40] bg-white px-3 py-1.5 font-display text-sm text-[#672331] sm:text-base"
        >
          {technology}
        </li>
      ))}
    </ul>
  )
}

function PlainView({ onStart }) {
  return (
    <section
      id="plain-view"
      aria-labelledby="plain-view-title"
      tabIndex="-1"
      className="bg-[#fff8e9] px-5 py-14 text-[#352025] sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="plain-view-title"
          className="font-display text-3xl leading-tight text-[#8e2638] sm:text-4xl"
        >
          Plain view
        </h2>
        <p className="mt-4 max-w-[65ch] text-base leading-7 sm:text-lg">
          Kristine Joice Borres, known as Tine, is a 2nd-year BS Information
          Technology student specializing in Mobile and Web Applications at
          National University - Mall of Asia (NU MOA), and a DOST-SEI scholar.
        </p>
        <p className="mt-3 max-w-[65ch] text-base leading-7 sm:text-lg">
          Her focus is software and AI/ML engineering.
        </p>
        <div className="mt-8 border-t border-[#d9b8ad] pt-6">
          <h3 className="font-display text-xl text-[#672331] sm:text-2xl">
            Technology stack
          </h3>
          <TechnologyList />
        </div>
        <button
          type="button"
          onClick={onStart}
          className="pixel-button mt-9 min-h-12 px-6 py-3 font-display text-lg text-white transition-colors hover:bg-[#8e2638] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8e2638] motion-reduce:transition-none"
        >
          Press Start
        </button>
      </div>
    </section>
  )
}

function WindowBar({ title }) {
  return (
    <div className="flex min-h-11 items-center justify-between border-b-2 border-[#7d2838] bg-[#f7e8d2] px-4">
      <p className="font-display text-sm text-[#672331] sm:text-base">{title}</p>
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="size-2.5 border border-[#8e2638] bg-[#f25563]" />
        <span className="size-2.5 border border-[#8e2638] bg-[#f2bb68]" />
        <span className="size-2.5 border border-[#8e2638] bg-[#fff8e9]" />
      </div>
    </div>
  )
}

function BootScreen({ onStart, startButtonRef }) {
  return (
    <main className="boot-screen pixel-wallpaper relative flex min-h-svh items-center justify-center px-4 pb-10 pt-20 sm:px-8 sm:pb-14">
      <div className="absolute inset-x-4 top-4 z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 sm:inset-x-8 sm:top-6">
        <p className="font-display text-xs tracking-wide text-white sm:text-sm">
          TINE / PORTFOLIO DESKTOP
        </p>
        <a
          href="#plain-view"
          className="shrink-0 border border-white/80 bg-[#8e2638] px-3 py-2 text-sm font-semibold text-white underline decoration-white/70 underline-offset-4 transition-colors hover:bg-[#762132] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
        >
          Skip to plain view
        </a>
      </div>

      <section
        aria-labelledby="welcome-title"
        className="welcome-window w-full max-w-3xl border-2 border-white bg-[#fff8e9] text-[#352025]"
      >
        <WindowBar title="WELCOME" />
        <div className="p-5 sm:p-8 lg:p-10">
          <h1
            id="welcome-title"
            className="max-w-[18ch] break-words font-display text-[clamp(2rem,7vw,3.8rem)] leading-[1.08] tracking-[-0.035em] text-[#8e2638]"
          >
            Kristine Joice Borres
          </h1>
          <p className="mt-2 font-display text-lg text-[#672331] sm:text-xl">
            Known as Tine
          </p>
          <p className="mt-5 max-w-[65ch] text-base leading-7 sm:text-lg">
            Software and AI/ML engineering
          </p>

          <dl className="mt-7 grid border-y border-[#cda7a0] sm:grid-cols-2">
            <div className="py-4 sm:pr-5">
              <dt className="font-display text-xs tracking-wide text-[#672331] sm:text-sm">
                SCHOOL
              </dt>
              <dd className="mt-1 text-base font-semibold leading-6 sm:text-lg">
                NU MOA
              </dd>
            </div>
            <div className="border-t border-[#cda7a0] py-4 sm:border-l sm:border-t-0 sm:pl-5">
              <dt className="font-display text-xs tracking-wide text-[#672331] sm:text-sm">
                SCHOLARSHIP
              </dt>
              <dd className="mt-1 text-base font-semibold leading-6 sm:text-lg">
                DOST-SEI scholar
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <h2 className="font-display text-sm tracking-wide text-[#672331] sm:text-base">
              TECH STACK
            </h2>
            <TechnologyList />
          </div>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <button
              ref={startButtonRef}
              type="button"
              onClick={onStart}
              className="pixel-button min-h-12 w-full px-7 py-3 font-display text-lg text-white transition-colors hover:bg-[#8e2638] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8e2638] sm:w-auto sm:text-xl motion-reduce:transition-none"
            >
              Press Start
            </button>
            <p className="text-sm leading-6 text-[#672331]">
              Enter or Space to start
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

function DesktopPlaceholder({ onReturn, desktopRef }) {
  return (
    <main
      id="desktop"
      ref={desktopRef}
      tabIndex="-1"
      aria-labelledby="desktop-title"
      className="pixel-wallpaper relative flex min-h-svh items-center justify-center px-4 pb-10 pt-20 text-white sm:px-8 sm:pb-14"
    >
      <div className="absolute inset-x-4 top-4 z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 sm:inset-x-8 sm:top-6">
        <p className="font-display text-xs tracking-wide sm:text-sm">
          TINE / PORTFOLIO DESKTOP
        </p>
        <a
          href="#plain-view"
          className="shrink-0 border border-white/80 bg-[#8e2638] px-3 py-2 text-sm font-semibold text-white underline decoration-white/70 underline-offset-4 transition-colors hover:bg-[#762132] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
        >
          Skip to plain view
        </a>
      </div>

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
  const desktopRef = useRef(null)
  const startButtonRef = useRef(null)
  const focusAfterTransitionRef = useRef(false)

  useEffect(() => {
    if (!focusAfterTransitionRef.current) return

    focusAfterTransitionRef.current = false
    const nextFocus = isStarted ? desktopRef.current : startButtonRef.current
    nextFocus?.focus()
  }, [isStarted])

  function startDesktop() {
    focusAfterTransitionRef.current = true
    setIsStarted(true)
  }

  function returnToWelcome() {
    focusAfterTransitionRef.current = true
    setIsStarted(false)
  }

  return (
    <>
      {isStarted ? (
        <DesktopPlaceholder
          onReturn={returnToWelcome}
          desktopRef={desktopRef}
        />
      ) : (
        <BootScreen onStart={startDesktop} startButtonRef={startButtonRef} />
      )}
      <PlainView onStart={startDesktop} />
    </>
  )
}

export default App
