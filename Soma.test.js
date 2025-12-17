const { soma } = require("./Soma")

describe('Soma', () =>{
    it('teste da função Soma', () =>{
        expect(soma(5,1000)).toBe(99500)
    })
})