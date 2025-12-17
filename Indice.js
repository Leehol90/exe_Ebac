var indMenor, indMaior

class Indice {

    constructor(rVetor, size) {
        var vetor = rVetor
        var menorValor = vetor[0], maiorValor = vetor[0]

        for (let i = 0; i < size; i++) {
            if (menorValor >= vetor[i]) {
                menorValor = vetor[i]
                indMenor = i
            }
            if (maiorValor <= vetor[i]) {
                maiorValor = vetor[i]
                indMaior = i
            }
        }

        console.log('O vetor tem ' + vetor.length + ' posições')
        console.log('O menor valor está na posição ' + indMenor)
        console.log('O maior valor está na posição ' + indMaior)

    }

getIndiceMenor() {
    return indMenor
}

getIndiceMaior() {
    return indMaior
}
}

module.exports = { Indice }