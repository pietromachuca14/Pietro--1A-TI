// Estado do player
let playerState = {
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    volume: 0.5,
    shuffle: false,
    repeat: false,
    queue: []
};

// Dados do player
const dados = {
    musicas: [
        // Trap/Rap
        {
            titulo: "Máquina do Tempo",
            artista: "Matuê",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273549502508acf293d21ce4d68"
        },
        {
            titulo: "777-666",
            artista: "Matuê",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273549502508acf293d21ce4d68"
        },
        {
            titulo: "Novo Balanço",
            artista: "Veigh",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b2731529bd0901c170b6983ef1b7"
        },
        {
            titulo: "Vida Chique",
            artista: "L7NNON",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273c05d6c37eb194de49b5704dd"
        },
        // Funk
        {
            titulo: "Funk Rave",
            artista: "Anitta",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273531e464e0d5bf744dce8880c"
        },
        {
            titulo: "Cria da Ivete",
            artista: "Ivete Sangalo",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273c530ba011f7ac82d5769dc63"
        },
        // Sertanejo
        {
            titulo: "Erro Gostoso",
            artista: "Simone Mendes",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b27340808949c1dc0ad5abb489b5"
        },
        {
            titulo: "Nosso Quadro",
            artista: "Ana Castela",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273d8535288e85a4d8c4bb5579c"
        },
        // MPB
        {
            titulo: "Chico",
            artista: "Luisa Sonza",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273e5383d5d5f0af17522945849"
        },
        {
            titulo: "Guerreiros",
            artista: "Djonga",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273dc74bcf4a3d4a8d276f049c8"
        },
        // Internacional
        {
            titulo: "VIRGINIA BEACH",
            artista: "Drake",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b27326c589640d2949c14f770be0"
        },
        {
            titulo: "SLIME YOU OUT",
            artista: "Drake, SZA",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b27326c589640d2949c14f770be0"
        }
    ],
    albuns: [
        {
            titulo: "Máquina do Tempo",
            artista: "Matuê",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273549502508acf293d21ce4d68",
            anoLancamento: "2020"
        },
        {
            titulo: "Dos Prédios",
            artista: "Veigh",
            capaUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d6/0b/54/d60b54c4-9d54-f025-05db-0635c58d7259/23UMGIM76347.rgb.jpg/1200x1200bf-60.jpg",
            anoLancamento: "2023"
        },
        {
            titulo: "For All The Dogs",
            artista: "Drake",
            capaUrl: "https://media.pitchfork.com/photos/651d45d14d87c5b0b6ab24e7/master/w_1280%2Cc_limit/Drake-For-All-the-Dogs.jpg",
            anoLancamento: "2023"
        },
        {
            titulo: "Escândalo Íntimo",
            artista: "Luisa Sonza",
            capaUrl: "https://s2-oglobo.glbimg.com/ySGRoSGn_HMD2_f_3V4mNxytEkU=/0x0:1080x1080/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_da025474c0c44edd99332dddb09cabe8/internal_photos/bs/2023/f/A/bBBL0URSANgk5d0nq0Uw/359102057-857937762279191-6753843311604704881-n.jpg",
            anoLancamento: "2023"
        },
        {
            titulo: "Funk Generation",
            artista: "Anitta",
            capaUrl: "https://s2.glbimg.com/b5952h_HmpaTWn-R1ZL_i9GaJ30=/0x0:1080x1350/1008x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_da025474c0c44edd99332dddb09cabe8/internal_photos/bs/2023/F/A/F0kRkbRBa8mB9bz2F3RQ/anitta-capa-funk-generation.jpg",
            anoLancamento: "2023"
        },
        {
            titulo: "Boiadeira Internacional",
            artista: "Ana Castela",
            capaUrl: "https://i.scdn.co/image/ab67616d0000b273c0a2a683bb28707c71234d28",
            anoLancamento: "2023"
        }
    ],
    artistas: [
        {
            nome: "Matuê",
            foto: "https://www.lance.com.br/files/article_main/uploads/2023/06/09/6483645aa60b5.jpeg",
            genero: "Trap, Hip Hop"
        },
        {
            nome: "Veigh",
            foto: "https://www.cnnbrasil.com.br/wp-content/uploads/sites/12/2023/09/veigh-cantor.jpg",
            genero: "Trap, Rap"
        },
        {
            nome: "L7NNON",
            foto: "https://uploads.metropoles.com/wp-content/uploads/2023/07/07131610/L7nnon.jpg",
            genero: "Rap, Hip Hop"
        },
        {
            nome: "Anitta",
            foto: "https://www.cnnbrasil.com.br/wp-content/uploads/sites/12/2023/08/anitta-vma.jpg",
            genero: "Pop, Funk"
        },
        {
            nome: "Luisa Sonza",
            foto: "https://midias.correiobraziliense.com.br/_midias/jpg/2023/09/22/1200x800/1_luisa_sonza_escandalo_intimo-31075004.jpg",
            genero: "Pop, MPB"
        },
        {
            nome: "Ana Castela",
            foto: "https://s2-oglobo.glbimg.com/nr0P-ccRXRdZ6QUg8Y3Y4jH2GEA=/0x0:1638x2048/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_da025474c0c44edd99332dddb09cabe8/internal_photos/bs/2023/D/A/Bh0DlKT6AyaAAEBfBXzQ/ana-castela.jpg",
            genero: "Sertanejo"
        },
        {
            nome: "Ivete Sangalo",
            foto: "https://s2-gshow.glbimg.com/V7CiX6NHcQnR1t1YY5eO-eo62vE=/0x0:1080x1350/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/bs/2023/q/n/qtBIwBTyaSNSEHBvxBJQ/ivete-sangalo-nova-musica.jpg",
            genero: "Axé, Pop"
        },
        {
            nome: "Simone Mendes",
            foto: "https://s2-vagalume.ycor.net/link-800/images/artist/s/simone.mendes/simone-mendes.jpg",
            genero: "Sertanejo"
        },
        {
            nome: "Djonga",
            foto: "https://yt3.googleusercontent.com/O4uzYGnVZoEwi39JUY9Z37G_p_l1bk8nelM5Yw-hEuVUQGXkkPL_CXZQIp98h5mRhDIaGBpgdg=s900-c-k-c0x00ffffff-no-rj",
            genero: "Rap, Hip Hop"
        },
        {
            nome: "Drake",
            foto: "https://www.rollingstone.com/wp-content/uploads/2023/10/drake-new-album.jpg",
            genero: "Hip Hop, R&B"
        }
    ],
    playlists: [
        {
            titulo: "Trap BR",
            capaUrl: "https://thisis-images.spotifycdn.com/37i9dQZF1DZ06evO2ZtBrw-default.jpg",
            qtdMusicas: 50
        },
        {
            titulo: "Top Brasil",
            capaUrl: "https://charts-images.scdn.co/assets/locale_en/regional/daily/region_br_default.jpg",
            qtdMusicas: 60
        },
        {
            titulo: "Funk Hits",
            capaUrl: "https://i.scdn.co/image/ab67706f00000002fe0099a8c53ef10ca228d69e",
            qtdMusicas: 45
        },
        {
            titulo: "Sertanejo 2023",
            capaUrl: "https://i.scdn.co/image/ab67706f000000025d0a07b5cf989814ea68822f",
            qtdMusicas: 55
        },
        {
            titulo: "MPB Mix",
            capaUrl: "https://i.scdn.co/image/ab67706f00000002d39dcd506c833c8dfc53056c",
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
            <div class="album-info">
                <h3>${album.titulo}</h3>
                <p class="artista">${album.artista}</p>
                <p class="ano">${album.anoLancamento}</p>
            </div>
            <button class="play-button">
                <svg height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </button>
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
            <div class="artista-imagem-container">
                <img src="${artista.foto}" alt="Foto de ${artista.nome}">
                <button class="play-button">
                    <svg height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                </button>
            </div>
            <h3>${artista.nome}</h3>
            <p class="artista-genero">${artista.genero}</p>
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

// Funções do Player
function playMusic(musica) {
    // Atualiza o estado do player
    playerState.currentSong = musica;
    playerState.isPlaying = true;

    // Atualiza a interface do player
    document.getElementById('player-cover').src = musica.capaUrl;
    document.getElementById('player-song').textContent = musica.titulo;
    document.getElementById('player-artist').textContent = musica.artista;
    document.getElementById('play-btn').textContent = '⏸️';

    // Simula o progresso da música (em um player real, isso viria do elemento audio)
    startProgress();
}

function togglePlay() {
    if (playerState.currentSong) {
        playerState.isPlaying = !playerState.isPlaying;
        document.getElementById('play-btn').textContent = playerState.isPlaying ? '⏸️' : '▶️';
        
        if (playerState.isPlaying) {
            startProgress();
        } else {
            stopProgress();
        }
    }
}

let progressInterval;

function startProgress() {
    stopProgress();
    playerState.currentTime = 0;
    progressInterval = setInterval(() => {
        playerState.currentTime += 1;
        updateProgress();
        
        // Simula o fim da música após 3 minutos
        if (playerState.currentTime >= 180) {
            playNextSong();
        }
    }, 1000);
}

function stopProgress() {
    clearInterval(progressInterval);
}

function updateProgress() {
    const progress = document.getElementById('progress');
    const currentTimeElement = document.getElementById('current-time');
    const totalTimeElement = document.getElementById('total-time');
    
    // Simula uma duração de 3 minutos
    const percent = (playerState.currentTime / 180) * 100;
    progress.style.width = `${percent}%`;
    
    currentTimeElement.textContent = formatTime(playerState.currentTime);
    totalTimeElement.textContent = '3:00';
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function updateVolume(value) {
    playerState.volume = value;
    document.getElementById('volume-bar').style.width = `${value * 100}%`;
}

function playNextSong() {
    if (playerState.currentSong) {
        const currentIndex = dados.musicas.findIndex(m => m.titulo === playerState.currentSong.titulo);
        const nextIndex = (currentIndex + 1) % dados.musicas.length;
        playMusic(dados.musicas[nextIndex]);
    }
}

function playPreviousSong() {
    if (playerState.currentSong) {
        const currentIndex = dados.musicas.findIndex(m => m.titulo === playerState.currentSong.titulo);
        const previousIndex = currentIndex === 0 ? dados.musicas.length - 1 : currentIndex - 1;
        playMusic(dados.musicas[previousIndex]);
    }
}

function toggleShuffle() {
    playerState.shuffle = !playerState.shuffle;
    document.getElementById('shuffle-btn').style.color = playerState.shuffle ? '#4A90E2' : 'white';
}

function toggleRepeat() {
    playerState.repeat = !playerState.repeat;
    document.getElementById('repeat-btn').style.color = playerState.repeat ? '#4A90E2' : 'white';
}

// Inicialização dos eventos do player
function inicializarPlayer() {
    // Eventos dos botões de controle
    document.getElementById('play-btn').addEventListener('click', togglePlay);
    document.getElementById('next-btn').addEventListener('click', playNextSong);
    document.getElementById('prev-btn').addEventListener('click', playPreviousSong);
    document.getElementById('shuffle-btn').addEventListener('click', toggleShuffle);
    document.getElementById('repeat-btn').addEventListener('click', toggleRepeat);

    // Controle de volume
    const volumeContainer = document.querySelector('.volume-container');
    volumeContainer.addEventListener('click', (e) => {
        const rect = volumeContainer.getBoundingClientRect();
        const value = (e.clientX - rect.left) / rect.width;
        updateVolume(Math.max(0, Math.min(1, value)));
    });

    // Barra de progresso
    const progressContainer = document.querySelector('.progress-container');
    progressContainer.addEventListener('click', (e) => {
        if (playerState.currentSong) {
            const rect = progressContainer.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            playerState.currentTime = Math.floor(percent * 180); // 180 segundos = 3 minutos
            updateProgress();
        }
    });
}

// Atualiza o evento de clique nas músicas para usar o player
function renderizarMusicas() {
    const container = document.getElementById('lista-de-musicas');
    container.innerHTML = '';
    
    dados.musicas.forEach(musica => {
        const card = document.createElement('div');
        card.className = 'musica-card';
        card.innerHTML = `
            <img src="${musica.capaUrl}" alt="Capa de ${musica.titulo}">
            <h3>${musica.titulo}</h3>
            <p>${musica.artista}</p>
            <button class="play-button">
                <svg height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </button>
        `;
        
        card.addEventListener('click', () => {
            playMusic(musica);
        });
        
        container.appendChild(card);
    });
}

// Inicialização
window.addEventListener('load', () => {
    renderizarMusicas();
    renderizarAlbuns();
    renderizarArtistas();
    renderizarPlaylists();
    iniciarNavegacao();
    inicializarPlayer();
    
    // Define o volume inicial
    updateVolume(playerState.volume);
});
