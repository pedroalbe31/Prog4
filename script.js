/* 
   Funcionalidade 1 
   Contador de visitas usando localStorage
*/
let visitas = localStorage.getItem('contadorVisitas');

if (!visitas) {
    visitas = 1;
} else {
    visitas = parseInt(visitas) + 1;
}

localStorage.setItem('contadorVisitas', visitas);
document.getElementById('contadorVisitas').innerText = `Você visitou este currículo ${visitas} vez(es).`;

/* 
   Funcionalidade 2
   Capturar valor do input, exibir alerta e alterar texto dinamicamente com addEventListener()
*/
document.getElementById("btnSaudacao").addEventListener("click", function () {
    const nome = document.getElementById("nomeInput").value;
    
    if (nome.trim() !== "") {
        // Exibe alerta de boas-vindas
        alert(`Olá, ${nome}! Obrigado por avaliar minha página.`);
        
        // Altera o conteúdo de elementos HTML
        document.getElementById("mensagemSaudacao").innerText = `Registro recebido. Bem-vindo(a), ${nome}!`;
        document.getElementById("tituloPrincipal").innerText = `Currículo de ${nome}`;
    } else {
        alert("Por favor, preencha o campo com seu nome.");
    }
});

/* 
   Funcionalidade 3
   Alternar tema claro/escuro 
*/
document.getElementById("btnTema").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

/* 
   Funcionalidade 4
   Desenho no canvas
*/
const canvas = document.getElementById('meuCanvas');
if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    
    // Desenha um círculo amarelo com borda branca
    ctx.beginPath();
    ctx.arc(30, 30, 25, 0, Math.PI * 2, true);
    ctx.fillStyle = '#FFD700'; 
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
}