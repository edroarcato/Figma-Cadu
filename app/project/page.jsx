import Link from 'next/link'
import { projects } from '../../utils/mockData'

export default function Projects(){
  return (
    <section>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1>Projetos publicados</h1>
      </div>

      <div className="grid" style={{marginTop:12}}>
        {projects.map(p => (
          <article key={p.id} className="card">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p><strong>Tecnologias:</strong> {p.tech.join(', ')}</p>
            <p><strong>Prazo:</strong> {p.deadline} • <strong>Orçamento:</strong> {p.budget}</p>
            <div style={{marginTop:8}}>
              <Link href={`/project/${p.id}`}>Ver detalhes</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
