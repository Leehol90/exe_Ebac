const { MDC } = require('./MDC')

describe('MDC', () =>{
    it('teste de função MDC', () =>{
        expect(MDC(48,12)).toBe(12)
    })
})