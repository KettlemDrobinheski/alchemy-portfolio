import { ArrowLeft } from 'lucide-react'
import type { Ref } from 'react'
import { AlchemyMark } from '../AlchemyMark'
import './magic-creation.css'

export function MagicCreation({ headingRef, onBack }: { headingRef: Ref<HTMLHeadingElement>; onBack: () => void }) {
  return (
    <div className="magic-creation">
      <article className="magic-creation-book" aria-labelledby="magic-creation-title">
        <div className="magic-creation-story">
          <AlchemyMark size={44} />
          <h2 id="magic-creation-title" tabIndex={-1} ref={headingRef}>Como o Alchemy foi criado</h2>
          <p>O Alchemy nasceu da minha vontade de transformar minha jornada de aprendizado como desenvolvedora em algo além de um portfólio tradicional. Queria criar uma experiência que pudesse ser explorada como uma história, capítulo por capítulo, unindo tecnologia, criatividade e identidade pessoal.</p>
          <p>Minha admiração pelo universo medieval, místico e simbólico foi a principal inspiração para a identidade visual do projeto. Os grimórios, pergaminhos, portais e detalhes em violeta e dourado foram escolhidos para representar meu gosto pessoal e transformar a navegação em uma experiência imersiva.</p>
          <p>O projeto foi desenvolvido utilizando React, TypeScript, Vite e CSS, com uma arquitetura baseada em componentes reutilizáveis. A navegação entre os capítulos utiliza fragmentos da URL (hash), permitindo acessar seções específicas e preservar o histórico do navegador.</p>
          <p>Utilizei SVG e Motion (Framer Motion) para desenvolver elementos gráficos, animações e transições. Em protótipos separados, explorei Three.js e React Three Fiber, estudando conceitos de geometria, iluminação, profundidade e movimento tridimensional.</p>
          <p>Cada etapa do desenvolvimento representou uma oportunidade de aprendizado, envolvendo planejamento, implementação, testes, correção de erros, responsividade, versionamento com Git e publicação pelo GitHub Pages.</p>
          <p>O Alchemy representa a união entre tecnologia e imaginação. Mais do que apresentar minhas habilidades e projetos, ele conta a história da desenvolvedora que estou me tornando.</p>
          <button type="button" className="magic-creation-back" onClick={onBack}>
            <ArrowLeft size={17} aria-hidden="true" /> Voltar ao grimório
          </button>
        </div>
      </article>
    </div>
  )
}
