class AbrigoAnimais {


  //  Lista de animais e seus brinquedos favoritos

  static ANIMAIS = {
    Rex: { especie: 'cão', favoritos: ['RATO', 'BOLA'] },
    Mimi: { especie: 'gato', favoritos: ['BOLA', 'LASER'] },
    Fofo: { especie: 'gato', favoritos: ['BOLA', 'RATO', 'LASER'] },
    Zero: { especie: 'gato', favoritos: ['RATO', 'BOLA'] },
    Bola: { especie: 'cão', favoritos: ['CAIXA', 'NOVELO'] },
    Bebe: { especie: 'cão', favoritos: ['LASER', 'RATO', 'BOLA'] },
    Loco: { especie: 'jabuti', favoritos: ['SKATE', 'RATO'] }
  }

 
  //  Brinquedos válidos

  static BRINQUEDOS_VALIDOS = new Set(['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']);


  //  Função para limpar listas de strings
  //    - remove espaços extras
  //    - remove entradas vazias
 
  static limparLista(texto) {
    if (typeof texto !== "string") return [];

    let lista = texto.split(',');
    let listaLimpa = [];

    for (let i = 0; i < lista.length; i++) {
      let item = lista[i].trim();
      if (item !== '') listaLimpa.push(item);
    }

    return listaLimpa;
  }

 
  // Função para validar brinquedos
  //    - verifica se todos são válidos
  //    - verifica se não existem duplicados
  
  static validarBrinquedos(brinquedos) {
    let setBrinquedos = new Set();

    for (let i = 0; i < brinquedos.length; i++) {
      let b = brinquedos[i];

      if (!AbrigoAnimais.BRINQUEDOS_VALIDOS.has(b)) return false;
      if (setBrinquedos.has(b)) return false;

      setBrinquedos.add(b);
    }

    return true; // tudo válido
  }

  
  // 5️ Função que verifica se os brinquedos da pessoa combinam com os favoritos do animal
  //    - respeita a ordem dos brinquedos
  
  static combinaBrinquedo(brinquedosPessoa, favoritosAnimal) {
    let indexPessoa = 0;

    for (let i = 0; i < favoritosAnimal.length; i++) {
      let brinquedo = favoritosAnimal[i];
      let achou = false;

      while (indexPessoa < brinquedosPessoa.length) {
        if (brinquedosPessoa[indexPessoa] === brinquedo) {
          achou = true;
          indexPessoa++;
          break;
        }
        indexPessoa++;
      }

      if (!achou) return false; // algum brinquedo não foi encontrado
    }

    return true; // todos encontrados na ordem
  }

 
  // 6️ Método principal: encontraPessoas
 
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    // Limpar as listas
    let pessoa1 = AbrigoAnimais.limparLista(brinquedosPessoa1);
    let pessoa2 = AbrigoAnimais.limparLista(brinquedosPessoa2);
    let animais = AbrigoAnimais.limparLista(ordemAnimais);

    // Verificar se todos os animais existem
    for (let i = 0; i < animais.length; i++) {
      if (!AbrigoAnimais.ANIMAIS.hasOwnProperty(animais[i])) {
        return { erro: 'Animal inválido' };
      }
    }

    // Validar os brinquedos das pessoas
    if (!AbrigoAnimais.validarBrinquedos(pessoa1) || !AbrigoAnimais.validarBrinquedos(pessoa2)) {
      return { erro: 'Brinquedo inválido' };
    }

    // Variáveis para contar quantos animais cada pessoa já adotou
    let contarPessoa1 = 0;
    let contarPessoa2 = 0;

    let listaResultado = [];

    // Loop pelos animais
    for (let i = 0; i < animais.length; i++) {
      let animal = animais[i];
      let favoritos = AbrigoAnimais.ANIMAIS[animal].favoritos;
      let especie = AbrigoAnimais.ANIMAIS[animal].especie;

      let podePessoa1 = AbrigoAnimais.combinaBrinquedo(pessoa1, favoritos);
      let podePessoa2 = AbrigoAnimais.combinaBrinquedo(pessoa2, favoritos);

      let dono = 'abrigo'; 

      // Regras de adoção
      if (especie === 'gato') {
        if (podePessoa1 && !podePessoa2 && contarPessoa1 < 3) {
          dono = 'pessoa 1';
          contarPessoa1++;
        } else if (!podePessoa1 && podePessoa2 && contarPessoa2 < 3) {
          dono = 'pessoa 2';
          contarPessoa2++;
        } else if (podePessoa1 && podePessoa2) {
          dono = 'abrigo';
        }
      } else { // cão e outros animais
        if (podePessoa1 && !podePessoa2 && contarPessoa1 < 3) {
          dono = 'pessoa 1';
          contarPessoa1++;
        } else if (!podePessoa1 && podePessoa2 && contarPessoa2 < 3) {
          dono = 'pessoa 2';
          contarPessoa2++;
        } else if (podePessoa1 && podePessoa2) {
          dono = 'abrigo';
        }
      }

      // Adiciona resultado
      listaResultado.push(`${animal} - ${dono}`);
    }

    // Ordena por ordem alfabética
    listaResultado.sort();

    return { lista: listaResultado };
  }
}


export {AbrigoAnimais};