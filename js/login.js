const API_URL =
    "https://perfume-52a9962704e2.herokuapp.com";


const loginForm =
    document.getElementById("loginForm");

const emailInput =
    document.getElementById("email");

const senhaInput =
    document.getElementById("senha");

const loginButton =
    document.getElementById("loginButton");

const loginButtonText =
    document.getElementById("loginButtonText");

const loginLoading =
    document.getElementById("loginLoading");

const loginError =
    document.getElementById("loginError");

const mostrarSenha =
    document.getElementById("mostrarSenha");


// Se já estiver logado,
// manda direto para as máquinas.
const tokenExistente =
    localStorage.getItem("token");

if (tokenExistente) {

    window.location.href =
        "maquinas.html";
}


// Mostrar / esconder senha
mostrarSenha.addEventListener(
    "click",
    function () {

        if (senhaInput.type === "password") {

            senhaInput.type = "text";

            mostrarSenha.textContent = "🙈";

        } else {

            senhaInput.type = "password";

            mostrarSenha.textContent = "👁";

        }

    }
);


// Login
loginForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        const email =
            emailInput.value.trim();

        const senha =
            senhaInput.value;


        if (!email || !senha) {

            mostrarErro(
                "Informe o e-mail e a senha."
            );

            return;
        }


        setLoading(true);


        try {

            const resposta =
                await fetch(
                    `${API_URL}/login-cliente`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify({
                                email: email,
                                senha: senha
                            })
                    }
                );


            let dados = null;


            try {

                dados =
                    await resposta.json();

            } catch (e) {

                dados = null;

            }


            if (resposta.status === 200) {

                if (
                    !dados ||
                    !dados.token
                ) {

                    mostrarErro(
                        "Login realizado, mas o servidor não enviou o token."
                    );

                    return;
                }


                // Salva token
                localStorage.setItem(
                    "token",
                    dados.token
                );


                // Salva dados do usuário
                localStorage.setItem(
                    "usuario",
                    JSON.stringify(dados)
                );


                // Vai para lista de máquinas
                window.location.href =
                    "maquinas.html";

                return;
            }


            if (resposta.status === 401) {

                mostrarErro(
                    dados?.message ||
                    dados?.error ||
                    "E-mail ou senha inválidos."
                );

                return;
            }


            mostrarErro(
                dados?.message ||
                dados?.error ||
                `Erro ao fazer login. HTTP ${resposta.status}`
            );


        } catch (erro) {

            console.error(
                "Erro no login:",
                erro
            );


            mostrarErro(
                "Não foi possível conectar ao servidor."
            );


        } finally {

            setLoading(false);

        }

    }
);


function setLoading(loading) {

    loginButton.disabled =
        loading;

    if (loading) {

        loginButtonText
            .classList
            .add("hidden");

        loginLoading
            .classList
            .remove("hidden");

    } else {

        loginButtonText
            .classList
            .remove("hidden");

        loginLoading
            .classList
            .add("hidden");

    }

}


function mostrarErro(mensagem) {

    loginError.textContent =
        mensagem;

    loginError.classList.remove(
        "hidden"
    );

}


emailInput.addEventListener(
    "input",
    limparErro
);

senhaInput.addEventListener(
    "input",
    limparErro
);


function limparErro() {

    loginError.classList.add(
        "hidden"
    );

}