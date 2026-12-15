export default class Treino {
    #alunoId;
    #exercicios = [];
    #frequencia;
    #professorId;

    adicionar_exercicio(exercicio) {
        return this.#exercicios.push(exercicio) || null;
    }

    remover_exercicio(exercicio) {
    return this.#exercicios = this.#exercicios.filter((item) => item !== exercicio);
    }

    
    setAlunoId(alunoId) {
        if (alunoId) {
            this.#alunoId = alunoId;
            return true;
        }
        return false;
    }


    setExercicios(exercicios) {
        if (Array.isArray(exercicios)) {
            this.#exercicios = exercicios;
            return true;
        }
        return false;
    }

    setFrequencia(frequencia) {
        if (frequencia) {
            this.#frequencia = frequencia;
            return true;
        }
        return false;
    }

    setProfessorId(professorId) {
        if (professorId) {
            this.#professorId = professorId;
            return true;
        }
        return false;
    }

    getAlunoId() {
        return this.#alunoId;
    }

    getExercicios() {
        return this.#exercicios;
    }

    getFrequencia() {
        return this.#frequencia;
    }

    getProfessorId() {
        return this.#professorId;
    }
}
