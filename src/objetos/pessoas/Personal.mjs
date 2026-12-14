export default class Personal extends Pessoa {
    #especialidade;
    #registroProfissional;

    setEspecialidade(especialidade) {
        if(especialidade) {
            this.#especialidade = especialidade;
            return true;
        }
        return false;
    }
    setRegistroProfissional(registroProfissional) {
        if(registroProfissional) {
            this.#registroProfissional = registroProfissional;
            return true;
        }
        return false;
    }

    getEspecialidade() {
        return this.#especialidade;
    }
    getRegistroProfissional() {
        return this.#registroProfissional;
    }
}