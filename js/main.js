// Variáveis, Funções e Dom

// console.log serve para imprimir mensagens no inspetor do navegador (F12).
// Usamos isso para ter certeza que o arquivo carregou.
console.log("Sistema Onyx carregado com sucesso!");

/* Função: É um bloco de codigo que só executa quando é chamado */
/* Pense nela como uma receita de bolo. Ela fica guardada até você decidir cozinhar. */
function assinarNewsletter() {

    // 1. VARIÁVEIS (let vs const)
    // const: Usamos para coisas que NÃO mudam (Constante).
    // let: Usamos para coisas que podem mudar de valor.
    
    // Aqui estamos indo no HTML (document) e pegando o elemento pelo ID.
    const campoEmail = document.getElementById('emailInput');

    // Agora pegamos apenas o Valor ( o texto) que está escrito dentro do campo.
    const valorEmail = campoEmail.value;

    // console.log para você ver o que está acontecendo por tra das cortinas
    console.log("O usuário digitou: " + valorEmail);

    // Condicionais if / else
    // A lógica de decisão. Se isso acontecer, faça X. Senão, faça Y.
    if (valorEmail === "") {
        // se o valor for vazio aspas vazias
        alert("Erro: por favor, digite seu e-email.");

        // Adicionar uma borda vermelha para indicar erro visualmente
        campoEmail.style.border = "2px solid red";

    } else {
        // Se tiver qualquer coisa escrita
        alert("Sucesso! o e-mail " + valorEmail + " foi cadastrado");

        // Limpar o campo, Reseta para vazio
        campoEmail.value = "";

        // Remove a borda vermelha ou colocar verde
        campoEmail.style.border = "1px solid green";
    }
}