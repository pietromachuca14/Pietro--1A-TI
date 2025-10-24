// Dados do player
const dados = {
    musicas: [
        {
            titulo: "Rich Flex",
            artista: "Drake",
            capaUrl: "https://upload.wikimedia.org/wikipedia/en/e/e2/Her_Loss_-_Drake_and_21_Savage.png"
        },
        {
            titulo: "Vou Fazer Você Feliz",
            artista: "Jorge & Mateus",
            capaUrl: "https://upload.wikimedia.org/wikipedia/pt/6/60/Jorge_%26_Mateus_-_É_Festa.jpg"
        },
        {
            titulo: "Moleque de Vila",
            artista: "Turma do Pagode",
            capaUrl: "https://upload.wikimedia.org/wikipedia/pt/8/82/Moleque_de_Vila.jpg"
        },
        {
            titulo: "Peaches",
            artista: "Justin Bieber",
            capaUrl: "https://upload.wikimedia.org/wikipedia/pt/0/0c/Justin_Bieber_-_Peaches.png"
        }
    ],
    albuns: [
        {
            titulo: "Her Loss",
            artista: "Drake & 21 Savage",
            capaUrl: "https://upload.wikimedia.org/wikipedia/en/e/e2/Her_Loss_-_Drake_and_21_Savage.png",
            anoLancamento: "2022"
        },
        {
            titulo: "Misturadin",
            artista: "Turma do Pagode",
            capaUrl: "https://upload.wikimedia.org/wikipedia/pt/a/a9/Misturadin.jpg",
            anoLancamento: "2023"
        },
        {
            titulo: "Diferente",
            artista: "Jorge & Mateus",
            capaUrl: "https://upload.wikimedia.org/wikipedia/pt/6/60/Jorge_%26_Mateus_-_É_Festa.jpg",
            anoLancamento: "2023"
        },
        {
            titulo: "GG",
            artista: "Gaby Amarantos",
            capaUrl: "https://upload.wikimedia.org/wikipedia/pt/7/7d/Purakê_-_Gaby_Amarantos.png",
            anoLancamento: "2023"
        }
    ],
    artistas: [
        {
            nome: "Drake",
            foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Drake_July_2016.jpg/800px-Drake_July_2016.jpg",
            genero: "Hip Hop, R&B, Rap"
        },
        {
            nome: "Jorge & Mateus",
            foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Jorge_%26_Mateus_em_show_2022.png/800px-Jorge_%26_Mateus_em_show_2022.png",
            genero: "Sertanejo"
        },
        {
            nome: "Turma do Pagode",
            foto: "https://upload.wikimedia.org/wikipedia/commons/9/98/Turma_do_Pagode.jpg",
            genero: "Pagode, Samba"
        },
        {
            nome: "Justin Bieber",
            foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Justin_Bieber_in_2015.jpg/800px-Justin_Bieber_in_2015.jpg",
            genero: "Pop, R&B"
        },
        {
            nome: "Gaby Amarantos",
            foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Gaby_Amarantos.jpg/800px-Gaby_Amarantos.jpg",
            genero: "Tecnobrega, MPB"
        }
    ],
    playlists: [
        {
            titulo: "Hip Hop Hits",
            capaUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Hip_hop_music.jpg/800px-Hip_hop_music.jpg",
            qtdMusicas: 50
        },
        {
            titulo: "Sertanejo 2023",
            capaUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Sertanejo_logo.png/800px-Sertanejo_logo.png",
            qtdMusicas: 45
        },
        {
            titulo: "Pagode Hits",
            capaUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Roda_de_samba.jpg/800px-Roda_de_samba.jpg",
            qtdMusicas: 30
        },
        {
            titulo: "MPB Contemporânea",
            capaUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/MPB_Guitar.jpg/800px-MPB_Guitar.jpg",
            qtdMusicas: 40
        }
    ]
};

// Funções de renderização
function renderizarMusicas() {
    const container = document.getElementById('lista-de-musicas');
    container.innerHTML = ''; // Limpa o conteúdo anterior
    
    dados.musicas.forEach(musica => {
        const card = document.createElement('div');
        card.className = 'musica-card';
        card.innerHTML = `
            <img src="${musica.capaUrl}" alt="Capa de ${musica.titulo}">
            <h3>${musica.titulo}</h3>
            <p>${musica.artista}</p>
            <div class="play-button">▶️</div>
        `;
        
        // Adiciona o evento de clique
        card.addEventListener('click', () => {
            console.log('Tocando:', musica.titulo);
        });
        
        container.appendChild(card);
    });
}

function renderizarAlbuns() {
    const container = document.getElementById('lista-de-albuns');
    container.innerHTML = '';
    
    dados.albuns.forEach(album => {
        const card = document.createElement('div');
        card.className = 'musica-card';
        card.innerHTML = `
            <img src="${album.capaUrl}" alt="Capa de ${album.titulo}">
            <h3>${album.titulo}</h3>
            <p>${album.artista}</p>
            <p class="ano">${album.anoLancamento}</p>
        `;
        container.appendChild(card);
    });
}

function renderizarArtistas() {
    const container = document.getElementById('lista-de-artistas');
    container.innerHTML = '';
    
    dados.artistas.forEach(artista => {
        const card = document.createElement('div');
        card.className = 'musica-card';
        card.innerHTML = `
            <img src="${artista.foto}" alt="Foto de ${artista.nome}" style="border-radius: 50%;">
            <h3>${artista.nome}</h3>
            <p>${artista.genero}</p>
        `;
        container.appendChild(card);
    });
}

function renderizarPlaylists() {
    const container = document.getElementById('lista-de-playlists');
    container.innerHTML = '';
    
    dados.playlists.forEach(playlist => {
        const card = document.createElement('div');
        card.className = 'musica-card';
        card.innerHTML = `
            <img src="${playlist.capaUrl}" alt="Capa da playlist ${playlist.titulo}">
            <h3>${playlist.titulo}</h3>
            <p>${playlist.qtdMusicas} músicas</p>
        `;
        container.appendChild(card);
    });
}

// Navegação entre abas
function iniciarNavegacao() {
    const botoes = document.querySelectorAll('.menu button');
    const secoes = document.querySelectorAll('.secao-conteudo');
    
    botoes.forEach(botao => {
        botao.addEventListener('click', () => {
            // Remove a classe ativo de todos os botões e seções
            botoes.forEach(b => b.classList.remove('ativo'));
            secoes.forEach(s => s.classList.remove('ativo'));
            
            // Adiciona a classe ativo no botão clicado
            botao.classList.add('ativo');
            
            // Mostra a seção correspondente
            const secaoId = botao.dataset.aba;
            document.getElementById(secaoId).classList.add('ativo');
        });
    });
}

// Inicialização
window.addEventListener('load', () => {
    renderizarMusicas();
    renderizarAlbuns();
    renderizarArtistas();
    renderizarPlaylists();
    iniciarNavegacao();
});
