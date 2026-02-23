// 01
const copiarArray = (arr) => [...arr];

const numeros = [1, 2, 3];
const copia = copiarArray(numeros);
console.log(copia); 

// 02
const adicionarItem = (arr, item) => [...arr, item];

const frutas = ["🍎 Maçã", "🍌 Banana"];
const novasFrutas = adicionarItem(frutas, "🍇 Uva");
console.log(novasFrutas); 

// 03
const combinarArrays = (arr1, arr2) => [...arr1, ...arr2];

console.log(combinarArrays([1, 2, 3], [4, 5, 6])); 

// 04

/* Não. O array lista permanece [10, 20, 30]. Ao usar [...lista], o JavaScript cria uma nova referência de memória para o array copia. Portanto, qualquer operação (como o .push()) feita em copia não afeta o original. */

// 05
const atualizarIdade = (usuario, novaIdade) => ({ ...usuario, idade: novaIdade });

const usuario = { nome: "Ana", idade: 25 };
const usuarioAtualizado = atualizarIdade(usuario, 26);
console.log(usuarioAtualizado); 

// 06
const adicionarPropriedade = (obj, chave, valor) => ({ ...obj, [chave]: valor });

console.log(adicionarPropriedade({ nome: "Carlos" }, "cargo", "Dev")); 

// 07
const adicionarAoCarrinho = (carrinho, produto) => [...carrinho, produto];

const carrinho = [{ nome: "Teclado", preco: 200 }];
const novoCarrinho = adicionarAoCarrinho(carrinho, { nome: "Mouse", preco: 150 });

console.log(novoCarrinho);

// 08
const carnes = ["🥩"];
const massas = ["🍝"];
const sobremesas = ["🍰"];

const menuCompleto = [...carnes, ...massas, ...sobremesas];
console.log(menuCompleto);

// 09
function somarTresNumeros(a, b, c) {
  return a + b + c;
}

const numerosSoma = [10, 20, 30];
console.log(somarTresNumeros(...numerosSoma)); 

// 10
/* Se você passar apenas dois valores (ex: [10, 20]), o terceiro parâmetro (c) será undefined. Como 10 + 20 + undefined resulta em NaN (Not a Number), a função retornará esse valor. */

// 11
const atualizarPerfil = (usuario, novosDados) => ({ ...usuario, ...novosDados });

const perfilOriginal = { nome: "Leo", email: "leo@email.com", ativo: false };
const updates = { email: "leo.novo@email.com", ativo: true };

console.log(atualizarPerfil(perfilOriginal, updates));

// 12
const configurarSistema = (padrao, usuario) => ({ ...padrao, ...usuario });

console.log(configurarSistema({ nome: "Leo", email: "leo@email.com" }, { email: "leo.novo@email.com", ativo: true }));

// 13
const fazerJogada = (tabuleiro, posicao, simbolo) => {
  const novoTabuleiro = [...tabuleiro]; 
  novoTabuleiro[posicao] = simbolo;      
  return novoTabuleiro;
};

const fazerJogadaPro = (tab, pos, simb) => tab.map((item, i) => i === pos ? simb : item);

// 14

/*No React, o estado (state) deve ser tratado como imutável. O framework utiliza a comparação de referências de memória para detectar mudanças e decidir se deve renderizar o componente novamente. Se você alterar um array ou objeto diretamente (ex: meuObjeto.nome = "João"), a referência de memória continua a mesma e o React pode não perceber a mudança. O Spread Operator facilita a criação de novos objetos/arrays baseados nos antigos de forma concisa, garantindo que o React detecte a nova referência e atualize a interface corretamente. */

