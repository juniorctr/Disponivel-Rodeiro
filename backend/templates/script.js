let patioSelecionado = "";
let classeSelecionada = "";
let contagem = { "F1": 0, "F2": 0, "F3": 0 };

function selecionarPatio(patio) {
    patioSelecionado = patio;
    atualizarResultado();
}

function selecionarClasse(classe) {
    classeSelecionada = classe;
    contagem = { "F1": 0, "F2": 0, "F3": 0 }; // reset
    mostrarListaRodeiros();
    atualizarResultado();
}

function mostrarListaRodeiros() {
    const divLista = document.getElementById("listaClasses");
    if (!classeSelecionada) {
        divLista.innerHTML = "";
        return;
    }

    divLista.innerHTML = `
        <b>Selecione o rodeiro:</b><br>
        <button class="subbotao" onclick="selecionarRodeiro('F1')">F1 (194-233)</button>
        <button class="subbotao" onclick="selecionarRodeiro('F2')">F2 (234-263)</button>
        <button class="subbotao" onclick="selecionarRodeiro('F3')">F3 (264-2298)</button>
    `;
}

function selecionarRodeiro(rodeiro) {
    contagem[rodeiro]++;
    atualizarResultado();
}

function alterarQuantidade(rodeiro, valor) {
    contagem[rodeiro] = parseInt(valor) || 0;
    atualizarResultado();
}

function atualizarResultado() {
    const data = document.getElementById("dataInicial").value;
    const nome = document.getElementById("nome").value;
    let texto = "";

    const total = contagem.F1 + contagem.F2 + contagem.F3;

    if (data) texto += `Data Inicial: ${data}<br>`;
    if (nome) texto += `Nome: <b>${nome}</b><br>`;
    if (classeSelecionada) texto += `Classe: <b>${classeSelecionada}</b><br>`;
    if (patioSelecionado) texto += `Pátio: <b>${patioSelecionado}</b><br>`;

    if (classeSelecionada) {
        texto += `
            <br><b>Contagem de Rodeiros:</b>
            <table id="tabelaContagem">
                <tr><th>Rodeiro</th><th>Quantidade</th></tr>
                <tr>
                    <td>F1 (194-233)</td>
                    <td><input type="number" min="0" value="${contagem.F1}" onchange="alterarQuantidade('F1', this.value)"></td>
                </tr>
                <tr>
                    <td>F2 (234-263)</td>
                    <td><input type="number" min="0" value="${contagem.F2}" onchange="alterarQuantidade('F2', this.value)"></td>
                </tr>
                <tr>
                    <td>F3 (264-2298)</td>
                    <td><input type="number" min="0" value="${contagem.F3}" onchange="alterarQuantidade('F3', this.value)"></td>
                </tr>
                <tr>
                    <th>Total</th>
                    <th>${total}</th>
                </tr>
            </table>
        `;
    }

    if (!data && !nome && !classeSelecionada && !patioSelecionado) {
        texto = "Preencha as opções acima.";
    }

    document.getElementById("resultado").innerHTML = texto;
}

async function exportarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("p", "pt", "a4");

    const data = document.getElementById("dataInicial").value;
    const nome = document.getElementById("nome").value;

    const total = contagem.F1 + contagem.F2 + contagem.F3;

    // Cabeçalho
    doc.setFontSize(18);
    doc.text("Relatório de Rodeiros", 40, 40);

    doc.setFontSize(12);
    let y = 70;
    if (data) { doc.text(`Data Inicial: ${data}`, 40, y); y += 20; }
    if (nome) { doc.text(`Nome: ${nome}`, 40, y); y += 20; }
    if (classeSelecionada) { doc.text(`Classe: ${classeSelecionada}`, 40, y); y += 20; }
    if (patioSelecionado) { doc.text(`Pátio: ${patioSelecionado}`, 40, y); y += 30; }

    // Tabela AutoTable
    doc.autoTable({
        startY: y,
        head: [["Rodeiro", "Quantidade"]],
        body: [
            ["F1 (194-233)", contagem.F1],
            ["F2 (234-263)", contagem.F2],
            ["F3 (264-2298)", contagem.F3],
            ["Total", total]
        ],
        theme: "grid",
        headStyles: { fillColor: [76, 175, 80] },
        styles: { halign: "center", fontSize: 11 },
        columnStyles: { 0: { halign: "left" } },
        didParseCell: function (data) {
            // Destacar a linha Total em negrito
            if (data.row.index === 3) {
                data.cell.styles.fontStyle = 'bold';
                data.cell.styles.fillColor = [242, 242, 242]; // cinza claro
            }
        }
    });

    doc.save("relatorio_rodeiros.pdf");
}

// Eventos de atualização automática
document.getElementById("dataInicial").addEventListener("change", atualizarResultado);
document.getElementById("nome").addEventListener("input", atualizarResultado);
