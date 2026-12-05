import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, KeyRound, LockKeyhole, UserRoundPlus } from 'lucide-react'
import { Link } from 'react-router-dom'

type AuthMode = 'login' | 'signup' | 'forgot'

interface AuthPageProps {
  mode: AuthMode
}

const inputClass = 'mt-2 h-12 w-full rounded-lg border border-[#dce4dd] bg-white px-3.5 text-sm text-[#173a2d] outline-none transition placeholder:text-[#a0aaa4] focus:border-[#178347] focus:ring-4 focus:ring-[#178347]/10'

export function AuthPage({ mode }: AuthPageProps) {
  const [remember, setRemember] = useState(false)
  const [message, setMessage] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const isLogin = mode === 'login'
  const isSignup = mode === 'signup'
  const title = isLogin ? 'Velkommen tilbake' : isSignup ? 'Opprett en konto' : 'Tilbakestill passordet'
  const description = isLogin
    ? 'Skriv inn e-postadressen og passordet ditt.'
    : isSignup
      ? 'Fyll inn opplysningene dine for å komme i gang.'
      : 'Skriv inn e-postadressen knyttet til kontoen din.'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSignup && password !== confirmPassword) {
      setMessage('Passordene er ikke like. Kontroller feltene og prøv igjen.')
      return
    }

    setMessage(isLogin
      ? 'Innlogging er ikke tilgjengelig akkurat nå.'
      : isSignup
        ? 'Kontooppretting er ikke tilgjengelig akkurat nå.'
        : 'Passordtilbakestilling er ikke tilgjengelig akkurat nå.')
  }

  return (
    <section className="flex min-h-[72vh] items-center bg-[#f4f6f2] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto grid w-full max-w-[1000px] overflow-hidden rounded-[28px] border border-[#e2e9e1] bg-white shadow-[0_28px_80px_-48px_rgba(16,43,39,.45)] md:grid-cols-[.82fr_1.18fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#173a2d] p-9 text-white md:flex lg:p-11">
          <div aria-hidden="true" className="absolute -right-28 -top-28 size-80 rounded-full border border-white/10" />
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full border border-white/10" />
          <Link to="/" className="relative inline-flex w-fit text-lg font-extrabold tracking-tight">Park <span className="ml-1 text-[#9bd7a9]">Gardemoen</span> <span className="ml-1">Fly</span></Link>
          <div className="relative py-12">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-[#a4ddb1]">{isSignup ? <UserRoundPlus size={26} /> : isLogin ? <LockKeyhole size={26} /> : <KeyRound size={26} />}</span>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-[-.04em]">Parkering og reise, samlet på ett sted.</h2>
            <p className="mt-4 text-sm leading-6 text-white/65">Gå gjennom reisedatoer, bilopplysninger og tilgjengelige tjenester i en ryddig flyt.</p>
          </div>
          <p className="relative text-xs leading-5 text-white/55">En enklere start på reisen.</p>
        </aside>

        <div className="min-w-0 p-6 sm:p-9 lg:p-12">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#61756a] transition hover:text-[#168348]"><ArrowLeft size={16} /> Til forsiden</Link>
          <div className="mx-auto mt-8 max-w-[440px]">
            <div className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl bg-[#eff6ef] text-[#168348] md:hidden">{isSignup ? <UserRoundPlus size={22} /> : isLogin ? <LockKeyhole size={22} /> : <KeyRound size={22} />}</div>
            <p className="text-xs font-bold uppercase tracking-[.15em] text-[#168348]">Parkering ved Gardermoen</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-[-.045em] text-[#173a2d] sm:text-4xl">{title}</h1>
            <p className="mt-3 text-sm leading-6 text-[#708078]">{description}</p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {isSignup && <label className="block text-sm font-semibold text-[#40594d]">Fullt navn<input className={inputClass} type="text" name="name" autoComplete="name" placeholder="Navn Navnesen" required /></label>}
              <label className="block text-sm font-semibold text-[#40594d]">E-postadresse<input className={inputClass} type="email" name="email" autoComplete="email" placeholder="navn@eksempel.no" required /></label>
              {mode !== 'forgot' && <label className="block text-sm font-semibold text-[#40594d]">Passord<input className={inputClass} type="password" name="password" autoComplete={isLogin ? 'current-password' : 'new-password'} minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minst 8 tegn" required /></label>}
              {isSignup && <label className="block text-sm font-semibold text-[#40594d]">Gjenta passord<input className={inputClass} type="password" name="confirmPassword" autoComplete="new-password" minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Skriv passordet på nytt" required /></label>}

              {isLogin && <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[#52665a]"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="size-4 accent-[#168348]" /> Husk meg</label>
                <Link to="/glemt-passord" className="text-sm font-semibold text-[#168348] transition hover:text-[#105b32]">Glemt passord?</Link>
              </div>}

              <button type="submit" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#138347] px-5 text-sm font-bold text-white transition hover:bg-[#0f6f3b] focus:outline-none focus:ring-4 focus:ring-[#138347]/20">{isLogin ? 'Logg inn' : isSignup ? 'Opprett konto' : 'Be om tilbakestilling'} <ArrowRight size={16} /></button>
            </form>

            {message && <p role="status" className="mt-5 rounded-xl border border-[#dce8d8] bg-[#f5f9f3] p-4 text-sm leading-6 text-[#476151]">{message}</p>}

            <div className="mt-6 border-t border-[#e9eee8] pt-5 text-sm text-[#708078]">
              {isLogin && <p>Har du ikke konto? <Link to="/registrer" className="font-bold text-[#168348] hover:text-[#105b32]">Opprett konto</Link></p>}
              {isSignup && <p>Har du allerede konto? <Link to="/logg-inn" className="font-bold text-[#168348] hover:text-[#105b32]">Logg inn</Link></p>}
              {mode === 'forgot' && <p>Husker du passordet? <Link to="/logg-inn" className="font-bold text-[#168348] hover:text-[#105b32]">Tilbake til innlogging</Link></p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
