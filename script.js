// Variáveis Globais com Memória (LocalStorage)
let bancaTotal = parseFloat(localStorage.getItem('banca')) || 0;
let lucroTotal = parseFloat(localStorage.getItem('lucro')) || 0;
let ultimoLucroCalculado = 0;

// Carregar dados salvos assim que a página abrir
window.onload = atualizarPainel;

function calcularApostas() {
    const stakeTotal = parseFloat(document.getElementById('totalStake').value);
    const oddA = parseFloat(document.getElementById('oddA').value);
    const oddB = parseFloat(document.getElementById('oddB').value);

    if (isNaN(stakeTotal) || isNaN(oddA) || isNaN(oddB) || stakeTotal <= 0) {
        alert("Por favor, insira valores válidos.");
        return;
    }

    // Lógica de Inversão Inteligente (Maior Odd = Cobertura)
    let oddPrincipal, oddCobertura;
    if (oddA >= oddB) {
        oddCobertura = oddA; oddPrincipal = oddB;
    } else {
        oddCobertura = oddB; oddPrincipal = oddA;
    }

    // Cálculos
    const valorCobertura = stakeTotal / oddCobertura;
    const valorPrincipal = stakeTotal - valorCobertura;
    const lucroReal = (valorPrincipal * oddPrincipal) - stakeTotal;

    // Guarda o lucro para o botão de registro
    ultimoLucroCalculado = lucroReal;

    // Probabilidades para análise
    const probPrincipal = (1 / oddPrincipal) * 100;
    const probCobertura = (1 / oddCobertura) * 100;
    const probReal = (probPrincipal / (probPrincipal + probCobertura)) * 100;

    // Exibição dos resultados
    document.getElementById('result').style.display = 'block';

    // Preenche o Card de Cobertura
    document.getElementById('valCover').innerHTML = `
        <strong>🛡️ Cobertura (Odd ${oddCobertura.toFixed(2)})</strong>
        <span>${valorCobertura.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
    `;

    // Preenche o Card Principal com os botões de ação
    document.getElementById('valMain').innerHTML = `
        <strong>🎯 Principal (Odd ${oddPrincipal.toFixed(2)})</strong>
        <span>${valorPrincipal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
        <p style="font-size: 0.8rem; color: #666; margin: 5px 0;">Chance estimada: ${probReal.toFixed(1)}%</p>

        <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 15px;">
            <button onclick="registrarVitoria()" class="btn-vitoria" style="width: 100%; padding: 12px; background-color: #28a745; color: white; border: none; border-radius: 8px; font-weight: bold; cursor: pointer;">
                ✅ GANHEI NA PRINCIPAL
            </button>
            
            <div style="display: flex; gap: 8px;">
                <button onclick="limparTela()" style="flex: 1; background: #6c757d; color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 0.8rem;">
                    🤝 DEU COBERTURA
                </button>
                <button onclick="registrarDerrota(${stakeTotal})" style="flex: 1; background: #dc3545; color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 0.8rem;">
                    ❌ PERDI TUDO
                </button>
            </div>
        </div>
    `;

    const elemProfit = document.getElementById('profitMain');
    if (lucroReal > 0) {
        elemProfit.innerHTML = `<span style="color: #28a745; font-weight: bold;">✅ Lucro Real: ${lucroReal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>`;
    } else {
        const oddMinima = stakeTotal / valorPrincipal;
        elemProfit.innerHTML = `<div style="background: #fff3cd; padding: 8px; border-radius: 5px; color: #856404; font-size: 0.8rem;">⚠️ Jogo Inviável. Mínima para lucro: ${oddMinima.toFixed(2)}</div>`;
    }
}

function registrarVitoria() {
    if (ultimoLucroCalculado <= 0) {
        alert("Esta aposta não gera lucro real!");
        return;
    }
    bancaTotal += ultimoLucroCalculado;
    lucroTotal += ultimoLucroCalculado;
    salvarNoNavegador();
    atualizarPainel();
    limparTela();
    alert("Lucro registrado!");
}

function registrarDerrota(valorPerdido) {
    if (confirm(`Confirmar perda de ${valorPerdido.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}?`)) {
        bancaTotal -= valorPerdido;
        lucroTotal -= valorPerdido;
        salvarNoNavegador();
        atualizarPainel();
        limparTela();
    }
}

function definirBanca(valor) {
    bancaTotal = parseFloat(valor) || 0;
    salvarNoNavegador();
    atualizarPainel();
}

function salvarNoNavegador() {
    localStorage.setItem('banca', bancaTotal);
    localStorage.setItem('lucro', lucroTotal);
}

function atualizarPainel() {
    document.getElementById('inputBanca').value = bancaTotal.toFixed(2);
    const elemLucro = document.getElementById('lucroAcumulado');
    elemLucro.innerText = lucroTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    elemLucro.style.color = lucroTotal >= 0 ? "#4dfd7a" : "#ff4d4d";
}

function resetarBanca() {
    if (confirm("ATENÇÃO: Isso apagará todo seu saldo e lucro acumulado. Deseja continuar?")) {
        localStorage.clear();
        bancaTotal = 0;
        lucroTotal = 0;
        location.reload();
    }
}

function limparTela() {
    document.getElementById('totalStake').value = "";
    document.getElementById('oddA').value = "";
    document.getElementById('oddB').value = "";
    document.getElementById('result').style.display = 'none';
    ultimoLucroCalculado = 0;
}




