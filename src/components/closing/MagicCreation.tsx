import { ArrowLeft } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { useState, type Ref } from 'react'
import { AlchemyMark } from '../AlchemyMark'
import './magic-creation.css'

const scrollReveal: Variants = {
  hidden: { opacity: 0, filter: 'drop-shadow(0 0 0 transparent)' },
  visible: {
    opacity: 1,
    filter: ['drop-shadow(0 0 0 transparent)', 'drop-shadow(0 0 18px #a64df2aa)', 'drop-shadow(0 0 0 transparent)'],
    transition: { opacity: { duration: .65 }, filter: { duration: .95, times: [0, .42, 1] } },
    transitionEnd: { filter: 'none' },
  },
}

const storyReveal: Variants = {
  visible: { transition: { delayChildren: .28, staggerChildren: .27 } },
}

const symbolReveal: Variants = {
  hidden: { opacity: 0, scale: .9, filter: 'drop-shadow(0 0 0 transparent)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: ['drop-shadow(0 0 0 transparent)', 'drop-shadow(0 0 7px #a64df2aa)', 'drop-shadow(0 0 0 transparent)'],
    transition: { duration: .62, filter: { duration: .75 } },
    transitionEnd: { filter: 'none' },
  },
}

const titleReveal: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: .45 } },
}

const inkReveal: Variants = {
  hidden: { opacity: 0, y: 5, filter: 'blur(2px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: .48, ease: 'easeOut' },
    transitionEnd: { filter: 'none' },
  },
}

const buttonReveal: Variants = {
  hidden: { opacity: 0, filter: 'drop-shadow(0 0 0 transparent)' },
  visible: {
    opacity: 1,
    filter: ['drop-shadow(0 0 0 transparent)', 'drop-shadow(0 0 8px #deb45dc9)', 'drop-shadow(0 0 0 transparent)'],
    transition: { duration: .56 },
    transitionEnd: { filter: 'none' },
  },
}

const sparks = [
  { left: '19%', top: '16%', drift: -12 },
  { left: '72%', top: '12%', drift: 16 },
  { left: '28%', top: '34%', drift: -18 },
  { left: '81%', top: '29%', drift: 13 },
  { left: '14%', top: '54%', drift: -10 },
  { left: '63%', top: '40%', drift: 15 },
  { left: '35%', top: '61%', drift: -15 },
  { left: '78%', top: '65%', drift: 12 },
]

export function MagicCreation({ headingRef, onBack }: { headingRef: Ref<HTMLHeadingElement>; onBack: () => void }) {
  const reducedMotion = useReducedMotion()
  const [sparksFinished, setSparksFinished] = useState(false)

  return (
    <div className="magic-creation">
      <motion.article
        className="magic-creation-book"
        aria-labelledby="magic-creation-title"
        initial={reducedMotion ? false : 'hidden'}
        animate={reducedMotion ? undefined : 'visible'}
        variants={scrollReveal}
      >
        {!reducedMotion && !sparksFinished && (
          <div className="magic-creation-sparks" aria-hidden="true">
            {sparks.map(({ left, top, drift }, index) => (
              <motion.span
                key={left}
                style={{ left, top }}
                initial={{ opacity: 0, scale: .65, x: 0, y: 0 }}
                animate={{ opacity: [0, .65, 0], scale: [.65, 1, .55], x: drift, y: -22 }}
                transition={{ duration: 1.15, delay: .12 + index * .11, times: [0, .38, 1] }}
                onAnimationComplete={index === sparks.length - 1 ? () => setSparksFinished(true) : undefined}
              />
            ))}
          </div>
        )}
        <motion.div className="magic-creation-story" variants={storyReveal}>
          <motion.div className="magic-creation-symbol" variants={symbolReveal}>
            <AlchemyMark size={44} />
          </motion.div>
          <motion.h2 variants={titleReveal} id="magic-creation-title" tabIndex={-1} ref={headingRef}>Como o Alchemy foi criado</motion.h2>
          <motion.p variants={inkReveal}>O Alchemy nasceu da minha vontade de transformar minha jornada de aprendizado como desenvolvedora em algo além de um portfólio tradicional. Queria criar uma experiência que pudesse ser explorada como uma história, capítulo por capítulo, unindo tecnologia, criatividade e identidade pessoal.</motion.p>
          <motion.p variants={inkReveal}>Minha admiração pelo universo medieval, místico e simbólico foi a principal inspiração para a identidade visual do projeto. Os grimórios, pergaminhos, portais e detalhes em violeta e dourado foram escolhidos para representar meu gosto pessoal e transformar a navegação em uma experiência imersiva.</motion.p>
          <motion.p variants={inkReveal}>O projeto foi desenvolvido utilizando React, TypeScript, Vite e CSS, com uma arquitetura baseada em componentes reutilizáveis. A navegação entre os capítulos utiliza fragmentos da URL (hash), permitindo acessar seções específicas e preservar o histórico do navegador.</motion.p>
          <motion.p variants={inkReveal}>Utilizei SVG e Motion (Framer Motion) para desenvolver elementos gráficos, animações e transições. Em protótipos separados, explorei Three.js e React Three Fiber, estudando conceitos de geometria, iluminação, profundidade e movimento tridimensional.</motion.p>
          <motion.p variants={inkReveal}>Cada etapa do desenvolvimento representou uma oportunidade de aprendizado, envolvendo planejamento, implementação, testes, correção de erros, responsividade, versionamento com Git e publicação pelo GitHub Pages.</motion.p>
          <motion.p variants={inkReveal}>O Alchemy representa a união entre tecnologia e imaginação. Mais do que apresentar minhas habilidades e projetos, ele conta a história da desenvolvedora que estou me tornando.</motion.p>
          <motion.button variants={buttonReveal} type="button" className="magic-creation-back" onClick={onBack}>
            <ArrowLeft size={17} aria-hidden="true" /> Voltar ao grimório
          </motion.button>
        </motion.div>
      </motion.article>
    </div>
  )
}
