const funcoes = require("./funcoes")

test("Testar se o número é par",function(){
    expect(funcoes.ehPar(2)).toBe(true)
    expect(funcoes.ehPar(3)).toBe(false)
})

test("Testar palavras com mais de 5 letras",function(){
    const palavraLonga = funcoes.temMaisDeCincoLetras("testar")
    const palavraCurta = funcoes.temMaisDeCincoLetras("teste")
    expect(palavraLonga).toBe(true)
    expect(palavraCurta).toBe(false)
})

test("Verificar se é mairo de idade",function(){
    expect(funcoes.verificarIdade(19)).toBe("maior de idade")
     expect(funcoes.verificarIdade(16)).toBe("menor de idade")
})

test("Verificando a função de somar",function(){
    expect(funcoes.somar(22,2)).toBe(24)
})

test("Testar palavras que começa com a letra A",function(){
    const palavraCorreta = funcoes.nomeComecaComA("Aline")
    const palavraIncorreta = funcoes.nomeComecaComA("lucas")
    expect(palavraCorreta).toBe(true)
    expect(palavraIncorreta).toBe(false)
})

test("Testar texto com campo vazio",function(){
    const textoVazio = funcoes.campoVazio("")
    const textoPreenchido = funcoes.campoVazio("oi")
    expect(textoVazio).toBe(true)
    expect(textoPreenchido).toBe(false)
})

test("Testar se a senha é valida",function(){
    const senhaCerta = funcoes.senhaValida("123456")
    const senhaErrada = funcoes.senhaValida("1234")
    expect(senhaCerta).toBe(true)
    expect(senhaErrada).toBe(false)
})

test("Verificar se o número é positivo,negativo ou zero",function(){
    const numeroPositivo = funcoes.tipoNumero(3)
    const numeroNegativo = funcoes.tipoNumero(-3)
    const zero = funcoes.tipoNumero(0)
    expect(numeroPositivo).toBe("positivo")
    expect(numeroNegativo).toBe("negativo")
    expect(zero).toBe("zero")
})

test("Verificando a função de multiplicar",function(){
    expect(funcoes.multiplicar(7,3)).toBe(21)
})

test("Verificar os EMAILS com @",function(){
    const emailCorreto = funcoes.emailValido("lucas@.com")
    const emailIncorreto = funcoes.emailValido("lucas.com")
    expect(emailCorreto).toBe(true)
    expect(emailIncorreto).toBe(false)
})

test("Verificar se pode votar",function(){
    expect(funcoes.podeVotar(17)).toBe(true)
     expect(funcoes.podeVotar(13)).toBe(false)
})

test("Testar palavras que tem todas as letras maiusculas",function(){
    const palavraCorreta = funcoes.estaMaiusculo("VAMOS")
    const palavraIncorreta = funcoes.estaMaiusculo("vamos")
    expect(palavraCorreta).toBe(true)
    expect(palavraIncorreta).toBe(false)
})

test("Verificar se a nota é maior ou igual a 7",function(){
    expect(funcoes.passou(7)).toBe(true)
     expect(funcoes.passou(4)).toBe(false)
})

test("Verificar se o número está entre 10 a 20",function(){
    expect(funcoes.entreDezEVinte(11)).toBe(true)
     expect(funcoes.entreDezEVinte(22)).toBe(false)
})

test("Verificar na lista um nome especifico",function(){
    expect(funcoes.nomeNaLista("Maria")).toBe(true)
    expect(funcoes.nomeNaLista("Carlos")).toBe(false)
})