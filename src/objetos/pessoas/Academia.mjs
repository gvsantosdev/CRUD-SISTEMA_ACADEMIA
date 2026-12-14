import Aluno from './Aluno.mjs'
import Personal from './Personal.mjs'

export default class Academia {
    
    #Alunos = new Map();
    #Personais = new Map();

   adicionar_aluno(aluno) {
    if (aluno instanceof Aluno && !this.buscar_aluno(aluno.cpf)) {
        this.#Alunos.set(aluno.cpf, aluno);
        return true;
    }

    return false;
    }
 

    buscar_aluno(cpf) {
        return this.#Alunos.get(cpf) || null;
    }
    remover_aluno(cpf) {
        
        if(this.#Alunos.delete(this.buscar_aluno(cpf))) {
            return true;
        }
        return false;
    }
    
    adicionar_personal(personal) {
        if (personal instanceof Personal && !this.bucar_personal(personal.cpf)) {
            this.#Personais.set(Personal.cpf, personal);
            return true;
    }
    return false;
    }

    buscar_personal(cpf) {
        return this.#Personais.get(cpf);
    }

    remover_personal(cpf) {
        if (this.#Personais.delete(this.buscar_personal(cpf))) {
            return true;
        }
        return false;
    }
    
    }


