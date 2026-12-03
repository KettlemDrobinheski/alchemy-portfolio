import { X } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import openBook from './grimorio-aberto.png'
import { DreamAlchemy } from './DreamAlchemy'
import { MagicCreation } from './MagicCreation'
import './secret-grimoire.css'

export function SecretGrimoire({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const reveal = useRef<HTMLButtonElement>(null)
  const creationHeading = useRef<HTMLHeadingElement>(null)
  const returningToGrimoire = useRef(false)
  const dreamsHeading = useRef<HTMLHeadingElement>(null)
  const reducedMotion = useReducedMotion()
  const [closing, setClosing] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [magicRevealed, setMagicRevealed] = useState(false)
  const [dreamsOpen, setDreamsOpen] = useState(false)

  function requestClose() {
    if (closing) return
    if (reducedMotion || !loaded || magicRevealed || dreamsOpen) dialog.current?.close()
    else setClosing(true)
  }

  useLayoutEffect(() => {
    const element = dialog.current
    if (!element?.open) element?.showModal()
    close.current?.focus()
  }, [])

  useLayoutEffect(() => {
    if (magicRevealed) creationHeading.current?.focus({ preventScroll: true })
    else if (returningToGrimoire.current) {
      returningToGrimoire.current = false
      reveal.current?.focus({ preventScroll: true })
    }
  }, [magicRevealed])

  useLayoutEffect(() => {
    if (dreamsOpen) dreamsHeading.current?.focus({ preventScroll: true })
  }, [dreamsOpen])

  useEffect(() => {
    if (closing && reducedMotion) dialog.current?.close()
  }, [closing, reducedMotion])

  return (
    <dialog ref={dialog} className="secret-grimoire" aria-label="Grimório do Segredo do Alchemy"
      data-closing={closing} onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}>
      {dreamsOpen && <DreamAlchemy headingRef={dreamsHeading} />}
      <div className="secret-stage" style={{ '--secret-book-art': `url("${openBook}")` } as CSSProperties}
        data-loaded={loaded} hidden={magicRevealed || dreamsOpen}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget && event.animationName === 'secret-retreat') dialog.current?.close()
        }}>
        <img className="secret-art" src={openBook} width={1920} height={1080}
          alt="Grimório aberto com ornamentação dourada."
          onLoad={() => setLoaded(true)} />
        {loaded && (
          <>
            <button type="button" className="secret-dreams" disabled={closing}
              onClick={() => setDreamsOpen(true)}>
              A ALQUIMIA DOS SONHOS
            </button>
            <button ref={reveal} type="button" className="secret-reveal-magic"
              disabled={closing} onClick={() => setMagicRevealed(true)}>
              REVELAR MAGIA
            </button>
          </>
        )}
      </div>
      {magicRevealed && (
        <MagicCreation headingRef={creationHeading} onBack={() => {
          returningToGrimoire.current = true
          setMagicRevealed(false)
        }} />
      )}
      <button ref={close} type="button" className="secret-close" aria-label="Fechar grimório"
        aria-disabled={closing} onClick={requestClose}>
        <X aria-hidden="true" size={21} />
      </button>
    </dialog>
  )
}
