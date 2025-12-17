const { Indice } = require("./Indice")

const vetor = [8,103,47,92,55,4,17,72,34,20,67,99,24,76,81,6]
const indice = new Indice(vetor, vetor.length)

describe('Indice', () =>{
    
    it('teste do indice menor', () =>{
        expect(indice.getIndiceMenor()).toBe(5)
    }),
    it('teste do indice maior', () =>{
        expect(indice.getIndiceMaior()).toBe(1)
    })
})