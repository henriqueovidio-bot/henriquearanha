const btnModoEscuro = document.getElementById('btnModoEscuro');
const btnAumentarFonte = document.getElementById('btnAumentarFonte');
const btnDiminuirFonte = document.getElementById('btnDiminuirFonte');
const btnLeituraVoz = document.getElementById('btnLeituraVoz');

const body = document.body;
const textoConteudo = document.getElementById('textoConteudo');

// 1. Modo Noturno
btnModoEscuro.addEventListener('click', () => {
    body.classList.toggle('modo-escuro');
    
    if (body.classList.contains('modo-escuro')) {
        btnModoEscuro.textContent = 'Modo Claro ☀️';
    } else {
        btnModoEscuro.textContent = 'Modo Noturno 🌙';
    }
});

// 2. Tamanho da fonte
let tamanhoFonteAtual = 18;

btnAumentarFonte.addEventListener('click', () => {
    if (tamanhoFonteAtual < 28) {
        tamanhoFonteAtual += 2;
        atualizarTamanhoFonte();
    }
});

btnDiminuirFonte.addEventListener('click', () => {
    if (tamanhoFonteAtual > 14) {
        tamanhoFonteAtual -= 2;
        atualizarTamanhoFonte();
    }
});

function atualizarTamanhoFonte() {
    textoConteudo.style.fontSize = `${tamanhoFonteAtual}px`;
    
    const elementosInternos = textoConteudo.querySelectorAll('p, h2, h3, strong, span');
    elementosInternos.forEach(el => {
        if (el.tagName === 'H2') {
            el.style.fontSize = `${tamanhoFonteAtual + 6}px`;
        } else if (el.tagName === 'H3') {
            el.style.fontSize = `${tamanhoFonteAtual + 3}px`;
        } else {
            el.style.fontSize = `${tamanhoFonteAtual}px`;
        }
    });
}

// 3. Leitura por voz
let executandoLeitura = false;

btnLeituraVoz.addEventListener('click', () => {
    if (executandoLeitura) {
        window.speechSynthesis.cancel();
        btnLeituraVoz.textContent = 'Ouvir Texto 🔊';
        executandoLeitura = false;
        return;
    }

    const textoParaLer = textoConteudo.innerText;

    if (textoParaLer.trim() !== "") {
        const sinteseVoz = new SpeechSynthesisUtterance(textoParaLer);
        sinteseVoz.lang = 'pt-BR';
        sinteseVoz.rate = 0.95;

        sinteseVoz.onend = () => {
            btnLeituraVoz.textContent = 'Ouvir Texto 🔊';
            executandoLeitura = false;
        };

        window.speechSynthesis.speak(sinteseVoz);
        btnLeituraVoz.textContent = 'Parar Leitura ⏹️';
        executandoLeitura = true;
    }
});
