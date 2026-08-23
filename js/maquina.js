const maquinaSalva =
    localStorage.getItem(
        "maquinaSelecionada"
    );

const token =
    localStorage.getItem(
        "token"
    );


if (!token) {

    window.location.href =
        "index.html";

}


if (!maquinaSalva) {

    window.location.href =
        "maquinas.html";

}


let maquina;


try {

    maquina =
        JSON.parse(
            maquinaSalva
        );

} catch (erro) {

    localStorage.removeItem(
        "maquinaSelecionada"
    );

    window.location.href =
        "maquinas.html";

}


// Elementos
const nomeMaquina =
    document.getElementById(
        "nomeMaquina"
    );

const nomeMaquinaTop =
    document.getElementById(
        "nomeMaquinaTop"
    );

const descricaoMaquina =
    document.getElementById(
        "descricaoMaquina"
    );

const statusBadge =
    document.getElementById(
        "statusBadge"
    );


// Nome
nomeMaquina.textContent =
    maquina.nome ||
    "Máquina sem nome";

nomeMaquinaTop.textContent =
    maquina.nome ||
    "Máquina";

descricaoMaquina.textContent =
    maquina.descricao ||
    "Máquina de perfume";


// Status
const status =
    String(
        maquina.status ||
        "OFFLINE"
    ).toUpperCase();


statusBadge.textContent =
    status;


statusBadge.classList.add(
    status === "ONLINE"
        ? "online"
        : "offline"
);


// Informações principais
document.getElementById(
    "estoque"
).textContent =
    maquina.estoque ??
    "0";


document.getElementById(
    "valorPix"
).textContent =
    formatarMoeda(
        maquina.valorDoPix
    );


document.getElementById(
    "wifiStatus"
).textContent =
    maquina.sinalwifi ??
    "-";


document.getElementById(
    "manutencao"
).textContent =
    maquina.maintenance
        ? "Ativa"
        : "Normal";


// Informações detalhadas
document.getElementById(
    "machineId"
).textContent =
    maquina.id ??
    "-";


document.getElementById(
    "clienteId"
).textContent =
    maquina.clienteId ??
    "-";


document.getElementById(
    "pessoaId"
).textContent =
    maquina.pessoaId ??
    "-";


document.getElementById(
    "estoqueDetalhe"
).textContent =
    maquina.estoque ??
    "-";


document.getElementById(
    "valorBase"
).textContent =
    formatarMoeda(
        maquina.valorBase
    );


document.getElementById(
    "incremento"
).textContent =
    maquina.incremento ??
    "-";


document.getElementById(
    "modoJogo"
).textContent =
    maquina.mododejogo ??
    "-";


document.getElementById(
    "pulso"
).textContent =
    maquina.pulso ??
    "-";


document.getElementById(
    "ultimaRequisicao"
).textContent =
    formatarData(
        maquina.ultimaRequisicao
    );


document.getElementById(
    "ultimoPagamento"
).textContent =
    formatarData(
        maquina.ultimoPagamentoRecebido
    );


document.getElementById(
    "ativa"
).textContent =
    maquina.ativa
        ? "Sim"
        : "Não";


document.getElementById(
    "maintenance"
).textContent =
    maquina.maintenance
        ? "Sim"
        : "Não";


// Voltar
document.getElementById(
    "voltarButton"
).addEventListener(
    "click",
    function () {

        window.location.href =
            "maquinas.html";

    }
);


// Logout
document.getElementById(
    "logoutButton"
).addEventListener(
    "click",
    function () {

        localStorage.clear();

        window.location.href =
            "index.html";

    }
);


// Botão atualizar
document.getElementById(
    "btnAtualizar"
).addEventListener(
    "click",
    function () {

        window.location.reload();

    }
);


// Botões futuros
document.getElementById(
    "btnHistorico"
).addEventListener(
    "click",
    function () {

        alert(
            "O módulo de histórico será adicionado aqui."
        );

    }
);


document.getElementById(
    "btnConfiguracoes"
).addEventListener(
    "click",
    function () {

        alert(
            "O módulo de configurações será adicionado aqui."
        );

    }
);


// Formata dinheiro
function formatarMoeda(
    valor
) {

    if (
        valor === null ||
        valor === undefined ||
        valor === ""
    ) {

        return "-";

    }


    const numero =
        Number(
            String(valor)
                .replace(",", ".")
        );


    if (
        Number.isNaN(numero)
    ) {

        return String(valor);

    }


    return numero.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}


// Formata data
function formatarData(
    data
) {

    if (!data) {

        return "-";

    }


    try {

        return new Date(
            data
        ).toLocaleString(
            "pt-BR"
        );

    } catch (erro) {

        return data;

    }

}