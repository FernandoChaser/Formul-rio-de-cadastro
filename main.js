
        const form = document.getElementById('formContato');
        const tabela = document.getElementById('tabelaContatos');

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const telefone = document.getElementById('telefone').value.trim();

            if (nome && telefone) {
                const novaLinha = document.createElement('tr');
                novaLinha.innerHTML = `<td>${nome}</td><td>${telefone}</td>`;
                tabela.appendChild(novaLinha);
                form.reset();
            }
        });
    