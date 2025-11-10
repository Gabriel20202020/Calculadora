//Acessando input
const tela = document.getElementById(`Tela`);
//A função esta adicionando um numero ou operador á tela
function adicionarValor(valor){
    tela.value += valor
}

function limparTela(){
    tela.value = ""
}

function apagarUltimo(){
    tela.value = tela.value.slice(0, -1)
}

function calcularResultado(){
    try { //define um bloco de codigo que o programa tentara colocar
         tela.value = eval(tela.value) //ATENÇÃO: eval executa codigo JavaScript - funciona para expressoes matematicas simples, mas requer cuidado com entrada do usuario
    } catch// captura qualquer erro vindo do try (por exemplo expressão invalida)
    {
        tela.value = "Erro"
    }
}  
// ele faz a calculadora entender que voce esta colocando o numero pelo teclado
document.addEventListener("keydown" , function(evento){ // Nova declaração, ela mostra literalmente oque ele esta clicando
 const tecla = evento.key; // pega o valor da tecla pressionad (ex. : "1", "+" "Enter" , "Backspace")
    if("0123456789+/-*".includes(tecla)) {
        adicionarValor(tecla)
    }
    if (tecla === "Backspace"){
        apagarUltimo();
    }
    if (tecla === "Enter" || tecla === "="){
        calcularResultado();
    }
    if (tecla === "Escape")
        limparTela();
}
)
