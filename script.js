/*
    Logica de Programação
        - Algoritmo(Receita do bolo - passo a passo)

    [x] Descobiri quando o botão for clicado    
    [x] Pegar o nome da cidade no input   
    [x] Enviar a cidade para o servidor   
    [x] Pegar a resposta e colocar na tela

    Fluxo de voz
    [x] Descobrir quando o botao for clicado
    [x] Começar a ouvir e pegar a transcrição
    [x] Enviar a transcrição para o servidor
    [x] Pegar a resposta e colocar na tela
      
    Fluxo da IA
    [x] Pegar os dados da cidade
    [x] Enviar para a IA
    [x] Colocar a resposta na tela  

*/ 



async function cliqueiNoBotao() {
    let cidade = document.querySelector(".input-cidade").value;
    let caixa = document.querySelector(".caixa-media");
    let chave = "f7fc4ccec2e0cc8d47fa3f418178de34";

    let endereco = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chave}&units=metric&lang=pt_br`;


    let respostaServidor = await fetch(endereco);
    let dados = await respostaServidor.json();

    caixa.innerHTML = `
        <h2 class="cidade">${dados.name}</h2>
        <p class="temp">Temperatura: ${Math.floor(dados.main.temp)}°C</p>
        <img class="icone" src="https://openweathermap.org/img/wn/${dados.weather[0].icon}.png" alt="Ícone do clima">
        <p class="umidade">Umidade: ${dados.main.humidity}%</p>
        <button class="botao-ia" onclick="pedirSugestaoRoupa()">Sugestão de Roupa</button>
        <p class="resposta-ia"></p>
    
    `
}    

function detectarFala() {
    let reconhecimento = new window.webkitSpeechRecognition();
    reconhecimento.lang = "pt-BR";
    reconhecimento.start();
    reconhecimento.onresult = function (evento) {
        let texiTranscrito = evento.results[0][0].transcript;
        document.querySelector(".input-cidade").value = texiTranscrito;
        cliqueiNoBotao();
    }
}

async function pedirSugestaoRoupa() {
    let temperatura = document.querySelector(".temp").textContent;
    let umidade = document.querySelector(".umidade").textContent;
    let cidade = document.querySelector(".cidade").textContent;

    let chaveIA = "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";

    let resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + chaveIA
        },
        body: JSON.stringify({
            model: "meta-llama/llama-4-maverick-17b-128e-instruct",
            messages: [
                {
                    "role": "user",
                    "content": `Me dê uma sugestão de roupa para ${cidade} com temperatura ${temperatura} e umidade ${umidade},
                    me dê susgestões em 2 frases curtas.`
                }
            ]
        })
    })

    let dados = await resposta.json();
    let sugestao = dados.choices[0].message.content;
    document.querySelector(".resposta-ia").innerHTML = sugestao;

}