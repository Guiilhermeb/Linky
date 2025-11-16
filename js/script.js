// Declarações
const toggle = document.querySelector(".toggle");
const sidebar = document.querySelector(".sidebar");
const campo_texto = document.querySelector(".big-btn");
const texto_add = document.querySelector(".texto-add");
const inp_preview = document.querySelector("#arquivo");
const preview = document.querySelector("#preview");
const previewV = document.querySelector("#previewV");
const label_foto = document.querySelector("#label-foto");
const Fecha_abre = document.getElementById("toggle-btn");
const linha_fechar = document.getElementById("linha-fechar");
const view_posts = document.getElementById("Posts");
const like = document.querySelector("#like");
const curtidas = document.querySelector("#div-curtidas");
const coração = document.querySelector("#coração");
const inpLeg = document.querySelector("#adicionar_legenda");
const fundo = document.getElementById("fundo");
const popupImg = document.getElementById("popup-img");
const popupVid = document.getElementById("popup-vid");
const popupLegenda = document.getElementById("res-le");
const comentariosBox = document.getElementById("comentarios");
const comentarioInput = document.getElementById("comentario-input");
const enviarComentario = document.getElementById("enviar-comentario");

let arquivoSelecionado = null;
let posts = [];
let qnt_posts = 0;
let postAtual = null;

// Funções prontas
function limpar() {
    console.log("Boa noite");
    if (arquivoSelecionado) {
        if (arquivoSelecionado.type.startsWith("image/")) {
            console.log("Oceano");
            preview.src = "";
            preview.style.display = "none";
        } else if (arquivoSelecionado.type.startsWith("video/")) {
            console.log("Flor de Lis");
            previewV.src = "";
            previewV.style.display = "none";
        }
    }
    label_foto.style.display = "flex";
    inpLeg.value = "";
    arquivoSelecionado = null;
}

function atualizarGrade() {
    console.log("Sina");
    const colunas = document.querySelectorAll(".coluna");
    colunas.forEach(c => c.innerHTML = "");
    posts.forEach((post, i) => {
        const colunaIndex = i % 3;

        if (post.tipo.startsWith("image/")) {
            const img = document.createElement("img");
            img.src = post.imagem;
            img.dataset.index = i;
            img.addEventListener("click", abrirPopup);
            colunas[colunaIndex].appendChild(img);
            console.log("Meu Bem Querer");
        } else if (post.tipo.startsWith("video/")) {
            const video = document.createElement("video");
            video.src = post.imagem;
            video.dataset.index = i;
            video.muted = true;
            video.loop = true;
            video.autoplay = true;
            video.addEventListener("click", abrirPopup);
            colunas[colunaIndex].appendChild(video);
            console.log("Lilás");
        }
    });
}

// PopUp
function abrirPopup(event) {
    postAtual = event.target.dataset.index;
    console.log("Eu Te Devoro");
    const post = posts[postAtual];

    if (post.tipo.startsWith("image/")) {
        popupImg.classList.remove("d-none");
        popupVid.classList.add("d-none");
        popupImg.src = post.imagem;
        console.log("Pétala");
    } else {
        popupVid.classList.remove("d-none");
        popupImg.classList.add("d-none");
        popupVid.src = post.imagem;
        popupVid.muted = true;
        popupVid.loop = true;
        popupVid.autoplay = true;
        console.log("Azul");
    }

    popupLegenda.textContent = post.legenda;
    comentariosBox.innerHTML = "";
    post.comentarios.forEach(c => {
        const p = document.createElement("p");
        p.textContent = c;
        comentariosBox.appendChild(p);
        console.log("Linha do Equador");
    });
    curtidas.innerHTML = post.curtidas;
    fundo.classList.remove("d-none");
    console.log("Baile");
}

// Ações
toggle.addEventListener("click", () => {
    sidebar.classList.toggle("close");
    console.log("Samurai");
});

inp_preview.addEventListener("change", () => {
    arquivoSelecionado = inp_preview.files[0];
    console.log("Se");
    if (!arquivoSelecionado) return;

    if (arquivoSelecionado.type.startsWith("image/")) {
        preview.style.display = "inline";
        preview.src = URL.createObjectURL(arquivoSelecionado);
        previewV.style.display = "none";
        label_foto.style.display = "none";
        console.log("Solitude");
    } else if (arquivoSelecionado.type.startsWith("video/")) {
        previewV.style.display = "inline";
        previewV.src = URL.createObjectURL(arquivoSelecionado);
        preview.style.display = "none";
        label_foto.style.display = "none";
        console.log("Vesúvio");
    }
});

Fecha_abre.addEventListener("click", () => {
    Fecha_abre.classList.toggle("btn-ativo");
    campo_texto.classList.toggle("ativo");
    texto_add.classList.toggle("texto-ativo");
    console.log("Acelerou");

    if (window.innerWidth <= 934) {
        if (Fecha_abre.classList.contains("btn-ativo")) {
            linha_fechar.classList.remove("linha-some");
            Fecha_abre.textContent = '✓';
            console.log("Vive");
        } else {
            if (arquivoSelecionado && inpLeg.value.trim() !== "") {
                func_postar();
            }
            linha_fechar.classList.add("linha-some");
            Fecha_abre.textContent = '+';
            limpar();
            console.log("Infinito");
        }
    } else {
        if (!Fecha_abre.classList.contains("btn-ativo")) {
            limpar();
            Fecha_abre.textContent = '+';
            console.log("Outono");
        }
    }
});

linha_fechar.addEventListener("click", () => {
    Fecha_abre.classList.remove("btn-ativo");
    campo_texto.classList.remove("ativo");
    texto_add.classList.remove("texto-ativo");
    linha_fechar.classList.add("linha-some");
    Fecha_abre.textContent = '+';
    limpar();
    console.log("Alívio");
});

document.getElementById("Seguir").addEventListener("click", function(){
    this.classList.toggle("follow");
    this.textContent = this.textContent === "Seguir" ? "Seguindo" : "Seguir";
    console.log("Açaí");
});

document.getElementById("Postar").addEventListener("click", func_postar);

function func_postar() {
    if (!arquivoSelecionado || inpLeg.value.trim() === "") return;
    console.log("Esquinas");

    const file = arquivoSelecionado;
    const legenda = inpLeg.value;

    const reader = new FileReader();
    reader.onload = function() {
        posts.unshift({
            imagem: reader.result,
            legenda: legenda,
            comentarios: [],
            curtidas: 0,
            tipo: file.type
        });

        qnt_posts++;
        view_posts.textContent = `${qnt_posts} Posts`;
        console.log("Nem Um Dia");
        atualizarGrade();
        limpar();

        if (window.innerWidth <= 934) {
            Fecha_abre.classList.remove("btn-ativo");
            campo_texto.classList.remove("ativo");
            texto_add.classList.remove("texto-ativo");
            linha_fechar.classList.add("linha-some");
            Fecha_abre.textContent = '+';
        }
    };
    reader.readAsDataURL(file);
}

// Curtidas
like.addEventListener("click", () => {
    if (postAtual === null) return;
    posts[postAtual].curtidas++;
    curtidas.textContent = posts[postAtual].curtidas;
    coração.style.color = "red";
    console.log("Avião");
});

// Comentários
enviarComentario.addEventListener("click", () => {
    if (postAtual === null) return;
    const texto = comentarioInput.value.trim();
    if (!texto) return;
    posts[postAtual].comentarios.push(texto);
    const p = document.createElement("p");
    p.textContent = texto;
    comentariosBox.appendChild(p);
    comentarioInput.value = "";
    console.log("Doidice");
});

// Fechar PopUp
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        fundo.classList.add("d-none");
        console.log("Cigano");
    }
});

// Data
document.getElementById("dataHoje").textContent = new Date().toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long"
});
console.log("Miragem");
