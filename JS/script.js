
const formulario = document.getElementById("formNotas");
const tabela = document.getElementById("tabelaNotas");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const aluno = document.getElementById("aluno").value;
    const disciplina = document.getElementById("disciplina").value;

    const nota1 = Number(document.getElementById("nota1").value);
    const nota2 = Number(document.getElementById("nota2").value);
    const nota3 = Number(document.getElementById("nota3").value);

    if (
        nota1 < 0 || nota1 > 10 ||
        nota2 < 0 || nota2 > 10 ||
        nota3 < 0 || nota3 > 10
    ) {
        alert("As notas devem estar entre 0 e 10!");
        return;
    }

    const media = (nota1 + nota2 + nota3) / 3;
    const situacao = media >= 7 ? "Aprovado" : "Recuperação";

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${aluno}</td>
        <td>${disciplina}</td>
        <td>${media.toFixed(2)}</td>
        <td class="${media >= 7 ? 'aprovado' : 'recuperacao'}">${situacao}</td>
        <td><button type="button" class="excluir">Excluir</button></td>
    `;

    tabela.appendChild(linha);

    linha.querySelector(".excluir").addEventListener("click", function() {
        linha.remove();
    });

    formulario.reset();
});
