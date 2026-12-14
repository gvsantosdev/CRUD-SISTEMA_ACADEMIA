export default class Aluno extends Pessao {
    #objetivo;
    #plano;

    setObjetivo(objetivo) {
        if (objetivo) {
            this.#objetivo = objetivo;
            return true;
        }
        return false;
    }

    setPlano(plano) {
        if(plano) {
            this.#plano = plano;
            return true;
        }
        return false;
    }

    getObjetivo() {
        return this.#objetivo;
    }
    
    getPlano() {
        return this.#plano;
    }
}