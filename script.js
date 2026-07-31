// ==========================
// DIGITAÇÃO INICIAL
// ==========================

const titulo = "Olá, Luana! ❤️";

const texto = 
"Preparei uma surpresa especial para você.\n" +
"Esse é seu presente, feito com muito carinho para deixar seu dia ainda mais feliz. ✨";


let letraTitulo = 0;
let letraTexto = 0;


function escreverTitulo(){

    if(letraTitulo < titulo.length){

        document.getElementById("tituloDigitado").innerHTML += titulo.charAt(letraTitulo);

        letraTitulo++;

        setTimeout(escreverTitulo,150);

    } else {

        setTimeout(escreverTexto,500);

    }

}



function escreverTexto(){

    if(letraTexto < texto.length){

        document.getElementById("textoDigitado").innerHTML += texto.charAt(letraTexto);

        letraTexto++;

        setTimeout(escreverTexto,50);

    }

}


escreverTitulo();







// ==========================
// ABRIR PRESENTE
// ==========================


function abrirPresente(){

    document
    .getElementById("telaInicio")
    .classList.remove("ativa");


    document
    .getElementById("telaEnvelopes")
    .classList.add("ativa");


    criarCoracoes();

    criarConfetes();

}







// ==========================
// CARTAS
// ==========================


const cartas = [

`Feliz aniversário, prima!

Hoje é o seu dia e eu não podia deixar de te desejar toda a felicidade do mundo.

Que essa nova idade traga muitas realizações, sorrisos sinceros, saúde e momentos inesquecíveis.

Você é uma pessoa muito especial na minha família e merece o melhor sempre.

Aproveite!! ❤️`,


`Que você continue sendo essa pessoa maravilhosa.

Te amo muito.

Luan ❤️`,


`Luana Maximo, sempre de longe acompanho suas conquistas e sei da sua luta diariamente.

Te admiro por ser essa mulher empoderada, inteligente e muito atenciosa.

Espero que Deus sempre te abençoe e te dê forças para continuar lutando todos os dias.

Feliz aniversário! 😘`,


`Oi, Lulu! ❤️

Como você está?

Hoje é uma data muito especial e eu não poderia deixar de passar aqui para te desejar tudo de melhor.

Você sempre foi muito mais do que minha prima.

Em muitos momentos da minha vida, você também foi uma amiga e uma grande inspiração.`,


`Luana, muito obrigado por ser essa pessoa que sempre cuidou de mim.

Eu te amo muito. ❤️`,


`Feliz aniversário, Luana!

Desejo tudo de bom para você.

Que Deus lhe abençoe grandemente! ❤️`

];







// ==========================
// ABRIR CARTA
// ==========================


function abrirCarta(numero){


    document
    .getElementById("telaEnvelopes")
    .classList.remove("ativa");


    document
    .getElementById("telaCarta")
    .classList.add("ativa");


    document
    .getElementById("textoCarta")
    .innerText = cartas[numero];


}







// ==========================
// VOLTAR
// ==========================


function voltarEnvelopes(){


    document
    .getElementById("telaCarta")
    .classList.remove("ativa");


    document
    .getElementById("telaEnvelopes")
    .classList.add("ativa");


}







// ==========================
// FINAL
// ==========================


function irFinal(){


    document
    .getElementById("telaCarta")
    .classList.remove("ativa");


    document
    .getElementById("telaFinal")
    .classList.add("ativa");


}







// ==========================
// CORAÇÕES CAINDO
// ==========================


function criarCoracoes(){


    for(let i = 0; i < 40; i++){


        let coracao = document.createElement("img");


        coracao.src = "coracao-fundo.png";


        coracao.className = "coracao-caindo";


        coracao.style.left = Math.random()*100 + "vw";


        coracao.style.width =
        (20 + Math.random()*30) + "px";


        coracao.style.animationDuration =
        (3 + Math.random()*4) + "s";


        document.body.appendChild(coracao);



        setTimeout(()=>{

            coracao.remove();

        },7000);


    }

}







// ==========================
// CONFETES
// ==========================


function criarConfetes(){


    for(let i = 0; i < 30; i++){


        let confete = document.createElement("img");


        confete.src = "confete.png";


        confete.className = "confete-caindo";


        confete.style.left = Math.random()*100 + "vw";


        confete.style.width =
        (20 + Math.random()*30) + "px";


        confete.style.animationDuration =
        (3 + Math.random()*3) + "s";


        document.body.appendChild(confete);



        setTimeout(()=>{

            confete.remove();

        },6000);


    }

}