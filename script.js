
function gerarSenha() {

    const tamanho = Number(
        document.getElementById("tamanho").value
    );

    const opcoes = {
        maiusculas: document.getElementById("maiusculas").checked,
        minusculas: document.getElementById("minusculas").checked,
        numeros: document.getElementById("numeros").checked,
        simbolos: document.getElementById("simbolos").checked
    };

    const grupos = [];

    if (opcoes.maiusculas) {
        grupos.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }

    if (opcoes.minusculas) {
        grupos.push("abcdefghijklmnopqrstuvwxyz");
    }

    if (opcoes.numeros) {
        grupos.push("0123456789");
    }

    if (opcoes.simbolos) {
        grupos.push("!@#$%&*+-=?");
    }

    if (!Number.isInteger(tamanho) || tamanho < 4 || tamanho > 64) {
        alert("Escolha um tamanho entre 4 e 64 caracteres.");
        return;
    }

    if (grupos.length === 0) {
        alert("Selecione pelo menos um tipo de caractere.");
        return;
    }

    const caracteres = grupos.join("");
    let senha = "";

    // Geração aleatória com segurança criptográfica.
    function numeroAleatorio(maximo) {
        const limite = 256 - (256 % maximo);
        const array = new Uint8Array(1);

        do {
            crypto.getRandomValues(array);
        } while (array[0] >= limite);

        return array[0] % maximo;
    }

    // Garante pelo menos um caractere de cada grupo escolhido.
    for (const grupo of grupos) {
        senha += grupo[numeroAleatorio(grupo.length)];
    }

    // Completa o restante da senha.
    while (senha.length < tamanho) {
        senha += caracteres[numeroAleatorio(caracteres.length)];
    }

    // Embaralha os caracteres.
    const letras = senha.split("");

    for (let i = letras.length - 1; i > 0; i--) {
        const j = numeroAleatorio(i + 1);

        [letras[i], letras[j]] = [letras[j], letras[i]];
    }

    senha = letras.join("");

    document.getElementById("senha").value = senha;

    calcularSeguranca(tamanho, caracteres.length);
}


function calcularSeguranca(tamanho, quantidadeCaracteres) {

    // Fórmula da entropia: H = n × log2(A)
    const entropia = tamanho * Math.log2(quantidadeCaracteres);

    document.getElementById("entropia").textContent =
        "Entropia teórica: " + entropia.toFixed(2) + " bits";

    let nivel;
    let porcentagem;
    let cor;

    if (entropia < 40) {
        nivel = "Fraca";
        porcentagem = 25;
        cor = "#ff4545";
    } else if (entropia < 60) {
        nivel = "Moderada";
        porcentagem = 50;
        cor = "#ffb020";
    } else if (entropia < 80) {
        nivel = "Forte";
        porcentagem = 75;
        cor = "#00c8ff";
    } else {
        nivel = "Muito forte";
        porcentagem = 100;
        cor = "#00d68f";
    }

    document.getElementById("nivel").textContent =
        "Classificação: " + nivel;

    const barra = document.getElementById("barra");

    barra.style.width = porcentagem + "%";
    barra.style.background = cor;
}


function copiarSenha() {

    const senha = document.getElementById("senha").value;

    if (!senha) {
        alert("Gere uma senha primeiro!");
        return;
    }

    navigator.clipboard.writeText(senha)
        .then(() => {
            alert("Senha copiada com sucesso!");
        })
        .catch(() => {
            alert("Não foi possível copiar. Verifique as permissões do navegador.");
        });
}
