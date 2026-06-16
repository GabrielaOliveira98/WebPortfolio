/* Script de simulação de envio de formulário */
document.getElementById("contatoForm").addEventListener("submit", function(event) {
        event.preventDefault();

        let nome = document.getElementById("nome").value;
        let email = document.getElementById("email").value;
        let mensagem = document.getElementById("mensagem").value;

        if (nome === "" || email === "" || mensagem === "") {
            document.getElementById("resultado").textContent =
                "Preencha todos os campos.";
            return;
        }

        document.getElementById("resultado").textContent =
            "Mensagem enviada com sucesso!";
    });