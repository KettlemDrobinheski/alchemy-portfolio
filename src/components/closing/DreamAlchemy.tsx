import { ArrowLeft } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { Ref } from 'react'
import './dream-alchemy.css'

const paragraphs = [
  'Assim como os antigos alquimistas buscavam transformar metais em ouro, nós também carregamos o poder de transformar nossas experiências em algo extraordinário.',
  'Cada erro ensina, cada conquista ilumina e cada desafio revela uma força que ainda não conhecíamos.',
  'Afinal, a maior alquimia não está nos livros antigos, mas na coragem de transformar a própria história.',
]

const reveal = {
  hidden: { opacity: 0, y: 6 },
  visible: (index: number) => ({ opacity: 1, y: 0, transition: { delay: 0.72 + index * 0.16, duration: 0.45 } }),
}

export function DreamAlchemy({ headingRef, onBack }: { headingRef: Ref<HTMLHeadingElement>; onBack: () => void }) {
  const reducedMotion = useReducedMotion()

  return (
    <section className="dream-alchemy" aria-labelledby="dream-alchemy-title">
      <div className="dream-alchemy__atmosphere" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} style={{
            left: ((index * 37 + 7) % 97) + '%',
            top: ((index * 23 + 12) % 89) + '%',
            animationDelay: '-' + index * 0.8 + 's',
          }} />
        ))}
      </div>

      <motion.article className="dream-alchemy__scroll"
        initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={reducedMotion ? { duration: 0 } : { delay: 0.22, duration: 0.65 }}
      >
        <motion.div initial={reducedMotion ? false : 'hidden'} animate="visible">
          <motion.h2 id="dream-alchemy-title" ref={headingRef} tabIndex={-1} variants={reveal} custom={0}>
            A Alquimia dos Sonhos
          </motion.h2>
          <motion.p className="dream-alchemy__opening" variants={reveal} custom={1}>
            “Há uma magia silenciosa em quem transforma dificuldades em aprendizado e sonhos em novos caminhos.”
          </motion.p>
          <div className="dream-alchemy__text">
            {paragraphs.map((paragraph, index) => (
              <motion.p key={paragraph} variants={reveal} custom={index + 2}>{paragraph}</motion.p>
            ))}
          </div>
          <motion.p className="dream-alchemy__ending" variants={reveal} custom={5}>
            ✦ A verdadeira magia é a transformação. ✦
          </motion.p>
          <button type="button" className="dream-alchemy__continue" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" /> Voltar ao grimório
          </button>
        </motion.div>
      </motion.article>
    </section>
  )
}
