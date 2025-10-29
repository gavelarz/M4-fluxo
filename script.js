
// Função para exibir o menu principal
function exibirMenu() {
    let menu = "=== Menu de Exercícios ===\n";
    menu += "Fáceis:\n";
    menu += "1. Listar nomes com for...of\n";
    menu += "2. Somar valores com for...of\n";
    menu += "3. Exibir propriedades de um objeto com for...in\n";
    menu += "4. Contar quantas propriedades tem um objeto\n";
    menu += "Médios:\n";
    menu += "5. Concatenar nomes em uma string com for...of\n";
    menu += "6. Imprimir tipos de dados de elementos de um array\n";
    menu += "7. Transformar valores de um objeto\n";
    menu += "8. Converter objeto em array de strings\n";
    menu += "Difíceis:\n";
    menu += "9. Contar quantos valores únicos existem em um array\n";
    menu += "10. Criar um objeto com a contagem de caracteres de uma frase\n";
    menu += "0. Sair\n";
    menu += "===========================";
    alert(menu);
}

// Função para o exercício 1: Listar nomes com for...of
function exercicio1() {
    const nomes = ["Ana", "Bruno", "Carlos", "Diana", "Eduardo"];
    let resultado = "Nomes:\n";
    for (const nome of nomes) {
        resultado += nome + "\n";
    }
    alert(resultado);
}

// Função para o exercício 2: Somar valores com for...of
function exercicio2() {
    const numeros = [10, 20, 30, 40, 50];
    let soma = 0;
    for (const num of numeros) {
        soma += num;
    }
    alert("Soma total: " + soma);
}

// Função para o exercício 3: Exibir propriedades de um objeto com for...in
function exercicio3() {
    const pessoa = { nome: "João", idade: 25, cidade: "São Paulo" };
    let resultado = "Propriedades do objeto pessoa:\n";
    for (const chave in pessoa) {
        resultado += `${chave}: ${pessoa[chave]}\n`;
    }
    alert(resultado);
}

// Função para o exercício 4: Contar quantas propriedades tem um objeto
function exercicio4() {
    const objeto = { a: 1, b: 2, c: 3, d: 4 };
    let contador = 0;
    for (const chave in objeto) {
        contador++;
    }
    alert("Número de propriedades: " + contador);
}

// Função para o exercício 5: Concatenar nomes em uma string com for...of
function exercicio5() {
    const nomes = ["Ana", "Bruno", "Carlos"];
    let stringConcatenada = "";
    for (const nome of nomes) {
        stringConcatenada += nome + ", ";
    }
    // Remover a última vírgula e espaço
    stringConcatenada = stringConcatenada.slice(0, -2);
    alert("Nomes concatenados: " + stringConcatenada);
}

// Função para o exercício 6: Imprimir tipos de dados de elementos de um array
function exercicio6() {
    const arrayMisto = [42, "Olá", true, null, { chave: "valor" }];
    let resultado = "Tipos dos elementos:\n";
    for (const elemento of arrayMisto) {
        resultado += typeof elemento + "\n";
    }
    alert(resultado);
}

// Função para o exercício 7: Transformar valores de um objeto
function exercicio7() {
    const pessoas = { Ana: 20, Bruno: 25, Carlos: 30 };
    let resultado = "Idades originais:\n";
    for (const nome in pessoas) {
        resultado += `${nome}: ${pessoas[nome]}\n`;
    }
    resultado += "Idades após adicionar 1 ano:\n";
    for (const nome in pessoas) {
        pessoas[nome] += 1;
        resultado += `${nome}: ${pessoas[nome]}\n`;
    }
    alert(resultado);
}

// Função para o exercício 8: Converter objeto em array de strings
function exercicio8() {
    const objeto = { nome: "Maria", idade: 28, cidade: "Rio de Janeiro" };
    const arrayStrings = [];
    for (const chave in objeto) {
        arrayStrings.push(`${chave}: ${objeto[chave]}`);
    }
    alert("Array de strings: " + arrayStrings.join(", "));
}

// Função para o exercício 9: Contar quantos valores únicos existem em um array
function exercicio9() {
    const arrayComRepetidos = [1, 2, 2, 3, 4, 4, 5, 1];
    const conjuntoUnicos = new Set();
    for (const valor of arrayComRepetidos) {
        conjuntoUnicos.add(valor);
    }
    alert("Número de valores únicos: " + conjuntoUnicos.size);
}

// Função para o exercício 10: Criar um objeto com a contagem de caracteres de uma frase
function exercicio10() {
    const frase = prompt("Digite uma frase:");
    const contagem = {};
    for (const char of frase.toLowerCase()) {
        if (char !== ' ') { // Ignorar espaços
            contagem[char] = (contagem[char] || 0) + 1;
        }
    }
    alert("Contagem de caracteres: " + JSON.stringify(contagem));
}

// Função principal para executar o menu
function main() {
    let opcao;
    do {
        exibirMenu();
        opcao = parseInt(prompt("Escolha um exercício (0 para sair):"));
        switch (opcao) {
            case 1:
                exercicio1();
                break;
            case 2:
                exercicio2();
                break;
            case 3:
                exercicio3();
                break;
            case 4:
                exercicio4();
                break;
            case 5:
                exercicio5();
                break;
            case 6:
                exercicio6();
                break;
            case 7:
                exercicio7();
                break;
            case 8:
                exercicio8();
                break;
            case 9:
                exercicio9();
                break;
            case 10:
                exercicio10();
                break;
            case 0:
                alert("Saindo...");
                break;
            default:
                alert("Opção inválida. Tente novamente.");
        }
    } while (opcao !== 0);
}

// Executar o programa
main();