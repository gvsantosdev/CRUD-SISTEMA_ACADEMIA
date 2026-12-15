export default class Pessoa {

    #cpf
    #nome;
    #idade;
    #sexo;

    setCpf(cpf) {
        if (cpf) {
            this.#cpf = cpf;
            return true;
        }
        return false;
    }

    setNome (nome) {
        if(nome && typeof nome == 'string') {
            this.#nome = nome;
            return true;
        }
        return false;
    }
    
    setIdade(idade) {
        if( idade && typeof idade == 'number') {
            this.#idade = idade;
            return true;
        }
        return false;
    }
    
    setSexo(sexo) {
        if (sexo && typeof sexo == 'string') {
            sexo = sexo.toLowerCase().trim();
            this.#sexo = sexo;
            return true;
        }
        return false;
    }

    getNome() {
        return this.#nome;
    }
    
    getIdade() {
        return this.#idade;
    }
    getSexo() {
        return this.#sexo;
    }
    getCpf() {
        return this.#cpf;
    }
}

module.export = Pessoa;