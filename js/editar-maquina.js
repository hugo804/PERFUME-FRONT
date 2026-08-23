const API_URL =
    "https://perfume-52a9962704e2.herokuapp.com";


/* =========================================
   TOKEN
========================================= */

const token =
    localStorage.getItem("token");


/* =========================================
   MÁQUINA SELECIONADA
========================================= */

const maquinaSalva =
    localStorage.getItem(
        "maquinaSelecionada"
    );


/* =========================================
   VERIFICAR LOGIN
========================================= */

if (!token) {

    window.location.href =
        "index.html";

}


/* =========================================
   VERIFICAR MÁQUINA
========================================= */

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

    console.error(
        "Erro ao ler máquina:",
        erro
    );

    localStorage.removeItem(
        "maquinaSelecionada"
    );

    window.location.href =
        "maquinas.html";

}


/* =========================================
   ELEMENTOS
========================================= */

const nome =
    document.getElementById(
        "nome"
    );

const descricao =
    document.getElementById(
        "descricao"
    );

const storeId =
    document.getElementById(
        "storeId"
    );

const maquininhaSerial =
    document.getElementById(
        "maquininhaSerial"
    );

const valorPulso =
    document.getElementById(
        "valorPulso"
    );

const estoque =
    document.getElementById(
        "estoque"
    );

const estoque2 =
    document.getElementById(
        "estoque2"
    );

const estoque3 =
    document.getElementById(
        "estoque3"
    );

const estoque4 =
    document.getElementById(
        "estoque4"
    );

const estoque5 =
    document.getElementById(
        "estoque5"
    );


const salvarButton =
    document.getElementById(
        "salvarButton"
    );

const salvarTexto =
    document.getElementById(
        "salvarTexto"
    );

const salvarLoading =
    document.getElementById(
        "salvarLoading"
    );


/* =========================================
   PREENCHER FORMULÁRIO
========================================= */

nome.value =
    maquina.nome ?? "";


descricao.value =
    maquina.descricao ?? "";


storeId.value =
    maquina.store_id ?? "";


maquininhaSerial.value =
    maquina.maquininha_serial ?? "";


/*
 * Valor do pulso
 *
 * A API nova utiliza:
 *
 * valorDoPulso
 *
 * Caso venha uma máquina antiga usando
 * "pulso", também conseguimos carregar.
 */

if (
    maquina.valorDoPulso !== null &&
    maquina.valorDoPulso !== undefined
) {

    valorPulso.value =
        maquina.valorDoPulso;

} else if (
    maquina.pulso !== null &&
    maquina.pulso !== undefined
) {

    valorPulso.value =
        maquina.pulso;

} else {

    valorPulso.value =
        "";

}


/* =========================================
   ESTOQUES
========================================= */

estoque.value =
    maquina.estoque ?? "";


estoque2.value =
    maquina.estoque2 ?? "";


estoque3.value =
    maquina.estoque3 ?? "";


estoque4.value =
    maquina.estoque4 ?? "";


estoque5.value =
    maquina.estoque5 ?? "";


/* =========================================
   NOME NO TOPO
========================================= */

document.getElementById(
    "nomeMaquinaTop"
).textContent =
    maquina.nome ||
    "Editar máquina";


/* =========================================
   BOTÃO VOLTAR
========================================= */

document.getElementById(
    "voltarButton"
).addEventListener(
    "click",
    function () {

        window.location.href =
            "maquina.html";

    }
);


/* =========================================
   BOTÃO CANCELAR
========================================= */

document.getElementById(
    "cancelarButton"
).addEventListener(
    "click",
    function () {

        window.location.href =
            "maquina.html";

    }
);


/* =========================================
   LOGOUT
========================================= */

document.getElementById(
    "logoutButton"
).addEventListener(
    "click",
    function () {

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
);


/* =========================================
   SALVAR
========================================= */

salvarButton.addEventListener(
    "click",
    salvarMaquina
);


async function salvarMaquina() {

    esconderMensagens();


    /* =====================================
       VALIDAR ID
    ===================================== */

    if (
        !maquina.id
    ) {

        mostrarErro(
            "A máquina não possui ID."
        );

        return;

    }


    /* =====================================
       VALIDAR NOME
    ===================================== */

    if (
        nome.value.trim() === ""
    ) {

        mostrarErro(
            "Informe o nome da máquina."
        );

        nome.focus();

        return;

    }


    /* =====================================
       VALORES
    ===================================== */

    const valorDoPulso =
        valorPulso.value.trim();


    /* =====================================
       BODY
    ===================================== */

    const dadosAtualizados = {

        id:
            maquina.id,

        nome:
            nome.value.trim(),

        descricao:
            descricao.value.trim(),

        estoque:
            converterEstoque(
                estoque.value
            ),

        estoque2:
            converterEstoque(
                estoque2.value
            ),

        estoque3:
            converterEstoque(
                estoque3.value
            ),

        estoque4:
            converterEstoque(
                estoque4.value
            ),

        estoque5:
            converterEstoque(
                estoque5.value
            ),

        store_id:
            storeId.value.trim(),

        maquininha_serial:
            maquininhaSerial.value.trim(),

        valorDoPulso:
            valorDoPulso

    };


    console.log(
        "================================="
    );

    console.log(
        "PUT /maquina-cliente"
    );

    console.log(
        "Token:",
        token
    );

    console.log(
        "Body:",
        dadosAtualizados
    );

    console.log(
        "================================="
    );


    /* =====================================
       ATIVAR LOADING
    ===================================== */

    setSalvarLoading(
        true
    );


    try {

        /* =================================
           PUT
        ================================= */

        const resposta =
            await fetch(
                `${API_URL}/maquina-cliente`,
                {

                    method:
                        "PUT",

                    headers:
                        {
                            "Content-Type":
                                "application/json",

                            "x-access-token":
                                token,

                            "Accept":
                                "application/json"
                        },

                    body:
                        JSON.stringify(
                            dadosAtualizados
                        )

                }
            );


        /* =================================
           LER RESPOSTA
        ================================= */

        let dadosResposta =
            null;


        try {

            const texto =
                await resposta.text();


            if (texto) {

                try {

                    dadosResposta =
                        JSON.parse(
                            texto
                        );

                } catch (erro) {

                    dadosResposta =
                        texto;

                }

            }

        } catch (erro) {

            console.error(
                "Erro lendo resposta:",
                erro
            );

        }


        console.log(
            "HTTP:",
            resposta.status
        );

        console.log(
            "Resposta:",
            dadosResposta
        );


        /* =================================
           TOKEN INVÁLIDO
        ================================= */

        if (
            resposta.status === 401 ||
            resposta.status === 403
        ) {

            localStorage.removeItem(
                "token"
            );

            localStorage.removeItem(
                "usuario"
            );

            mostrarErro(
                "Sua sessão expirou. Faça login novamente."
            );


            setTimeout(
                function () {

                    window.location.href =
                        "index.html";

                },
                1500
            );


            return;

        }


        /* =================================
           SUCESSO
        ================================= */

        if (
            resposta.ok
        ) {

            /*
             * Atualiza o objeto local.
             */

            maquina.nome =
                dadosAtualizados.nome;


            maquina.descricao =
                dadosAtualizados.descricao;


            maquina.estoque =
                dadosAtualizados.estoque;


            maquina.estoque2 =
                dadosAtualizados.estoque2;


            maquina.estoque3 =
                dadosAtualizados.estoque3;


            maquina.estoque4 =
                dadosAtualizados.estoque4;


            maquina.estoque5 =
                dadosAtualizados.estoque5;


            maquina.store_id =
                dadosAtualizados.store_id;


            maquina.maquininha_serial =
                dadosAtualizados.maquininha_serial;


            maquina.valorDoPulso =
                dadosAtualizados.valorDoPulso;


            /*
             * Salvar novamente no localStorage.
             */

            localStorage.setItem(
                "maquinaSelecionada",
                JSON.stringify(
                    maquina
                )
            );


            mostrarSucesso(
                "Máquina atualizada com sucesso!"
            );


            /*
             * Voltar para o painel.
             */

            setTimeout(
                function () {

                    window.location.href =
                        "maquina.html";

                },
                1000
            );


            return;

        }


        /* =================================
           ERRO DA API
        ================================= */

        let mensagem =
            `Erro ao atualizar máquina. HTTP ${resposta.status}`;


        if (
            dadosResposta
        ) {

            if (
                typeof dadosResposta ===
                "string"
            ) {

                mensagem =
                    dadosResposta;

            } else {

                mensagem =
                    dadosResposta.message ||
                    dadosResposta.error ||
                    dadosResposta.erro ||
                    mensagem;

            }

        }


        mostrarErro(
            mensagem
        );


    } catch (erro) {

        console.error(
            "Erro no PUT:",
            erro
        );


        mostrarErro(
            "Não foi possível conectar ao servidor. Verifique sua internet ou a API."
        );


    } finally {

        setSalvarLoading(
            false
        );

    }

}


/* =========================================
   CONVERTER ESTOQUE
========================================= */

function converterEstoque(
    valor
) {

    if (
        valor === null ||
        valor === undefined ||
        valor === ""
    ) {

        return null;

    }


    const numero =
        Number(valor);


    if (
        Number.isNaN(
            numero
        )
    ) {

        return null;

    }


    return numero;

}


/* =========================================
   LOADING
========================================= */

function setSalvarLoading(
    loading
) {

    salvarButton.disabled =
        loading;


    if (loading) {

        salvarTexto
            .classList
            .add("hidden");


        salvarLoading
            .classList
            .remove("hidden");

    } else {

        salvarTexto
            .classList
            .remove("hidden");


        salvarLoading
            .classList
            .add("hidden");

    }

}


/* =========================================
   ERRO
========================================= */

function mostrarErro(
    mensagem
) {

    const elemento =
        document.getElementById(
            "errorMessage"
        );


    elemento.textContent =
        mensagem;


    elemento.classList.remove(
        "hidden"
    );


    elemento.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* =========================================
   SUCESSO
========================================= */

function mostrarSucesso(
    mensagem
) {

    const elemento =
        document.getElementById(
            "successMessage"
        );


    elemento.textContent =
        mensagem;


    elemento.classList.remove(
        "hidden"
    );


    elemento.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* =========================================
   ESCONDER MENSAGENS
========================================= */

function esconderMensagens() {

    document
        .getElementById(
            "errorMessage"
        )
        .classList
        .add("hidden");


    document
        .getElementById(
            "successMessage"
        )
        .classList
        .add("hidden");

}