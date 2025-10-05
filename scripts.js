document.addEventListener("DOMContentLoaded", () => {
    const campos = ["CEP", "Logradouro", "Número", "Cidade", "Estado", "Bairro"];

    // 1  Recuperar os dados salvos no localStorage
    campos.forEach(campo => {
        const valorSalvo = localStorage.getItem(campo);
        if (valorSalvo) {
            document.getElementById(campo).value = valorSalvo;
        }
    });

    // 2 Ouvir o evento blur do campo CEP
    document.getElementById("CEP").addEventListener("blur", (evento) => {
        const cepInformado = evento.target.value.replace(/\D/g, ""); // remove caracteres não numéricos

        if (cepInformado.length !== 8) {
            alert("CEP inválido. Deve conter 8 dígitos.");
            return;
        }

        // 3 Buscar na API ViaCEP
        fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    // Preenche os campos
            
                    document.getElementById("Logradouro").value = data.logradouro || "";
                    document.getElementById("Bairro").value = data.bairro || "";
                    document.getElementById("Cidade").value = data.localidade || "";
                    document.getElementById("Estado").value = data.uf || "";

                    // Salva no localStorage
                    localStorage.setItem("CEP", cepInformado);
                    localStorage.setItem("Logradouro", data.logradouro || "");
                    localStorage.setItem("Bairro", data.bairro || "");
                    localStorage.setItem("Cidade", data.localidade || "");
                    localStorage.setItem("Estado", data.uf || "");
                } else {
                    alert("CEP não encontrado.");
                }
            })
            .catch(error => console.error("Erro ao buscar o CEP:", error));
    });

    // 4️ Salvar automaticamente os campos quando perderem o foco
    campos.forEach(campo => {
        document.getElementById(campo).addEventListener("blur", (evento) => {
            localStorage.setItem(campo, evento.target.value);
        });
    });
});






