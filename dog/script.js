
document.getElementById("formAnimal").addEventListener("submit", function(event) {
    event.preventDefault();

    const arquivo = document.getElementById("foto").files[0];

    function cadastrarAnimal(foto) {
        const animal = {
            nome: document.getElementById("nome").value,
            tipo: document.getElementById("tipo").value,
            raca: document.getElementById("raca").value,
            idade: document.getElementById("idade").value,
            sexo: document.getElementById("sexo").value,
            tutorNome: document.getElementById("tutorNome").value,
            foto: foto
        };

        fetch("http://localhost:8080/animais", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(animal)
        })
        .then(async response => {
            const texto = await response.text();

            if (!response.ok) {
                throw new Error(texto || "Erro HTTP " + response.status);
            }

            alert("Animal cadastrado com sucesso!");
            document.getElementById("formAnimal").reset();
        })
        .catch(error => {
            alert("Erro ao cadastrar: " + error.message);
            console.error(error);
        });
    }

    if (arquivo) {
        const leitor = new FileReader();

        leitor.onload = function() {
            cadastrarAnimal(leitor.result);
        };

        leitor.readAsDataURL(arquivo);
    } else {
        cadastrarAnimal("");
    }
});
