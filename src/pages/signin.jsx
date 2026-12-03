import { Loader2, Sparkles } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'
import { faces, heroHighlights } from '@/face/content'
import '@/face/face.css'
import { FaceCanvas } from '@/face/FaceCanvas'
import { useFitHeadline, useHeroTheme } from '@/face/hooks'
import { missingFirebaseConfig } from '@/services/firebase'

const DISC = '#2f4bf0'

function HeroHeader({ dark, onToggle }) {
  return (
    <header className="relative z-40 flex items-center justify-between gap-4 px-[clamp(16px,2.4vw,36px)] pt-[clamp(14px,2.4vh,24px)]">
      <div className="flex items-center gap-2.5 font-display-hero text-[15px] font-bold tracking-[-0.01em]">
        <span className="hero-bg-disc relative size-8 overflow-hidden rounded-full">
          <img src={faces.base.src} alt="" className="absolute top-[-2%] left-[-30%] w-[160%] max-w-none" />
        </span>
        <span>FareSplit</span>
        <span className="hero-border-line hero-bg-field hero-text-mute hidden items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium sm:inline-flex">
          <Sparkles className="h-3 w-3 text-[#2f4bf0]" /> Smart Expense Workspace
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="hero-text-mute hidden text-[11px] font-semibold uppercase tracking-[0.1em] sm:inline">
          {dark ? 'Dark' : 'Light'}
        </span>
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={dark}
          aria-label="Dark mode"
          className="hero-bg-sun flex h-7 w-12 items-center rounded-full p-1 transition-transform active:scale-95"
        >
          <span
            className={`hero-bg-ink size-5 rounded-full transition-transform duration-300 ${dark ? 'translate-x-5' : ''}`}
          />
        </button>
      </div>
    </header>
  )
}

function MoodMeter({ mood }) {
  const p = mood.patience
  return (
    <div className="w-full max-w-[380px] space-y-2.5" aria-live="polite">
      <div className="flex items-baseline justify-between text-[11px] uppercase tracking-[0.1em]">
        <span className="hero-text-mute">Otis&apos;s mood</span>
        <span className="font-display-hero text-[15px] font-bold tracking-[-0.01em] normal-case">
          {faces[mood.face].mood}
        </span>
      </div>
      <div>
        <div className="hero-text-mute mb-1.5 flex justify-between text-[11px] uppercase tracking-[0.1em]">
          <span>Patience</span>
          <span className="tabular-nums">{p}%</span>
        </div>
        <div className="hero-bg-line h-1.5 overflow-hidden rounded-full">
          <div
            className="h-full rounded-full transition-[width] duration-150"
            style={{ width: `${p}%`, background: `color-mix(in oklab, var(--hero-disc) ${p}%, #e8412c)` }}
          />
        </div>
      </div>
    </div>
  )
}

export function SignInPage() {
  const { user, signInWithGoogle, authError } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [signingIn, setSigningIn] = useState(false)
  const [error, setError] = useState('')
  const displayError = error || authError

  const [dark, toggle] = useHeroTheme()
  const title = useFitHeadline()
  const stageRef = useRef(null)
  const [mood, setMood] = useState({ face: 'base', patience: 100, pulls: 0 })
  const onMood = useCallback((m) => setMood(m), [])

  useEffect(() => {
    if (!user) return
    const from = location.state?.from || '/'
    navigate(from, { replace: true })
  }, [user, navigate, location.state])

  return (
    <div data-theme={dark ? 'dark' : 'light'} className="signin-hero flex min-h-[100svh] flex-col">
      <HeroHeader dark={dark} onToggle={toggle} />

      <main className="relative isolate flex flex-1 flex-col px-[clamp(16px,2.4vw,36px)] pt-[clamp(18px,4vh,48px)] text-center">
        <h1 ref={title} className="signin-headline relative z-0 inline-block text-[21vw] md:whitespace-nowrap">
          <span className="block md:inline">Split </span>
          <span className="signin-marker">Fair</span>
        </h1>

        <div className="relative grid flex-1 grid-cols-1 items-end gap-x-8 gap-y-8 text-left md:grid-cols-[1fr_auto_1fr]">
          <div
            ref={stageRef}
            className="signin-stage relative mx-auto aspect-square w-[min(92vw,460px)] md:order-2 md:w-[min(42vw,72svh)]"
          >
            <p
              className={`hint font-serif-hero absolute top-[24%] right-[2%] rotate-6 text-[clamp(17px,1.5vw,22px)] italic md:right-[-6%] ${
                mood.pulls ? 'translate-y-2 opacity-0' : ''
              }`}
            >
              pull my face
              <svg viewBox="0 0 60 40" className="ml-6 block h-8 w-12 -scale-x-100" fill="none" aria-hidden>
                <path d="M4 4c18 2 34 12 44 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path
                  d="M40 31l8 4 1-9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </p>
          </div>

          <div className="relative z-10 max-w-[380px] space-y-3 pb-[clamp(20px,5vh,44px)] text-[clamp(14px,1.05vw,16px)] leading-relaxed md:order-1">
            <p className="font-display-hero text-[1.25em] font-bold tracking-[-0.015em]">
              Split trips, not friendships.
            </p>
            <p className="hero-text-mute">
              Log shared expenses in seconds, scan receipts with AI, and settle balances effortlessly via UPI — no
              awkward spreadsheets or forgotten IOUs.
            </p>
            <p className="hero-text-mute">
              Waiting on someone to pay you back? Take it out on Otis before you sign in.
            </p>
          </div>

          <div className="relative z-10 flex flex-col gap-6 pb-[clamp(20px,5vh,44px)] md:order-3 md:items-end">
            <MoodMeter mood={mood} />

            <div className="hero-border-line hero-bg-field w-full max-w-[380px] rounded-3xl border p-5 shadow-sm">
              <div className="hero-text-mute mb-3 text-[11px] font-medium uppercase tracking-[0.1em]">
                Ready to settle up? · Free workspace
              </div>

              {missingFirebaseConfig.length ? (
                <div className="mb-3 rounded-xl border border-amber-300/60 bg-amber-500/10 px-3.5 py-2.5 text-xs font-medium text-amber-600">
                  Firebase is not configured. Copy <code>.env.example</code> to <code>.env</code>, restart the dev
                  server, then try again.
                </div>
              ) : null}

              {displayError ? (
                <div className="mb-3 rounded-xl border border-rose-400/50 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-500">
                  {displayError}
                </div>
              ) : null}

              <Button
                disabled={signingIn || missingFirebaseConfig.length > 0}
                onClick={async () => {
                  setError('')
                  setSigningIn(true)
                  try {
                    await signInWithGoogle()
                  } catch (err) {
                    setError(err?.message ?? 'Google sign-in failed. Please try again.')
                  } finally {
                    setSigningIn(false)
                  }
                }}
                className="hero-bg-disc h-12 w-full rounded-full text-sm font-bold text-white shadow-md transition-transform hover:opacity-95 active:scale-[0.98]"
              >
                {signingIn ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in with Google...
                  </>
                ) : (
                  'Continue with Google →'
                )}
              </Button>

              <p className="hero-text-mute mt-3 text-center text-[11px] font-medium">
                By continuing, you agree to our Terms &amp; Privacy Policy.
              </p>
            </div>
          </div>
        </div>

        <FaceCanvas stageRef={stageRef} discColor={DISC} onMood={onMood} />
      </main>

      <footer className="hero-border-line relative z-10 border-t px-[clamp(16px,2.4vw,36px)] py-4">
        <ul className="hero-text-mute flex flex-wrap items-center justify-between gap-x-8 gap-y-2.5">
          <li className="text-[11px] font-medium uppercase tracking-[0.1em]">Powered by</li>
          {heroHighlights.map((item) => (
            <li key={item.name} className={`text-[clamp(15px,1.35vw,20px)] leading-none ${item.font}`}>
              {item.name}
            </li>
          ))}
        </ul>
      </footer>
    </div>
  )
}
