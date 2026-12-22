import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Play } from 'lucide-react'
import '@/index.css'
import './page.css'
import { SCHEDULES } from '@/lib/schedule'
import { achievedMilestones } from '@/lib/milestones'
import { computePacing, progressPercent } from '@/lib/pacing'
import { computePaceStatus } from '@/lib/paceStatus'
import Medal from '@/components/Medal'
import * as newLang from '@/i18n/LanguageContext'
import NewFocus from '@/components/CurrentFocusCard'
import NewRoadmap from '@/components/WeekAccordion'
import NewPace from '@/components/PaceStatusCard'
import NewGlove from '@/components/CleanSheetRow'
import NewShirt from '@/components/SelectXiRow'
import { MilestoneCelebration as NewCard } from '@/components/MilestoneCelebration'
import { translations as newWords } from '@/i18n/translations'
import * as nowLang from '@now/i18n/LanguageContext'
import NowFocus from '@now/components/CurrentFocusCard'
import NowRoadmap from '@now/components/WeekAccordion'
import NowPace from '@now/components/PaceStatusCard'
import NowGlove from '@now/components/CleanSheetRow'
import NowShirt from '@now/components/SelectXiRow'
import { MilestoneCelebration as NowCard } from '@now/components/MilestoneCelebration'
import { translations as nowWords } from '@now/i18n/translations'

for (const words of [newWords, nowWords]) {
  // The page is in English, keeps its own title, and says so when a share button is tried.
  delete words.fr
  delete words.ar
  words.en.pageTitle = document.title
  words.en.milestoneOpened = 'This is a preview, so nothing was posted.'
}
const PARTS = {
  new: { Words: newLang.LanguageProvider, Focus: NewFocus, Roadmap: NewRoadmap, Card: NewCard, Pace: NewPace, Glove: NewGlove, Shirt: NewShirt },
  now: { Words: nowLang.LanguageProvider, Focus: NowFocus, Roadmap: NowRoadmap, Card: NowCard, Pace: NowPace, Glove: NowGlove, Shirt: NowShirt },
}

// Pace asks whether to hold still each time it moves. Someone whose phone says so can choose to see it here (Stilled).
const media = window.matchMedia.bind(window)
const HOLD = '(prefers-reduced-motion: reduce)'
window.matchMedia = (query) => media(query === HOLD && document.documentElement.dataset.motion === 'anyway' ? 'not all' : query)

// Data Analytics, module 2, as a learner in Week 4 has it.
const da = SCHEDULES.da, module = da.modules[1]
const [week3, week4, week5] = module.weeks
const ids = (...weeks) => weeks.flatMap((w) => w.lessons.map((l) => l.id))
// Week 4 as of today, with the last two lessons of Week 3 still open.
const today = new Date(), pacing = computePacing(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 23), today, da)
const roadmap = { ...da, weeks: [week3, week4], modules: [{ ...module, weeks: [week3, week4] }] }
const START = {
  nudge: ids(...da.modules[0].weeks, week3).slice(0, -2),
  tick: [],
  week: [...ids(week3), week4.lessons[0].id],
  module: ids(...da.modules[0].weeks, week3, week4),
}
const LAST = { tick: week4.lessons[0].id, week: week4.lessons.at(-1).id, module: week5.lessons.at(-1).id }

const SAID = {
  nudge: ['The catch-up card', {
    new: 'Now in ALX blue and lime, with the games on navy. Tick the two overdue lessons and it turns green.',
    now: 'It’s amber, the colour Pace uses for graded tests.',
  }],
  tick: ['Ticking a lesson', {
    new: 'The box jumps, the tick draws itself and confetti flies off it. Tap a lesson to try it, or press Play to watch.',
    now: 'The box fills with colour and nothing moves.',
  }],
  week: ['Finishing a week', {
    new: 'The week’s number flips over into a green tick with a burst of confetti. Tap the lesson that’s left.',
    now: 'The week’s number turns into a green tick, without moving.',
  }],
  module: ['Finishing a module', {
    new: 'A medal drops in on its ribbon, the card jolts and confetti rains down. The card scrolls too, so its top is never cut off. Tap the lesson that’s left.',
    now: 'A plain card opens. On smaller phones its top is cut off, so learners can’t see the title or reach the X.',
  }],
}

function Page() {
  const [version, setVersion] = useState('new')
  const [ticked, setTicked] = useState(START)
  const [card, setCard] = useState(false)
  const [asked, setAsked] = useState(false)
  const timer = useRef()
  const overdue = useRef(null)
  const { Words, Focus, Roadmap, Card, Pace, Glove, Shirt } = PARTS[version]
  const change = (moment, edit) => setTicked((all) => ({ ...all, [moment]: edit(all[moment]) }))
  const toggle = (moment) => (id) => {
    const on = !ticked[moment].includes(id)
    change(moment, (list) => (on ? [...list, id] : list.filter((x) => x !== id)))
    if (moment === 'module' && on && id === LAST.module) setCard(true)
  }
  const play = (moment) => {
    clearTimeout(timer.current)
    change(moment, () => START[moment])
    timer.current = setTimeout(() => {
      change(moment, (list) => [...list, LAST[moment]])
      if (moment === 'module') setCard(true)
    }, 500)
  }
  const show = (id) => {
    clearTimeout(timer.current)
    setTicked(START)
    setAsked(false)
    setVersion(id)
  }
  const done = Object.fromEntries(Object.entries(ticked).map(([k, list]) => [k, new Set(list)]))
  const milestone = achievedMilestones(da, new Set(ids(...da.modules[0].weeks, ...module.weeks)), 'da').at(-1)
  const pace = computePaceStatus(da, done.nudge, pacing)
  const progress = { completed: done.nudge.size, total: da.totalLessons, percent: progressPercent(done.nudge, da.totalLessons) }
  const toOverdue = () => { overdue.current?.scrollIntoView({ block: 'start' }); overdue.current?.focus({ preventScroll: true }) }
  const game = { today, onOpen: () => setAsked(true) }
  const moment = (id, piece) => (
    <section className={`moment at-${id}`} key={id} aria-labelledby={`${id}-title`}>
      <div>
        <div className="flex items-center justify-between gap-3 sm:block lg:flex">
          <h2 id={`${id}-title`} className="text-xl font-bold leading-tight">{SAID[id][0]}</h2>
          {LAST[id] && <button type="button" id={`${id}-play`} onClick={() => play(id)} aria-label={`Play: ${SAID[id][0].toLowerCase()}`} className="inline-flex min-h-[44px] flex-none items-center gap-1.5 rounded-full border border-cobalt/40 bg-white px-4 text-sm font-semibold text-cobalt-600 hover:bg-cobalt/10 sm:my-3 lg:my-0 dark:border-lime/40 dark:bg-transparent dark:text-lime dark:hover:bg-lime/10">
            <Play size={14} fill="currentColor" aria-hidden="true" /> Play
          </button>}
        </div>
        <p className={`mt-1.5 text-base leading-normal text-ink-soft dark:text-paper/75 ${LAST[id] ? 'sm:mt-0 lg:mt-1.5' : ''}`}>{SAID[id][1][version]}</p>
      </div>
      <div>{piece}</div>
    </section>
  )
  const focus = { catchUp: [], upcoming: [], unit: 'lesson' }
  return (
    <>
      <div>
        <header className="hero bg-navy-900 text-white">
          <div className="gutter"><div className="wide hero-in">
            <h1 className="font-bold">A livelier Pace, in ALX colours</h1>
            <p className="mt-3 max-w-[34em] text-base leading-normal text-paper/85">Try each change, then switch to Today to compare. This is a copy, so nothing changes in the real app.</p>
          </div></div>
          <HeroMedal />
        </header>
        <div className="bar gutter bg-navy-900">
          <div className="wide">
            <fieldset className="grid max-w-md grid-cols-2 rounded-full bg-white/10 p-1">
              <legend className="sr-only">Which version of Pace to show</legend>
              {[['new', 'New'], ['now', 'Today']].map(([id, label]) => (
                <label key={id} className="relative">
                  <input type="radio" name="version" id={`version-${id}`} checked={version === id} onChange={() => show(id)} className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0" />
                  <span className="flex min-h-[44px] items-center justify-center rounded-full px-3 text-[15px] font-semibold text-white peer-checked:bg-lime peer-checked:text-navy-900 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime">{label}</span>
                </label>
              ))}
            </fieldset>
          </div>
        </div>
        <Words key={version}>
          <main className="gutter pb-14 pt-7"><div className="wide">
            <Stilled />
            <div className="moments">
              {moment('nudge', (
                <div className="space-y-4">
                  <Pace paceStatus={pace} progress={progress} onCatchUp={toOverdue}><Glove {...game} sheets={{}} /><Shirt {...game} teams={{}} /></Pace>
                  <p role="status" className="text-sm leading-normal text-ink-soft empty:hidden dark:text-paper/75">{asked && <>The games don’t open in this preview. <a className="font-semibold text-cobalt-600 underline underline-offset-2 dark:text-lime" href="https://alxprograms.github.io/alx-pace/">Play them in Pace</a></>}</p>
                  <Focus week={week4} completedSet={done.nudge} onToggle={toggle('nudge')} {...focus} catchUp={pace.behindItems} catchUpRef={overdue} />
                </div>
              ))}
              {moment('tick', <Focus week={week4} completedSet={done.tick} onToggle={toggle('tick')} {...focus} />)}
              {moment('week', <Roadmap schedule={roadmap} completedSet={done.week} currentWeek={4} onToggle={toggle('week')} onSetWeek={(list, on) => change('week', (all) => (on ? [...new Set([...all, ...list])] : all.filter((x) => !list.includes(x))))} />)}
              {moment('module', <Focus week={week5} completedSet={done.module} onToggle={toggle('module')} {...focus} />)}
            <section className="at-know border-t border-navy-900/10 pt-7 dark:border-white/15" aria-labelledby="know-title">
              <h2 id="know-title" className="text-xl font-bold">Good to know</h2>
              <ul className="mt-3 grid list-disc gap-x-10 gap-y-2.5 ps-5 text-base leading-normal text-ink-soft marker:text-cobalt sm:grid-cols-2 lg:grid-cols-1 dark:text-paper/80 dark:marker:text-lime">
                {KNOW.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </section>
            </div>
          </div></main>
        </Words>
      </div>
      {card && <Words><Card milestone={milestone} onDismiss={() => setCard(false)} /></Words>}
    </>
  )
}

const KNOW = [
  'Each animation plays once: under a second for a tick, about a second and a half for a week, and just over two for the medal.',
  'They play only when a learner ticks something, never as Pace opens.',
  'The “week is done” line in This week’s focus gets its own burst. Tick both lessons under Ticking a lesson to see it.',
  'Phones set to reduce motion show no movement, but still show the medal.',
  'Graded tests and the small overdue labels further down in Pace stay amber.',
  __SIZE__,
]

function HeroMedal() {
  return <div className="gutter pointer-events-none absolute inset-x-0" style={{ top: 'env(safe-area-inset-top, 0px)' }}><div className="wide relative"><Medal code="DA-2" /></div></div>
}

/** On a phone set to reduce motion nothing would move, so say why, and offer to show it. */
function Stilled() {
  const [still, setStill] = useState(() => media(HOLD).matches)
  const [anyway, setAnyway] = useState(() => document.documentElement.dataset.motion === 'anyway')
  useEffect(() => {
    const query = media(HOLD), hear = () => setStill(query.matches)
    query.addEventListener('change', hear)
    return () => query.removeEventListener('change', hear)
  }, [])
  if (!still) return null
  const flip = () => { if (anyway) delete document.documentElement.dataset.motion; else document.documentElement.dataset.motion = 'anyway'; setAnyway(!anyway) }
  return (
    <div className="mb-8 rounded-2xl bg-lime p-4 text-navy-900">
      <p className="text-base font-medium leading-normal">{anyway ? 'Showing the animations, although this device is set to reduce motion.' : 'This device is set to reduce motion, so nothing moves here, just as it wouldn’t in Pace.'}</p>
      <button type="button" id="motion-anyway" onClick={flip} className="mt-3 inline-flex min-h-[44px] items-center rounded-full bg-navy-900 px-5 text-sm font-semibold text-white">{anyway ? 'Keep it still' : 'Show the animations here'}</button>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<Page />)
