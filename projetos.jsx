import React from 'react'

function Projetos() {
  const projetos = [
    {
      id: 1,
      titulo: "Projeto 01 - Calculadora",
      descricao: "Uma calculadora simples feita com HTML, CSS e JavaScript.",
      gist: "https://gist.github.com/"
    },
    {
      id: 2,
      titulo: "Projeto 02 - Portfólio",
      descricao: "Este próprio portfólio feito em React, mostrando minhas informações, hobbies e projetos.",
      gist: "https://gist.github.com/"
    }
  ]

  return (
    <section id="projetos">
      <h3>Meus Projetos</h3>

      {projetos.map(projeto => (
        <div key={projeto.id} className="projeto">
          <h4>{projeto.titulo}</h4>
          <p>{projeto.descricao}</p>
          <div className="projeto-buttons">
            <a 
              href={projeto.gist} 
              target="_blank" 
              rel="noopener noreferrer"
              className="botao"
            >
              📝 Ver no Gist
            </a>
          </div>
        </div>
      ))}
    </section>
  )
}

export default Projetos
