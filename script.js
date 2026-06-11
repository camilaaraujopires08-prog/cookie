function salvarCookie() {
    let nome = document.getElementById("nome").value;

    if(nome === "") {
        alert("Digite um nome!");
        return;
    }

    document.cookie = `usuario=${nome}; max-age=86400; path=/`;

    document.getElementById("resultado").innerText =
        `Cookie salvo com sucesso! Nome: ${nome}`;
}

function lerCookie() {
    let cookies = document.cookie.split(";");

    for(let cookie of cookies) {
        let [chave, valor] = cookie.trim().split("=");

        if(chave === "usuario") {
            document.getElementById("resultado").innerText =
                `Cookie encontrado! Usuário: ${valor}`;
            return;
        }
    }

    document.getElementById("resultado").innerText =
        "Nenhum cookie encontrado.";
}

function apagarCookie() {
    document.cookie = "usuario=; max-age=0; path=/";

    document.getElementById("resultado").innerText =
        "Cookie apagado com sucesso!";
}