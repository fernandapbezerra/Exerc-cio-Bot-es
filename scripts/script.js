const icone = document.getElementById('icone');
const textoStatus = document.getElementById('texto-status');
const botao = document.getElementById('btn-interacao');
const displayContador = document.getElementById('contador');
let curtido = false;
let totalCurtidas = 0;

botao.addEventListener('click', function() {
    curtido = !curtido;
    if (curtido) {
        icone.innerText = "❤️";
        icone.style.fontSize = "50px";    
        icone.style.color = "red";        
        textoStatus.innerText = "Curtido";
        botao.innerText = "Descurtir";      
        totalCurtidas++;                
    } else {
        icone.innerText = "👍";
        icone.style.fontSize = "30px";    
        icone.style.color = "black";      
        textoStatus.innerText = "Não curtido";
        botao.innerText = "Curtir";         
    }
    displayContador.innerText = totalCurtidas;
});