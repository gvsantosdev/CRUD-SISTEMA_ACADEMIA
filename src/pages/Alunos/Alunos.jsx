import Alunos from '../../objetos/pessoas/Academia.mjs'


function Aluno () {

    const alunos = Alunos.getAlunos()
    return (
    <>
    <h1>Lista de Alunos</h1>

    {
        alunos.map((aluno) => (<div key={aluno.cpf}><h3>{aluno.nome}</h3> <p>Idade {aluno.idade}</p> <a href='/editar'>Editar</a></div>))
        
    }
    </>
    )
}