import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from './Icons'

interface Props {
  title: string
  /** Show a back chevron. `true` = history back, string = route to go to. */
  back?: boolean | string
  backLabel?: string
  /** Transparent over a hero image until the user scrolls. */
  overlay?: boolean
  right?: ReactNode
}

/** iOS-style sticky top bar. The small title fades in once the large title scrolls away. */
export default function AppBar({ title, back, backLabel = 'Back', overlay, right }: Props) {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > (overlay ? 160 : 36))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [overlay])

  const goBack = () => {
    if (typeof back === 'string') navigate(back)
    else if (window.history.length > 1) navigate(-1)
    else navigate('/schools')
  }

  return (
    <header className={`appbar ${scrolled ? 'scrolled' : ''} ${overlay ? 'overlay' : ''}`}>
      <div className="appbar-side">
        {back && (
          <button className="appbar-back" onClick={goBack} aria-label={backLabel}>
            <ChevronLeft />
            <span>{backLabel}</span>
          </button>
        )}
      </div>
      <div className="appbar-title">{title}</div>
      <div className="appbar-side right">{right}</div>
    </header>
  )
}
