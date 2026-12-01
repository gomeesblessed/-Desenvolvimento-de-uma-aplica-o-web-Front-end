
const formulario = document.getElementById("formNotas");
const tabela = document.getElementById("tabelaNotas");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const aluno = document.getElementById("aluno").value;
    const disciplina = document.getElementById("disciplina").value;

    const nota1 = Number(document.getElementById("nota1").value);
    const nota2 = Number(document.getElementById("nota2").value);
    const nota3 = Number(document.getElementById("nota3").value);

    // Verifica se as notas estão entre 0 e 10
    if (
        nota1 < 0 || nota1 > 10 ||
        nota2 < 0 || nota2 > 10 ||
        nota3 < 0 || nota3 > 10
    ) {
        alert("As notas devem estar entre 0 e 10.");
        return;
    }

    // Calcula a média
    const media = (nota1 + nota2 + nota3) / 3;

    // Define a situação do aluno
    let situacao;

    if (media >= 7) {
        situacao = "Aprovado";
    } else {
        situacao = "Recuperação";
    }

    // Cria uma nova linha na tabela
    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${aluno}</td>
        <td>${disciplina}</td>
        <td>${media.toFixed(2)}</td>
        <td class="${media >= 7 ? 'aprovado' : 'recuperacao'}">
            ${situacao}
        </td>
        <td>
            <button class="excluir">Excluir</button>
        </td>
    `;

    // Adiciona a linha à tabela
    tabela.appendChild(linha);

    // Botão para excluir o registro
    const botaoExcluir = linha.querySelector(".excluir");

    botaoExcluir.addEventListener("click", function() {
        linha.remove();
    });

    // Limpa o formulário
    formulario.reset();

});
