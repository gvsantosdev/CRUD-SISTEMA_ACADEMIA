function ListaAlunos({ alunos }) {

    return (
        <div>
            <h2>Lista de Alunos</h2>

            {alunos.map((aluno) => (
                <div key={aluno.cpf}>
                    <h3>{aluno.nome}</h3>
                    <p>CPF: {aluno.cpf}</p>
                </div>
            ))}
        </div>
    )
}

export default ListaAlunos;