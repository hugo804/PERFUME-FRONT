const API_URL =
    "https://perfume-52a9962704e2.herokuapp.com";


const token =
    localStorage.getItem("token");


const maquinasContainer =
    document.getElementById(
        "maquinasContainer"
    );

const loading =
    document.getElementById(
        "loading"
    );

const errorContainer =
    document.getElementById(
        "errorContainer"
    );

const emptyContainer =
    document.getElementById(
        "emptyContainer"
    );

const refreshButton =
    document.getElementById(
        "refreshButton"
    );

const logoutButton =
    document.getElementById(
        "logoutButton"
    );

const nomeUsuario =
    document.getElementById(
        "nomeUsuario"
    );


// Sem token = volta para login
if (!token) {

    window.location.href =
        "index.html";

}


// Usuário salvo no login
try {

    const usuario =
        JSON.parse(
            localStorage.getItem(
                "usuario"
            )
        );


    if (usuario?.name) {

        nomeUsuario.textContent =
            usuario.name;

    } else if (usuario?.email) {

        nomeUsuario.textContent =
            usuario.email;

    } else {

        nomeUsuario.textContent =
            "";

    }

} catch (erro) {

    nomeUsuario.textContent = "";

}


// Carregar máquinas
async function carregarMaquinas() {

    esconderMensagem();

    mostrarLoading();


    try {

        const resposta =
            await fetch(
                `${API_URL}/maquinas`,
                {
                    method: "GET",

                    headers: {
                        "x-access-token":
                            token,

                        "Accept":
                            "application/json"
                    }
                }
            );


        if (
            resposta.status === 401 ||
            resposta.status === 403
        ) {

            logout();

            return;

        }


        if (!resposta.ok) {

            throw new Error(
                `HTTP ${resposta.status}`
            );

        }


        const maquinas =
            await resposta.json();


        esconderLoading();


        if (
            !Array.isArray(maquinas) ||
            maquinas.length === 0
        ) {

            emptyContainer
                .classList
                .remove("hidden");

            return;

        }


        renderizarMaquinas(
            maquinas
        );


    } catch (erro) {

        console.error(
            erro
        );


        esconderLoading();


        mostrarErro(
            "Não foi possível carregar as máquinas."
        );

    }

}


// Renderiza cards
function renderizarMaquinas(
    maquinas
) {

    maquinasContainer.innerHTML = "";


    maquinas.forEach(
        function (maquina) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "machine-card";


            const status =
                maquina.status ||
                "OFFLINE";


            const statusClass =
                status.toUpperCase() ===
                "ONLINE"
                    ? "online"
                    : "offline";


            const estoque =
                maquina.estoque ??
                0;


            card.innerHTML = `

                <div class="machine-card-top">

                    <div class="machine-icon">
                        💎
                    </div>

                    <div class="machine-status ${statusClass}">
                        <span></span>
                        ${escapeHtml(status)}
                    </div>

                </div>


                <div class="machine-card-body">

                    <h2>
                        ${escapeHtml(
                            maquina.nome ||
                            "Máquina sem nome"
                        )}
                    </h2>

                    <p>
                        ${escapeHtml(
                            maquina.descricao ||
                            "Máquina de perfume"
                        )}
                    </p>


                    <div class="machine-info">

                        <div>

                            <span>
                                Estoque
                            </span>

                            <strong>
                                ${estoque}
                            </strong>

                        </div>


                        <div>

                            <span>
                                ID
                            </span>

                            <strong>
                                ${escapeHtml(
                                    maquina.id ||
                                    "-"
                                )}
                            </strong>

                        </div>

                    </div>

                </div>


                <div class="machine-card-footer">

                    <span>
                        Acessar máquina
                    </span>

                    <span class="arrow">
                        →
                    </span>

                </div>

            `;


            card.addEventListener(
                "click",
                function () {

                    selecionarMaquina(
                        maquina
                    );

                }
            );


            maquinasContainer.appendChild(
                card
            );

        }
    );

}


// Selecionar máquina
function selecionarMaquina(
    maquina
) {

    localStorage.setItem(
        "maquinaSelecionada",
        JSON.stringify(maquina)
    );


    window.location.href =
        "maquina.html";

}


// Logout
logoutButton.addEventListener(
    "click",
    logout
);


function logout() {

    localStorage.removeItem(
        "token"
    );

    localStorage.removeItem(
        "usuario"
    );

    localStorage.removeItem(
        "maquinaSelecionada"
    );


    window.location.href =
        "index.html";

}


// Atualizar
refreshButton.addEventListener(
    "click",
    carregarMaquinas
);


// Loading
function mostrarLoading() {

    loading.classList.remove(
        "hidden"
    );

    maquinasContainer.innerHTML = "";

}


function esconderLoading() {

    loading.classList.add(
        "hidden"
    );

}


function esconderMensagem() {

    errorContainer
        .classList
        .add("hidden");

    emptyContainer
        .classList
        .add("hidden");

}


function mostrarErro(
    mensagem
) {

    errorContainer.textContent =
        mensagem;

    errorContainer
        .classList
        .remove("hidden");

}


// Segurança contra HTML vindo da API
function escapeHtml(
    valor
) {

    const div =
        document.createElement(
            "div"
        );

    div.textContent =
        String(valor ?? "");

    return div.innerHTML;

}


carregarMaquinas();