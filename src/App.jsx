import {
  Fragment,
  startTransition,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import {
  FaDatabase,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaJava,
  FaLinkedin,
} from 'react-icons/fa'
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
]

const technologyGroups = [
  { name: 'Languages', technologies: ['java', 'python', 'javaScript', 'typeScript', 'sql'] },
  { name: 'Web', technologies: ['html', 'css', 'react', 'vite', 'tailwindCss'] },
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
              className="inline-flex min-h-12 items-center justify-center gap-2 border-2 border-[#b72d40] bg-[#fff8e9] px-4 py-2 font-display text-sm text-[#672331] no-underline transition-colors hover:border-[#702233] hover:bg-[#f8d9c4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#702233] focus-visible:ring-2 focus-visible:ring-[#f8d9c4] motion-reduce:transition-none"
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

function CherryBoopLayer() {
  const [boops, setBoops] = useState([])
  const nextBoopId = useRef(0)

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    function handleMouseClick(event) {
      if (event.button !== 0 || event.pointerType !== 'mouse') return

      const id = nextBoopId.current + 1
      nextBoopId.current = id
      startTransition(() => {
        setBoops((current) => [
          ...current.slice(-4),
          { id, x: event.clientX, y: event.clientY },
        ])
      })
    }

    function syncMotionPreference() {
      if (reducedMotionQuery.matches) {
        window.removeEventListener('click', handleMouseClick, true)
        setBoops([])
      } else {
        window.addEventListener('click', handleMouseClick, true)
      }
    }

    reducedMotionQuery.addEventListener('change', syncMotionPreference)
    syncMotionPreference()

    return () => {
      window.removeEventListener('click', handleMouseClick, true)
      reducedMotionQuery.removeEventListener('change', syncMotionPreference)
    }
  }, [])

  return (
    <div className="cherry-boop-layer" aria-hidden="true">
      {boops.map(({ id, x, y }) => (
        <div
          key={id}
          className="cherry-boop"
          style={{ left: `${x}px`, top: `${y}px` }}
        >
          <svg
            className="cherry-boop__cherry"
            viewBox="0 0 13 12"
            onAnimationEnd={(event) => {
              if (event.target !== event.currentTarget) return
              setBoops((current) => current.filter((boop) => boop.id !== id))
            }}
          >
            <rect x="7" y="1" width="1" height="1" fill="#5A1422" />
            <rect x="7" y="2" width="1" height="1" fill="#5A1422" />
            <rect x="6" y="2" width="1" height="1" fill="#5A1422" />
            <rect x="5" y="3" width="1" height="1" fill="#5A1422" />
            <rect x="4" y="4" width="1" height="1" fill="#5A1422" />
            <rect x="4" y="5" width="1" height="1" fill="#5A1422" />
            <rect x="8" y="3" width="1" height="1" fill="#5A1422" />
            <rect x="8" y="4" width="1" height="1" fill="#5A1422" />
            <rect x="9" y="5" width="1" height="1" fill="#5A1422" />
            <rect x="9" y="6" width="1" height="1" fill="#5A1422" />
            <rect x="8" y="0" width="3" height="2" fill="#F4A3A8" />
            <rect x="2" y="6" width="4" height="1" fill="#C0283D" />
            <rect x="1" y="7" width="6" height="3" fill="#C0283D" />
            <rect x="2" y="10" width="4" height="1" fill="#C0283D" />
            <rect x="8" y="7" width="3" height="1" fill="#C0283D" />
            <rect x="7" y="8" width="5" height="3" fill="#C0283D" />
            <rect x="8" y="11" width="3" height="1" fill="#C0283D" />
            <rect x="2" y="7" width="1" height="1" fill="#FFF7E6" />
            <rect x="8" y="8" width="1" height="1" fill="#FFF7E6" />
          </svg>
          <span className="cherry-boop__pixel cherry-boop__pixel--northwest" />
          <span className="cherry-boop__pixel cherry-boop__pixel--northeast" />
          <span className="cherry-boop__pixel cherry-boop__pixel--southwest" />
          <span className="cherry-boop__pixel cherry-boop__pixel--southeast" />
        </div>
      ))}
    </div>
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

function AboutIcon({ className = 'welcome-chrome__about-icon' }) {
  const pixels = [
    [4, 1, 8, 1, '#3B1A22'],
    [3, 2, 10, 2, '#3B1A22'],
    [2, 3, 2, 8, '#3B1A22'],
    [12, 3, 2, 8, '#3B1A22'],
    [4, 4, 8, 7, '#F8D9C4'],
    [5, 6, 1, 2, '#3B1A22'],
    [10, 6, 1, 2, '#3B1A22'],
    [4, 8, 2, 1, '#F4A3A8'],
    [10, 8, 2, 1, '#F4A3A8'],
    [7, 9, 2, 1, '#C0283D'],
    [6, 11, 4, 1, '#F8D9C4'],
    [3, 12, 10, 3, '#C0283D'],
    [6, 12, 4, 1, '#FFF7E6'],
    [11, 1, 3, 2, '#C0283D'],
    [12, 0, 1, 1, '#C0283D'],
  ]

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
    >
      {pixels.map(([x, y, width, height, fill], index) => (
        <rect key={index} x={x} y={y} width={width} height={height} fill={fill} />
      ))}
    </svg>
  )
}

function WelcomeWindowContent({ onStart, titleRef }) {
  return (
    <div className="boot-welcome-content p-5 sm:p-8 lg:p-10">
      <h1
        ref={titleRef}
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
      <p className="mt-2 max-w-[65ch] text-base leading-7 sm:text-lg">
        Hi! I&apos;m Tine, a 2nd-year BSIT student at National University MOA and
        a DOST-SEI Merit Scholar, currently learning{' '}
        <span className="boot-intro-chip inline-flex translate-y-[-1px] items-center whitespace-nowrap border border-[#b72d40] bg-[#f7e8d2] px-1.5 py-0.5 align-middle font-display text-sm leading-tight text-[#672331] sm:text-base">
          AI/ML
        </span>{' '}
        and{' '}
        <span className="boot-intro-chip inline-flex translate-y-[-1px] items-center whitespace-nowrap border border-[#b72d40] bg-[#f7e8d2] px-1.5 py-0.5 align-middle font-display text-sm leading-tight text-[#672331] sm:text-base">
          full-stack
        </span>
        . I like figuring out how things work behind the scenes.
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
          type="button"
          onClick={onStart}
          aria-describedby="start-keyboard-hint"
          className="pixel-button min-h-12 w-full px-7 py-3 font-display text-lg text-white transition-colors hover:bg-[#8e2638] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8e2638] sm:w-auto sm:text-xl motion-reduce:transition-none"
        >
          <span className="boot-start-arrow" aria-hidden="true" />
          Press Start
        </button>
        <span id="start-keyboard-hint" className="sr-only">
          Press Enter or Space to start.
        </span>
      </div>
    </div>
  )
}

function AboutWindowContent({ titleRef }) {
  return (
    <div
      className="boot-about-content"
      tabIndex="0"
      role="region"
      aria-label="About sections"
    >
      <div className="boot-about-content__inner">
        <h1
          ref={titleRef}
          id="about-title"
          tabIndex="0"
          className="boot-about-title"
        >
          About
        </h1>
        <div className="boot-about-copy">
          <section className="boot-about-section">
            <h2 className="boot-about-label">RIGHT NOW</h2>
            <p>
              I&apos;m Kristine Joice Borres, but everyone calls me Tine. I&apos;m a
              2nd-year BSIT student specializing in Mobile and Web Applications at
              National University MOA, and a DOST-SEI Merit Scholar. School comes
              first, along with the student organizations I&apos;m part of. Lately
              I&apos;m working on earning certifications in AI engineering and
              building up my LinkedIn, so if we&apos;re connected, hello!
            </p>
          </section>
          <section className="boot-about-section">
            <h2 className="boot-about-label">BUILDING</h2>
            <p>
              I&apos;ve been around tech since I was young, and now I&apos;m
              exploring it for real. I&apos;m teaching myself AI/ML engineering,
              and building projects on my own.{' '}
              <a
                href="https://alittlesomewhere.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="boot-about-link"
              >
                A Little Somewhere
              </a>{' '}
              is a website I made for daily journaling and keeping track of my solo
              dates, and this portfolio is another. I&apos;ve also done financial
              content creation and community building, though lately school and my
              own projects take most of my time.
            </p>
          </section>
          <section className="boot-about-section">
            <h2 className="boot-about-label">OUTSIDE SCHOOL</h2>
            <p>
              I love gaming, mostly indie games, plus competitive and co-op ones.
              I also like listening to music and podcasts. On free days I try to be
              productive, but I usually end up watching K-dramas or reading a book,
              which I love too.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

function ProjectsWindowContent({ titleRef }) {
  const projects = [
    {
      name: 'A Little Somewhere',
      description: 'A website for daily journaling and keeping track of solo dates.',
      technologies: ['React', 'Vite', 'Firebase'],
      links: [
        {
          label: 'Live site',
          href: 'https://alittlesomewhere.vercel.app',
          icon: FaExternalLinkAlt,
        },
      ],
    },
    {
      name: 'Vantage',
      description: 'A portfolio management system I built as one of two lead coders.',
      technologies: ['Java Swing', 'MySQL', 'JDBC'],
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/cymriccc/Portfolio-Management-System',
          icon: FaGithub,
        },
      ],
    },
    {
      name: 'Pixelia Games',
      description: 'A pixel-art game library system.',
      technologies: ['Java Swing'],
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/tineetot/Pixelia-Games',
          icon: FaGithub,
        },
      ],
    },
    {
      name: 'Pokémon Priority Battle Arena',
      description:
        'A console battle game for my data structures class, built around a custom max heap.',
      technologies: ['Java'],
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/tineetot/PokemonPriorityBattleArena',
          icon: FaGithub,
        },
      ],
    },
    {
      name: 'Pocket Desktop',
      description: 'This portfolio, built as a tiny retro desktop.',
      technologies: ['React', 'Vite', 'Tailwind CSS'],
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/tineetot/tinee-portfolio',
          icon: FaGithub,
        },
      ],
    },
  ]

  return (
    <div
      className="boot-projects-content"
      tabIndex="0"
      role="region"
      aria-label="Projects"
    >
      <div className="boot-projects-content__inner">
        <h1
          ref={titleRef}
          id="projects-title"
          tabIndex="0"
          className="boot-about-title"
        >
          Projects
        </h1>
        <div className="boot-project-list">
          {projects.map(({ name, description, technologies, links }) => (
            <article key={name} className="boot-project-row">
              <h2 className="boot-project-name">{name}</h2>
              <p className="boot-project-description">{description}</p>
              <div className="boot-project-details">
                <ul
                  className="boot-project-technologies"
                  aria-label={`${name} technologies`}
                >
                  {technologies.map((technology) => (
                    <li key={technology} className="boot-project-chip">
                      {technology}
                    </li>
                  ))}
                </ul>
                {links.length > 0 && (
                  <div className="boot-project-links">
                    {links.map(({ label, href, icon: Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="boot-project-link"
                      >
                        <Icon aria-hidden="true" focusable="false" />
                        {label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

function ExperienceWindowContent({ titleRef }) {
  const experiences = [
    {
      role: 'SEA Community Builder & Event Host',
      organization: 'Bitget SEA Community',
      dates: '2025 to present',
      description:
        'Hosted and moderated two online Web3 events, the largest with about 40 participants. Handled Discord event operations, coordination, moderation and tech support.',
    },
    {
      role: 'Director for Technical Production',
      organization: "The Hive Scholars' Crest, NU MOA",
      dates: 'Sept 2026 to present',
      description:
        'Handled background music, sound effects, audio cues and transitions for the KAMUSTAHAN event.',
    },
    {
      role: 'Community Builder & Technical Event Support',
      organization: 'Salpakan.Games',
      dates: 'June 2026',
      description:
        'At the DOST NCR ALT+TAB Festival at SMX, introduced the game to about 50 visitors and handled setup, resets and troubleshooting.',
    },
    {
      role: 'Social Media & Web Content Assistant',
      organization: 'Bags in the City Manila Co.',
      dates: 'Jan to June 2025',
      description:
        'Made Facebook and Instagram Reels, website content and layouts, and handled product uploads.',
    },
  ]

  return (
    <div
      className="boot-experience-content"
      tabIndex="0"
      role="region"
      aria-label="Experience"
    >
      <div className="boot-experience-content__inner">
        <h1
          ref={titleRef}
          id="experience-title"
          tabIndex="0"
          className="boot-about-title"
        >
          Experience
        </h1>
        <div className="boot-project-list">
          {experiences.map(({ role, organization, dates, description }) => (
            <article key={role} className="boot-project-row">
              <h2 className="boot-project-name">{role}</h2>
              <p className="boot-experience-label">
                {organization} · {dates}
              </p>
              <p className="boot-experience-description">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectsIcon({ className }) {
  return <DesktopShortcutIcon name="Projects" className={className} />
}

function ExperienceIcon({ className }) {
  return <DesktopShortcutIcon name="Experience" className={className} />
}

const WINDOW_CONFIGS = [
  {
    id: 'welcome',
    title: 'welcome.exe',
    pixelIcon: AboutIcon,
    address: 'pocket://tine/welcome',
    headingId: 'welcome-title',
    content: WelcomeWindowContent,
    frameClassName:
      'boot-welcome-window w-[860px] border-2 border-white bg-[#fff8e9] text-[#352025]',
  },
  {
    id: 'about',
    title: 'about.exe',
    pixelIcon: AboutIcon,
    address: 'pocket://tine/about',
    headingId: 'about-title',
    content: AboutWindowContent,
    frameClassName:
      'boot-about-window w-[640px] border-2 border-white bg-[#fff8e9] text-[#352025]',
  },
  {
    id: 'projects',
    title: 'projects.exe',
    pixelIcon: ProjectsIcon,
    address: 'pocket://tine/projects',
    headingId: 'projects-title',
    content: ProjectsWindowContent,
    frameClassName:
      'boot-projects-window w-[700px] border-2 border-white bg-[#fff8e9] text-[#352025]',
  },
  {
    id: 'experience',
    title: 'experience.exe',
    pixelIcon: ExperienceIcon,
    address: 'pocket://tine/experience',
    headingId: 'experience-title',
    content: ExperienceWindowContent,
    frameClassName:
      'boot-experience-window w-[700px] border-2 border-white bg-[#fff8e9] text-[#352025]',
  },
]

const desktopShortcutArt = {
  Projects: {
    rects: [
      [1, 3, 6, 2, '#E09A2D'],
      [1, 5, 14, 9, '#E09A2D'],
      [1, 7, 14, 7, '#F7C65F'],
      [1, 7, 14, 1, '#FFE9A8'],
      [5, 9, 1, 2, '#5A1422'],
      [10, 9, 1, 2, '#5A1422'],
      [7, 11, 2, 1, '#5A1422'],
    ],
    paths: [{ d: 'M1 3h6l2 2h6v9H1z', fill: 'none', stroke: '#5A1422' }],
  },
  Experience: {
    rects: [
      [6, 1, 4, 1, '#5A1422'],
      [5, 2, 6, 2, '#5A1422'],
      [4, 3, 8, 2, '#5A1422'],
      [2, 5, 12, 9, '#5A1422'],
      [3, 6, 10, 7, '#C0283D'],
      [7, 8, 2, 3, '#E09A2D'],
    ],
    paths: [{ d: 'M2 5h12v8H2zM6 4V2h4v2', fill: 'none', stroke: '#5A1422' }],
  },
  Communities: {
    details: [
      [4, 5, 1, 1, '#5A1422'],
      [7, 5, 1, 1, '#5A1422'],
      [10, 5, 1, 1, '#5A1422'],
      [8, 9, 1, 1, '#5A1422'],
      [11, 9, 1, 1, '#5A1422'],
    ],
    paths: [
      { d: 'M2 2h10v7H7l-3 3V9H2z', fill: '#5A1422' },
      { d: 'M3 3h8v5H6l-2 2V8H3z', fill: '#FFF7E6' },
      { d: 'M6 6h9v7h-3l-2 2v-2H6z', fill: '#5A1422' },
      { d: 'M7 7h7v5h-3l-1 1v-1H7z', fill: '#F4A3A8' },
    ],
  },
  Contact: {
    rects: [
      [1, 4, 14, 9, '#5A1422'],
      [2, 5, 12, 7, '#FFF7E6'],
    ],
    paths: [{ d: 'm2 5 6 5 6-5', fill: 'none', stroke: '#C0283D' }],
  },
}

function DesktopShortcutIcon({ name, className = 'desktop-icon__art' }) {
  if (name === 'About') {
    return <AboutIcon className={className} />
  }

  const { rects, paths, details } = desktopShortcutArt[name]
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
    >
      {rects?.map(([x, y, width, height, fill], index) => (
        <rect key={`rect-${index}`} x={x} y={y} width={width} height={height} fill={fill} />
      ))}
      {paths.map(({ d, fill, stroke }, index) => (
        <path
          key={`path-${index}`}
          d={d}
          fill={fill}
          stroke={stroke}
          strokeWidth={stroke ? 1 : undefined}
        />
      ))}
      {details?.map(([x, y, width, height, fill], index) => (
        <rect key={`detail-${index}`} x={x} y={y} width={width} height={height} fill={fill} />
      ))}
    </svg>
  )
}

function DesktopIconLayer({
  selectedIcon,
  onSelect,
  onOpenAbout,
  onOpenProjects,
  onOpenExperience,
}) {
  const shortcuts = [
    { name: 'About', side: 'left', top: 120 },
    { name: 'Projects', side: 'left', top: 250 },
    { name: 'Experience', side: 'left', top: 380 },
    { name: 'Communities', side: 'right', top: 120 },
    { name: 'Contact', side: 'right', top: 250 },
  ]

  return (
    <div className="desktop-icon-layer" role="group" aria-label="Desktop icons">
      {shortcuts.map(({ name, side, top }) => (
        <button
          key={name}
          type="button"
          aria-pressed={selectedIcon === name}
          className={`desktop-icon desktop-icon--${side}`}
          style={{ '--desktop-top': `${top}px` }}
          onClick={(event) => {
            event.stopPropagation()
            onSelect(name)
            if (name === 'About') onOpenAbout()
            if (name === 'Projects') onOpenProjects()
            if (name === 'Experience') onOpenExperience()
          }}
        >
          <DesktopShortcutIcon name={name} />
          <span className="desktop-icon__label">{name}</span>
        </button>
      ))}
    </div>
  )
}

function BootTaskbar({
  windows,
  frontWindowId,
  onOpenWelcome,
  onToggleWindow,
  taskbarTabRefs,
  startButtonRef,
}) {
  const [clock, setClock] = useState(() => new Date())

  useEffect(() => {
    const intervalId = window.setInterval(() => setClock(new Date()), 20000)
    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <div className="boot-taskbar">
      <div className="boot-taskbar__left">
        <button
          ref={startButtonRef}
          type="button"
          aria-label="Start"
          className="boot-taskbar__start"
          onClick={onOpenWelcome}
        >
          <span className="boot-taskbar__play" aria-hidden="true" />
          <span>Start</span>
        </button>
        {WINDOW_CONFIGS.map(({ id, title, pixelIcon: PixelIcon }) => {
          const state = windows[id]
          if (state.status === 'closed') return null

          const isFront = id === frontWindowId
          const label =
            state.status === 'minimized'
              ? `Restore ${title}`
              : isFront
                ? `Minimize ${title}`
                : `Bring ${title} to front`

          return (
            <button
              key={id}
              ref={(element) => {
                if (element) taskbarTabRefs.current[id] = element
                else delete taskbarTabRefs.current[id]
              }}
              type="button"
              aria-label={label}
              aria-pressed={isFront}
              className="boot-taskbar__window"
              onClick={() => onToggleWindow(id)}
            >
              <PixelIcon className="boot-taskbar__window-icon" />
              <span>{title}</span>
            </button>
          )
        })}
      </div>
      <div className="boot-taskbar__tray">
        <span className="boot-taskbar__heart" aria-hidden="true">♥</span>
        <time dateTime={clock.toISOString()}>
          {clock.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
        </time>
      </div>
    </div>
  )
}

const windowControlPaths = {
  minimize: {
    path: 'M1 6h7v2H1z',
    outlined: false,
  },
  maximize: {
    path: 'M1 1h7v7H1z',
    outlined: true,
  },
  restore: {
    path: 'M3 1h5v5H3zM1 3h5v5H1z',
    outlined: true,
  },
  close: {
    path: 'M1 1h1v1H1zM7 1h1v1H7zM2 2h1v1H2zM6 2h1v1H6zM3 3h1v1H3zM5 3h1v1H5zM4 4h1v1H4zM3 5h1v1H3zM5 5h1v1H5zM2 6h1v1H2zM6 6h1v1H6zM1 7h1v1H1zM7 7h1v1H7z',
    outlined: false,
  },
}

function WindowFrame({
  config,
  windowState,
  position,
  isMinimizing,
  isOpening,
  isMaximized,
  stackOrder,
  minimizeTarget,
  windowRef,
  onMinimize,
  onMaximize,
  onClose,
  onBringToFront,
  onPositionChange,
  onAnimationEnd,
  children,
}) {
  const dragRef = useRef(null)
  const transformForPosition = (nextPosition) =>
    nextPosition.x || nextPosition.y
      ? `translate3d(${nextPosition.x}px, ${nextPosition.y}px, 0)`
      : undefined

  useEffect(
    () => () => {
      const drag = dragRef.current
      if (drag?.frameId) window.cancelAnimationFrame(drag.frameId)
      if (drag) document.documentElement.classList.remove('window-dragging')
    },
    [],
  )

  function getPositionAtPointer(drag, clientX, clientY) {
    const deltaX = clientX - drag.startX
    const deltaY = clientY - drag.startY
    const left = Math.min(
      drag.viewportWidth - 80,
      Math.max(0, drag.frameLeft + deltaX),
    )
    const top = Math.min(
      Math.max(0, drag.taskbarTop - drag.titlebarHeight),
      Math.max(0, drag.titlebarTop + deltaY),
    )

    return {
      x: drag.position.x + (left - drag.frameLeft) / drag.zoom,
      y: drag.position.y + (top - drag.titlebarTop) / drag.zoom,
    }
  }

  function handlePointerDown(event) {
    if (
      window.innerWidth < 640 ||
      isMaximized ||
      isOpening ||
      !event.isPrimary ||
      event.button !== 0 ||
      event.target.closest('.welcome-chrome__controls')
    ) {
      return
    }

    const frame = event.currentTarget.closest('.welcome-window')
    const taskbar = frame?.closest('.boot-screen')?.querySelector('.boot-taskbar')
    if (!frame || !taskbar) return

    const frameBounds = frame.getBoundingClientRect()
    const titlebarBounds = event.currentTarget.getBoundingClientRect()
    const zoom = Number.parseFloat(window.getComputedStyle(frame).zoom) || 1
    const pointerId = event.pointerId

    dragRef.current = {
      pointerId,
      startX: event.clientX,
      startY: event.clientY,
      frameLeft: frameBounds.left,
      titlebarTop: titlebarBounds.top,
      titlebarHeight: titlebarBounds.height,
      taskbarTop: taskbar.getBoundingClientRect().top,
      viewportWidth: document.documentElement.clientWidth,
      zoom,
      position,
      nextPosition: position,
      frame,
      chrome: event.currentTarget,
      frameId: null,
    }
    document.documentElement.classList.add('window-dragging')
    event.currentTarget.setPointerCapture(pointerId)
    onBringToFront()
  }

  function handlePointerMove(event) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    drag.nextPosition = getPositionAtPointer(drag, event.clientX, event.clientY)
    if (drag.frameId) return

    drag.frameId = window.requestAnimationFrame(() => {
      drag.frameId = null
      drag.frame.style.transform = transformForPosition(drag.nextPosition) ?? ''
    })
  }

  function finishPointerDrag(event) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    drag.nextPosition = getPositionAtPointer(drag, event.clientX, event.clientY)
    dragRef.current = null
    document.documentElement.classList.remove('window-dragging')
    onPositionChange(drag.nextPosition)
    if (drag.chrome.hasPointerCapture(drag.pointerId)) {
      drag.chrome.releasePointerCapture(drag.pointerId)
    }
  }

  const { title, pixelIcon: PixelIcon, address } = config
  const accessibleTitle = title.replace(/\.exe$/, '')
  const controls = [
    {
      label: `Minimize ${accessibleTitle} window`,
      action: onMinimize,
      icon: windowControlPaths.minimize,
      className: 'minimize',
    },
    {
      label: `${isMaximized ? 'Restore' : 'Maximize'} ${accessibleTitle} window`,
      action: onMaximize,
      icon: isMaximized ? windowControlPaths.restore : windowControlPaths.maximize,
      className: 'maximize',
    },
    {
      label: `Close ${accessibleTitle} window`,
      action: onClose,
      icon: windowControlPaths.close,
      className: 'close',
    },
  ]

  return (
    <section
      ref={windowRef}
      aria-labelledby={config.headingId}
      aria-hidden={windowState !== 'open'}
      inert={windowState !== 'open'}
      style={{
        '--minimize-x': minimizeTarget ? `${minimizeTarget.x}px` : undefined,
        '--minimize-y': minimizeTarget ? `${minimizeTarget.y}px` : undefined,
        '--minimize-scale': minimizeTarget
          ? String(minimizeTarget.scale)
          : undefined,
        '--window-stack-order': String(stackOrder),
        transform:
          isMaximized || window.innerWidth < 640
            ? undefined
            : transformForPosition(position),
      }}
      className={`welcome-window ${config.frameClassName} ${
        isMaximized ? 'boot-welcome-window--maximized' : ''
      } ${isMinimizing ? 'boot-minimizing' : ''} ${
        isOpening ? 'boot-pop-open' : ''
      }`}
      onMouseDown={onBringToFront}
      onAnimationEnd={onAnimationEnd}
    >
      <div
        className="welcome-chrome"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        onLostPointerCapture={finishPointerDrag}
      >
        <div className="welcome-chrome__title">
          <span className="welcome-chrome__about-frame">
            <PixelIcon className="welcome-chrome__about-icon" />
          </span>
          <span>{title}</span>
        </div>
        <div className="welcome-chrome__controls">
          {controls.map(({ label, action, icon, className }) => (
            <button
              key={className}
              type="button"
              aria-label={label}
              className={`welcome-chrome__control welcome-chrome__control--${className}`}
              onClick={action}
            >
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 9 9"
                shapeRendering="crispEdges"
                className="welcome-chrome__control-icon"
              >
                <path
                  d={icon.path}
                  fill={icon.outlined ? 'none' : 'currentColor'}
                  stroke={icon.outlined ? 'currentColor' : 'none'}
                  strokeWidth={icon.outlined ? 1 : undefined}
                />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div className="welcome-address" aria-hidden="true">
        <button type="button" tabIndex="-1" className="welcome-address__button">
          <span className="welcome-address__arrow welcome-address__arrow--back" />
        </button>
        <button type="button" tabIndex="-1" className="welcome-address__button">
          <span className="welcome-address__arrow welcome-address__arrow--forward" />
        </button>
        <div className="welcome-address__field">
          <span>{address}</span>
          <span className="welcome-address__cursor">_</span>
        </div>
        <button type="button" tabIndex="-1" className="welcome-address__button welcome-address__star">
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
          >
            <path
              d="M8 1 9.7 5.5 15 5.5 10.8 8.7 12.5 14 8 10.5 3.5 14 5.2 8.7 1 5.5 6.3 5.5Z"
              fill="#C0283D"
            />
          </svg>
        </button>
      </div>
      {children}
    </section>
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

function BootLoader() {
  return (
    <main
      className="boot-loading-screen pixel-wallpaper relative flex min-h-svh items-center justify-center"
      aria-label="Loading portfolio"
    >
      <PixelSky />
      <div className="boot-loading-box" role="status" aria-live="polite">
        <span>Loading...</span>
        <div className="boot-loading-bar" aria-hidden="true">
          <div className="boot-loading-bar__fill">
            {Array.from({ length: 10 }, (_, index) => (
              <span key={index} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

function BootScreen({
  isStarted,
  onStart,
  onOpenWelcome,
  onOpenAbout,
  onOpenProjects,
  onOpenExperience,
  onSwitchToPlain,
  windows,
  frontWindowId,
  minimizeTarget,
  minimizingWindowId,
  openingWindowId,
  onMinimizeWindow,
  onMaximizeWindow,
  onCloseWindow,
  onToggleWindow,
  onBringWindowToFront,
  onWindowPositionChange,
  taskbarTabRefs,
  startButtonRef,
  windowRefs,
  windowTitleRefs,
  onWindowAnimationEnd,
}) {
  const bootScreenRef = useRef(null)
  const windowsRef = useRef(windows)
  const [selectedIcon, setSelectedIcon] = useState(null)

  useLayoutEffect(() => {
    windowsRef.current = windows
  }, [windows])

  useLayoutEffect(() => {
    const bootScreen = bootScreenRef.current
    if (!bootScreen) return

    function updateWelcomeScale() {
      const scale =
        window.innerWidth < 640
          ? 1
          : Math.max(
              0.6,
              Math.min(1, window.innerWidth / 1440, window.innerHeight / 900),
            )
      bootScreen.style.setProperty('--welcome-scale', String(scale))
      bootScreen.style.setProperty('--about-offset-x', `${56 / scale}px`)
      bootScreen.style.setProperty('--projects-offset-x', `${-28 / scale}px`)
      WINDOW_CONFIGS.forEach(({ id }) => {
        const frame = windowRefs.current[id]
        if (!frame) return
        const state = windowsRef.current[id]
        frame.style.transform =
          window.innerWidth < 640 || state.mode === 'maximized'
            ? ''
            : state.position.x || state.position.y
              ? `translate3d(${state.position.x}px, ${state.position.y}px, 0)`
              : ''
      })
      const welcomeWindow = bootScreen.querySelector('.boot-welcome-window')
      const welcomeState = windowsRef.current.welcome
      const welcomeTop =
        welcomeWindow &&
        !welcomeWindow.classList.contains('boot-pop-open') &&
        welcomeState.mode !== 'maximized'
          ? welcomeWindow.getBoundingClientRect().top -
            welcomeState.position.y * scale
          : null
      const aboutTop =
        welcomeTop === null ? 92 * scale + 40 : welcomeTop + 40
      bootScreen.style.setProperty('--about-top', `${aboutTop / scale}px`)
      const projectsWindow = bootScreen.querySelector('.boot-projects-window')
      if (projectsWindow) {
        const projectsHeight = projectsWindow.offsetHeight * scale
        const projectsTop =
          window.innerHeight / 2 + 80 - projectsHeight / 2
        bootScreen.style.setProperty(
          '--projects-top',
          `${projectsTop / scale}px`,
        )
      }
      const experienceWindow = bootScreen.querySelector(
        '.boot-experience-window',
      )
      if (experienceWindow) {
        const experienceHeight = experienceWindow.offsetHeight * scale
        const experienceTop = Math.max(
          16 * scale,
          window.innerHeight - 72 * scale - experienceHeight,
        )
        bootScreen.style.setProperty(
          '--experience-top',
          `${experienceTop / scale}px`,
        )
      }

      window.requestAnimationFrame(() => {
        if (window.innerWidth < 640) return
        const taskbar = bootScreen.querySelector('.boot-taskbar')
        if (!taskbar) return
        const taskbarTop = taskbar.getBoundingClientRect().top
        const viewportWidth = document.documentElement.clientWidth

        WINDOW_CONFIGS.forEach(({ id }) => {
          const frame = windowRefs.current[id]
          const state = windowsRef.current[id]
          const titlebar = frame?.querySelector('.welcome-chrome')
          if (
            !frame ||
            !titlebar ||
            state.status !== 'open' ||
            state.mode === 'maximized' ||
            openingWindowId === id
          ) {
            return
          }

          const frameBounds = frame.getBoundingClientRect()
          const titlebarBounds = titlebar.getBoundingClientRect()
          const zoom =
            Number.parseFloat(window.getComputedStyle(frame).zoom) || 1
          const left = Math.min(
            viewportWidth - 80,
            Math.max(0, frameBounds.left),
          )
          const top = Math.min(
            Math.max(0, taskbarTop - titlebarBounds.height),
            Math.max(0, titlebarBounds.top),
          )
          const nextPosition = {
            x: state.position.x + (left - frameBounds.left) / zoom,
            y: state.position.y + (top - titlebarBounds.top) / zoom,
          }

          if (
            Math.abs(nextPosition.x - state.position.x) > 0.01 ||
            Math.abs(nextPosition.y - state.position.y) > 0.01
          ) {
            onWindowPositionChange(id, nextPosition)
          }
        })
      })
    }

    updateWelcomeScale()
    window.addEventListener('resize', updateWelcomeScale)
    return () => window.removeEventListener('resize', updateWelcomeScale)
  }, [
    isStarted,
    openingWindowId,
    windows.about.status,
    windows.about.mode,
    windows.experience.status,
    windows.experience.mode,
    windows.projects.mode,
    windows.projects.status,
    windows.welcome.mode,
    windows.welcome.status,
    onWindowPositionChange,
    windowRefs,
  ])

  return (
    <main
      ref={bootScreenRef}
      className={`boot-screen pixel-wallpaper relative flex min-h-svh items-center justify-center px-4 pb-10 pt-20 sm:px-8 sm:pb-14 ${
        isStarted ? 'boot-screen--desktop' : ''
      }`}
      onClick={() => setSelectedIcon(null)}
    >
      <PixelSky />
      <ViewMasthead onSwitch={onSwitchToPlain} />
      <DesktopIconLayer
        selectedIcon={selectedIcon}
        onSelect={setSelectedIcon}
        onOpenAbout={onOpenAbout}
        onOpenProjects={onOpenProjects}
        onOpenExperience={onOpenExperience}
      />

      {WINDOW_CONFIGS.map((config) => {
        const { id, content: Content } = config
        const state = windows[id]
        const isMinimizing = minimizingWindowId === id
        if (state.status !== 'open' && !isMinimizing) return null

        return (
          <WindowFrame
            key={id}
            config={config}
            windowState={state.status}
            position={state.position}
            isMinimizing={isMinimizing}
            isOpening={openingWindowId === id}
            isMaximized={state.mode === 'maximized'}
            stackOrder={state.stackOrder}
            minimizeTarget={
              minimizeTarget?.windowId === id ? minimizeTarget : null
            }
            windowRef={(element) => {
              if (element) windowRefs.current[id] = element
              else delete windowRefs.current[id]
            }}
            onMinimize={() => onMinimizeWindow(id)}
            onMaximize={() => onMaximizeWindow(id)}
            onClose={() => onCloseWindow(id)}
            onBringToFront={() => onBringWindowToFront(id)}
            onPositionChange={(position) =>
              onWindowPositionChange(id, position)
            }
            onAnimationEnd={(event) => onWindowAnimationEnd(id, event)}
          >
            <Content
              onStart={onStart}
              titleRef={windowTitleRefs.current[id]}
            />
          </WindowFrame>
        )
      })}
      <BootTaskbar
        windows={windows}
        frontWindowId={frontWindowId}
        onOpenWelcome={onOpenWelcome}
        onToggleWindow={onToggleWindow}
        taskbarTabRefs={taskbarTabRefs}
        startButtonRef={startButtonRef}
      />
    </main>
  )
}

function createInitialWindowStates() {
  return Object.fromEntries(
    WINDOW_CONFIGS.map(({ id }, index) => [
      id,
      {
        status: id === 'welcome' ? 'open' : 'closed',
        mode: 'normal',
        stackOrder: index + 1,
        position: { x: 0, y: 0 },
      },
    ]),
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [openingWindowId, setOpeningWindowId] = useState(null)
  const [minimizingWindowId, setMinimizingWindowId] = useState(null)
  const [isStarted, setIsStarted] = useState(false)
  const [isPlain, setIsPlain] = useState(false)
  const [windows, setWindows] = useState(createInitialWindowStates)
  const [minimizeTarget, setMinimizeTarget] = useState(null)
  const plainTitleRef = useRef(null)
  const windowTitleRefs = useRef(
    Object.fromEntries(WINDOW_CONFIGS.map(({ id }) => [id, { current: null }])),
  )
  const windowRefs = useRef({})
  const taskbarTabRefs = useRef({})
  const startButtonRef = useRef(null)
  const focusAfterTransitionRef = useRef(null)
  const nextStackOrderRef = useRef(WINDOW_CONFIGS.length + 1)
  const updateWindowPosition = useCallback((id, position) => {
    setWindows((current) => {
      if (
        current[id].position.x === position.x &&
        current[id].position.y === position.y
      ) {
        return current
      }

      return {
        ...current,
        [id]: { ...current[id], position },
      }
    })
  }, [])

  const frontWindowId = WINDOW_CONFIGS.reduce((frontId, { id }) => {
    if (windows[id].status !== 'open') return frontId
    if (!frontId || windows[id].stackOrder > windows[frontId].stackOrder) {
      return id
    }
    return frontId
  }, null)

  useEffect(() => {
    if (!isLoading) return

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const timeoutId = window.setTimeout(() => {
      setIsLoading(false)
      setOpeningWindowId('welcome')
    }, 900)
    const handleReducedMotionChange = (event) => {
      if (!event.matches) return
      window.clearTimeout(timeoutId)
      setIsLoading(false)
    }

    reducedMotionQuery.addEventListener('change', handleReducedMotionChange)
    return () => {
      window.clearTimeout(timeoutId)
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange)
    }
  }, [isLoading])

  useEffect(() => {
    const focusTarget = focusAfterTransitionRef.current
    if (!focusTarget) return

    focusAfterTransitionRef.current = null
    const nextFocus =
      focusTarget.type === 'heading'
        ? isPlain
          ? plainTitleRef.current
          : windowTitleRefs.current.welcome.current
        : focusTarget.type === 'taskbar'
          ? taskbarTabRefs.current[focusTarget.id]
          : focusTarget.type === 'start'
            ? startButtonRef.current
            : windowTitleRefs.current[focusTarget.id]?.current
    nextFocus?.focus()
  }, [isPlain, isStarted, minimizingWindowId, openingWindowId, windows])

  function updateWindow(id, updates) {
    setWindows((current) => ({
      ...current,
      [id]: { ...current[id], ...updates },
    }))
  }

  function bringWindowToFront(id) {
    const state = windows[id]
    if (!state || state.status !== 'open' || id === frontWindowId) return

    updateWindow(id, { stackOrder: nextStackOrderRef.current++ })
  }

  function startDesktop() {
    focusAfterTransitionRef.current = { type: 'taskbar', id: 'welcome' }
    setOpeningWindowId(null)
    setMinimizingWindowId(null)
    setMinimizeTarget(null)
    setIsStarted(true)
    updateWindow('welcome', { status: 'minimized', mode: 'normal' })
  }

  function openWelcome() {
    if (windows.welcome.status === 'open') return
    openWindow('welcome')
  }

  function openWindow(id) {
    const state = windows[id]
    if (state.status === 'open') {
      bringWindowToFront(id)
      return
    }

    focusAfterTransitionRef.current = { type: 'window', id }
    setMinimizingWindowId(null)
    setMinimizeTarget(null)
    setOpeningWindowId(id)
    setWindows((current) => ({
      ...current,
      [id]: {
        ...current[id],
        status: 'open',
        mode: 'normal',
        stackOrder: nextStackOrderRef.current++,
      },
    }))
  }

  function minimizeWindow(id) {
    const state = windows[id]
    if (!state || state.status !== 'open') return

    const targetWindow = windowRefs.current[id]
    const taskbarTab = taskbarTabRefs.current[id]
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    focusAfterTransitionRef.current = { type: 'taskbar', id }
    setOpeningWindowId(null)
    if (!targetWindow || !taskbarTab || reducedMotion) {
      setMinimizeTarget(null)
      setMinimizingWindowId(null)
      setIsStarted(true)
      updateWindow(id, { status: 'minimized' })
      return
    }

    const windowBounds = targetWindow.getBoundingClientRect()
    const taskbarBounds = taskbarTab.getBoundingClientRect()
    const windowZoom =
      Number.parseFloat(window.getComputedStyle(targetWindow).zoom) || 1
    const scale = Math.max(
      0.05,
      Math.min(
        taskbarBounds.width / windowBounds.width,
        taskbarBounds.height / windowBounds.height,
      ),
    )

    setMinimizeTarget({
      windowId: id,
      x:
        (taskbarBounds.left +
          taskbarBounds.width / 2 -
          (windowBounds.left + windowBounds.width / 2)) /
        windowZoom,
      y:
        (taskbarBounds.top +
          taskbarBounds.height / 2 -
          (windowBounds.top + windowBounds.height / 2)) /
        windowZoom,
      scale,
    })
    setMinimizingWindowId(id)
    updateWindow(id, { status: 'minimized' })
  }

  function toggleTaskbarWindow(id) {
    const state = windows[id]
    if (state.status === 'open') {
      if (id === frontWindowId) minimizeWindow(id)
      else bringWindowToFront(id)
      return
    }

    focusAfterTransitionRef.current = { type: 'window', id }
    setIsStarted(true)
    setMinimizeTarget(null)
    setMinimizingWindowId(null)
    setOpeningWindowId(id)
    updateWindow(id, {
      status: 'open',
      stackOrder: nextStackOrderRef.current++,
    })
  }

  function closeWindow(id) {
    if (id === 'welcome') focusAfterTransitionRef.current = { type: 'start' }
    setOpeningWindowId(null)
    setMinimizingWindowId(null)
    setMinimizeTarget(null)
    setIsStarted(true)
    updateWindow(id, { status: 'closed', mode: 'normal' })
  }

  function toggleMaximized(id) {
    const state = windows[id]
    updateWindow(id, {
      mode: state.mode === 'maximized' ? 'normal' : 'maximized',
    })
    setOpeningWindowId(null)
  }

  function switchToPlain() {
    setOpeningWindowId(null)
    focusAfterTransitionRef.current = { type: 'heading' }
    setIsPlain(true)
  }

  function switchToInteractive() {
    focusAfterTransitionRef.current = { type: 'heading' }
    setIsStarted(false)
    setIsPlain(false)
    setMinimizeTarget(null)
    setOpeningWindowId(null)
    setMinimizingWindowId(null)
    updateWindow('welcome', {
      status: 'open',
      mode: 'normal',
      stackOrder: nextStackOrderRef.current++,
    })
  }

  function handleWindowAnimationEnd(id, event) {
    if (event.target !== event.currentTarget) return
    if (event.animationName === 'boot-pop-open' && openingWindowId === id) {
      setOpeningWindowId(null)
    } else if (
      event.animationName === 'boot-minimize-window' &&
      minimizingWindowId === id
    ) {
      setIsStarted(true)
      setMinimizingWindowId(null)
      setMinimizeTarget(null)
    }
  }

  if (isLoading) return <BootLoader />

  return (
    <>
      {!isPlain && <CherryBoopLayer />}
      {isPlain ? (
        <PlainView
          onSwitchToInteractive={switchToInteractive}
          plainTitleRef={plainTitleRef}
        />
      ) : (
        <BootScreen
          isStarted={isStarted}
          onStart={startDesktop}
          onOpenWelcome={openWelcome}
          onOpenAbout={() => openWindow('about')}
          onOpenProjects={() => {
            openWindow('projects')
            if (windows.projects.status === 'open') {
              windowTitleRefs.current.projects.current?.focus()
            }
          }}
          onOpenExperience={() => {
            openWindow('experience')
            if (windows.experience.status === 'open') {
              windowTitleRefs.current.experience.current?.focus()
            }
          }}
          onSwitchToPlain={switchToPlain}
          windows={windows}
          frontWindowId={frontWindowId}
          minimizeTarget={minimizeTarget}
          minimizingWindowId={minimizingWindowId}
          openingWindowId={openingWindowId}
          onMinimizeWindow={minimizeWindow}
          onMaximizeWindow={toggleMaximized}
          onCloseWindow={closeWindow}
          onToggleWindow={toggleTaskbarWindow}
          onBringWindowToFront={bringWindowToFront}
          onWindowPositionChange={updateWindowPosition}
          taskbarTabRefs={taskbarTabRefs}
          startButtonRef={startButtonRef}
          windowRefs={windowRefs}
          windowTitleRefs={windowTitleRefs}
          onWindowAnimationEnd={handleWindowAnimationEnd}
        />
      )}
    </>
  )
}

export default App
