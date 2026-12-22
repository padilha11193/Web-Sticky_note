let notas = [];

let nota = {
    titulo: document.getElementById("titulo_nota"),
    tipo: document.getElementById("tipo_nota"),
    conteudo: document.getElementById("conteudo_nota")
};

const dados_criacao_nota = document.getElementById("criacao_nota");

const btn_abrir_modal = document.getElementById("btn_abrir_modal");

btn_abrir_modal.addEventListener("click", function() {
    document.getElementById("modal_criar_nota").showModal();
});

const btn_cancelar_nota = document.getElementById("cancelar_nota");

btn_cancelar_nota.addEventListener("click", function() {
    dados_criacao_nota.reset();
    document.getElementById("modal_criar_nota").close();
})

const btn_criar_nota = document.getElementById("btn_criar_nota");

btn_criar_nota.addEventListener("click", function() {

    dados_criacao_nota.reset();
    document.getElementById("modal_criar_nota").close();
})
