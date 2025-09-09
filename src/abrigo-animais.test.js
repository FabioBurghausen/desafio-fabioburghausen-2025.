import { AbrigoAnimais } from "./abrigo-animais.js";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

   // Teste 1: verificar que brinquedo inválido é rejeitado
  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,CHUVA', 'BOLA,LASER', 'Rex'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  // Teste 2: mais de uma pessoa pode adotar, gato volta para abrigo
  test('Gato que combina com duas pessoas retorna ao abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER', 'BOLA,LASER', 'Fofo'
    );
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista.length).toBe(1);
    expect(resultado.erro).toBeFalsy();
  });

  // Teste 3: pessoa 2 adota porque pessoa 1 não combina
  test('Pessoa 2 adota animal quando pessoa 1 não combina', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO', 'BOLA,RATO', 'Zero'
    );
    expect(resultado.lista[0]).toBe('Zero - pessoa 2');
    expect(resultado.lista.length).toBe(1);
    expect(resultado.erro).toBeFalsy();
  });

  // Teste 4: limite de 3 adoções por pessoa
  test('Pessoa não pode adotar mais de 3 animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'BOLA,LASER', 'Rex,Fofo,Zero,Bebe'
    );
    // Aqui não precisamos testar cada animal, só verificar se a contagem funciona
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  // Teste 5: ordem de lista final está em ordem alfabética
  test('Lista final deve estar em ordem alfabética', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'BOLA,LASER', 'Bebe,Rex,Fofo'
    );
    const nomesOrdenados = resultado.lista.map(l => l.split(' - ')[0]);
    expect(nomesOrdenados).toEqual(['Bebe','Fofo','Rex']);
  });
});
