const botao = document.querySelector(".botao-pesquisar");
const meuInput = document.querySelector(".cidade");
const elementoResultado = document.querySelector(".resultado");

function iniciarBusca() {
    let cidadeDigitada = meuInput.value;

    if (cidadeDigitada === "") return; 

    meuInput.value = "";
    elementoResultado.innerHTML = `<p>Buscando clima...</p>`;

    const key = "4c19ac4e88b6825a749c76dc488ef323";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidadeDigitada}&appid=${key}&lang=pt_br&units=metric`;

    fetch(url)
        .then(resposta => resposta.json())
        .then(dados => mostrarDados(dados))
        .catch(erro => {
            console.error("Erro na busca: " + erro);
            elementoResultado.innerHTML = `<p>Erro ao conectar com o serviço.</p>`;
        });
}

botao.addEventListener("click", iniciarBusca);

meuInput.addEventListener("keypress", (evento) => {
    if (evento.key === "Enter") {
        iniciarBusca();
    }
});

function mostrarDados(dados) {
    if (dados.cod === "404") {
        elementoResultado.innerHTML = `<p style="color: #ff4d4d;">Cidade não encontrada. Tente novamente! 🔍</p>`;
        return;
    }

    // Atualiza o fundo (passando o clima e a nebulosidade)
    atualizarFundo(dados.weather[0].main, dados.clouds.all);

    // Pegamos o código do ícone (ex: 01d para sol, 02d para poucas nuvens)
    const iconeCodigo = dados.weather[0].icon;

    elementoResultado.innerHTML = `
        <div class="clima-info">
            <h2>Clima em ${dados.name}</h2>
            <p class="temperatura">${Math.floor(dados.main.temp)}°C</p>
            <div class="detalhes">
                <img src="https://openweathermap.org/img/wn/${iconeCodigo}@2x.png" alt="Condição do tempo">
                <span>${dados.weather[0].description}</span>
            </div>
            <p class="umidade-texto">Umidade: ${dados.main.humidity}%</p>
        </div>
    `;
}

function atualizarFundo(clima, nuvens) {
    const corpo = document.body;
    
    // Lógica para Curitiba e outras cidades: 
    // Se a API disser "Nuvens" mas tiver menos de 25% de cobertura, tratamos como ensolarado.
    let climaVisual = clima;
    if (clima === 'Clouds' && nuvens <= 25) {
        climaVisual = 'Clear';
    }

    const fundos = {
        'Clear': 'linear-gradient(180deg, #4facfe 0%, #00f2fe 100%)', 
        'Clouds': 'linear-gradient(135deg, #bdc3c7, #2c3e50)', 
        'Rain': 'linear-gradient(135deg, #000046, #1cb5e0)',   
        'Drizzle': 'linear-gradient(135deg, #89f7fe, #66a6ff)', 
        'Thunderstorm': 'linear-gradient(135deg, #141e30, #243b55)', 
        'Snow': 'linear-gradient(135deg, #e6dada, #274046)'    
    };

    corpo.style.background = fundos[climaVisual] || 'linear-gradient(135deg, #0f2027, #203a43, #2a5298)';
}

