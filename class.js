// criando classes
// camelCase - functions,variaveis
// snake_case - somente variaveis
// PascalCase - para class
// kebab-case - arquivo, pasta 


class Pessoa {
    constructor(nomePessoa, idadePessoa, profissaoPessoa) {
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa
        
    }
    quemSouEu() {
        return `oi Eu sou o ${this.nome}, tenho ${this.idade} anos e trabalho como ${this.profissao}  `
    }


    atualizarProfessao(novaProfessao) {
        if (novaProfessao == "") {
            console.log("por favor informe uma profissao valida!")
            return false

        }
        this.profissao = novaProfessao
    }

    atualizarEndereco(lougradouro, nCasa) {
        if (lougradouro != "" && nCasa >= 0) {
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        } else {
            console.log("Endereço Não cadastrado, por favor revise!")
        }
    }

    novoEndereco(lougradouro, nCasa) {
        if (lougradouro != "" && nCasa >= 0) {
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        } else {
            console.log("Endereço Não cadastrado, por favor revise!")
        }
    }
}

let pessoa01 = new Pessoa("Gustavo", 19, "Lider de Estoque")


console.log(pessoa01.quemSouEu())

pessoa01.atualizarEndereco("rua da prata",10)





