import React from 'react'
import { Layers, Code, Globe, Navigation } from 'lucide-react'

function InfoCard({title, children, Icon}){
  return (
    <div className="card">
      <h3><span className="card-icon">{Icon ? <Icon size={18}/> : null}</span>{title}</h3>
      <p>{children}</p>
    </div>
  )
}

export default function Home(){
  return (
    <section className="home page-fade">
      <header className="hero">
        <h1>Atividade: Revisão — Aplicações Web</h1>
        <p className="subtitle">Aluno: Eduardo Lavall — Curso: Sistemas de Informação — Universidade Franciscana (UFN)</p>
      </header>

      <div className="intro">
        <p>Esta aplicação demonstra uma SPA moderna em React com componentes, roteamento, navegação sem reload, formulários e tema claro/escuro.</p>
      </div>

      <div className="cards">
        <InfoCard title="React" Icon={Code}>Biblioteca declarativa para construir interfaces reutilizáveis com componentes.</InfoCard>
        <InfoCard title="Componentes" Icon={Layers}>Peças isoladas de UI que compõem a aplicação e facilitam manutenção.</InfoCard>
        <InfoCard title="SPA" Icon={Globe}>Single Page Application: navegação sem reload, renderização no cliente.</InfoCard>
        <InfoCard title="React Router" Icon={Navigation}>Gerencia rotas e navegação em aplicações React.</InfoCard>
      </div>
    </section>
  )
}
