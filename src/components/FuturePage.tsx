import { HomeLink } from './HomeLink'
import { useRef, type MouseEvent } from 'react'
import futureMobile from '../assets/future-mobile.png'
import futureTarot from '../assets/future-tarot.png'
import './FuturePage.css'

const mobileMedia = '(max-width: 48rem), (max-width: 56rem) and (max-height: 30rem) and (pointer: coarse)'

function goBack(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  const navigation = window.navigation
  const current = navigation?.currentEntry
  const previous = current && navigation.entries()[current.index - 1]
  if (!previous?.sameDocument || !previous.url) return

  const destination = new URL(previous.url)
  if (destination.origin !== window.location.origin || destination.pathname !== window.location.pathname ||
    destination.hash === '#/futuro' || destination.hash === '#futuro') return

  event.preventDefault()
  window.history.back()
}

export function FuturePage() {
  const parchment = useRef<HTMLSpanElement>(null)

  function revealFuture() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    parchment.current?.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return (
    <section id="futuro" className="future-page" aria-labelledby="future-title">
      <div className="shell future-desktop-back">
        <HomeLink />
      </div>
      <article className="future-scene">
        <picture className="future-picture">
          <source media={mobileMedia} srcSet={futureMobile} width={1024} height={1536} />
          <img className="future-art" src={futureTarot} alt="" />
        </picture>
        <a className="future-hotspot future-hotspot--back" href="#inicio" onClick={goBack} aria-label="Voltar" />
        <button className="future-hotspot future-hotspot--reveal" type="button"
          onClick={revealFuture} aria-label="Revelar meu Futuro" />
        <span ref={parchment} className="future-parchment-start" aria-hidden="true" />
        <div className="future-transcript">
          <h1 id="future-title">Sobre o Futuro</h1>
          <p>Capítulo IV — Novos Horizontes</p>
          <p>Minha história na tecnologia está apenas começando.</p>
          <p>Hoje, meu objetivo é continuar evoluindo como desenvolvedora de software, aprofundando meus conhecimentos, criando projetos e transformando desafios em oportunidades de aprendizado.</p>
          <p>Quero fazer parte de uma equipe onde possa compartilhar ideias, aprender com profissionais experientes e contribuir para soluções que façam a diferença.</p>
          <ul aria-label="Objetivos profissionais">
            <li>Evoluir como Desenvolvedora (Front-End e Fullstack)</li>
            <li>Aprofundar conhecimentos em novas tecnologias</li>
            <li>Contribuir em projetos reais e em equipe</li>
            <li>Construir uma carreira sólida na tecnologia</li>
          </ul>
          <p>O futuro ainda não está escrito. E é justamente isso que torna essa jornada tão interessante.</p>
        </div>
      </article>
    </section>
  )
}
