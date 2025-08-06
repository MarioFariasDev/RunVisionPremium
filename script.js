// script.js

// Scroll suave ao clicar nos links do menu
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Ação do botão "Acessar Playlist"
document.getElementById('btnPlaylist').addEventListener('click', () => {
    window.open('https://open.spotify.com/playlist/5Z1m46SMcRNoIykQtOk4Ys', '_blank');
});

// Função para carregar dinamicamente o ano no footer
document.getElementById('year').textContent = new Date().getFullYear();

// (Opcional) Modo escuro futurista
const toggleMode = document.createElement('button');
toggleMode.textContent = '🌓';
toggleMode.classList.add('toggle-mode');
document.body.appendChild(toggleMode);

toggleMode.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});