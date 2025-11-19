// Pequeno helper pra formatar valores em R$
function formatarReal(valor) {
  if (isNaN(valor) || valor === null) return "R$ 0,00";
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

let despesas = [];

const inputNome = document.getElementById("nome");
const inputSalario = document.getElementById("salario");
const inputDecimo = document.getElementById("decimo");
const inputExtras = document.getElementById("extras");

const inputDescDespesa = document.getElementById("descDespesa");
const inputValorDespesa = document.getElementById("valorDespesa");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaDespesas = document.getElementById("listaDespesas");

const totalDespesasEl = document.getElementById("totalDespesas");
const rendaTotalEl = document.getElementById("rendaTotal");
const resumoDespesasEl = document.getElementById("resumoDespesas");
const saldoFinalEl = document.getElementById("saldoFinal");
const percentualGastoEl = document.getElementById("percentualGasto");

const btnCalcular = document.getElementById("btnCalcular");
const mensagemZona = document.getElementById("mensagemZona");

// Renderiza a lista de despesas na tela
function atualizarListaDespesas() {
  listaDespesas.innerHTML = "";

  despesas.forEach((item, index) => {
    const li = document.createElement("li");

    const spanDesc = document.createElement("span");
    spanDesc.textContent = item.descricao;
    spanDesc.classList.add("descricao");

    const spanValor = document.createElement("span");
    spanValor.textContent = formatarReal(item.valor);
    spanValor.classList.add("valor");

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "X";
    btnRemover.classList.add("remover");
    btnRemover.addEventListener("click", () => {
      despesas.splice(index, 1);
      atualizarTotais();
      atualizarListaDespesas();
    });

    const direita = document.createElement("div");
    direita.style.display = "flex";
    direita.style.alignItems = "center";
    direita.appendChild(spanValor);
    direita.appendChild(btnRemover);

    li.appendChild(spanDesc);
    li.appendChild(direita);

    listaDespesas.appendChild(li);
  });
}

// Calcula total das despesas
function calcularTotalDespesas() {
  return despesas.reduce((acc, item) => acc + item.valor, 0);
}

// Atualiza os números de totais (sem mensagem)
function atualizarTotais() {
  const totalDespesas = calcularTotalDespesas();
  totalDespesasEl.textContent = formatarReal(totalDespesas);
}

// Adicionar nova despesa
btnAdicionar.addEventListener("click", () => {
  const desc = inputDescDespesa.value.trim();
  const valor = parseFloat(inputValorDespesa.value.replace(",", ".")); // caso o usuário digite vírgula

  if (!desc) {
    alert("Ta Moscando Coloca pelo menos uma descrição, né?");
    return;
  }

  if (isNaN(valor) || valor <= 0) {
    alert("Valor da despesa inválido.");
    return;
  }

  despesas.push({ descricao: desc, valor });
  inputDescDespesa.value = "";
  inputValorDespesa.value = "";
  atualizarListaDespesas();
  atualizarTotais();
});

// Calcular situação geral
btnCalcular.addEventListener("click", () => {
  const nome = inputNome.value.trim() || "Ser humano misterioso";
  const salario = parseFloat(inputSalario.value.replace(",", ".")) || 0;
  const decimo = parseFloat(inputDecimo.value.replace(",", ".")) || 0;
  const extras = parseFloat(inputExtras.value.replace(",", ".")) || 0;

  const rendaTotal = salario + decimo + extras;
  const totalDespesas = calcularTotalDespesas();
  const saldo = rendaTotal - totalDespesas;
  let percentual = 0;

  if (rendaTotal > 0) {
    percentual = (totalDespesas / rendaTotal) * 100;
  }

  rendaTotalEl.textContent = formatarReal(rendaTotal);
  resumoDespesasEl.textContent = formatarReal(totalDespesas);
  saldoFinalEl.textContent = formatarReal(saldo);
  percentualGastoEl.textContent = `${percentual.toFixed(1)}%`;

  mensagemZona.classList.remove("mensagem-suave", "mensagem-atenção", "mensagem-perigo");

  if (rendaTotal <= 0) {
    mensagemZona.textContent =
      "Coloca seu salário e o 13º aí, Parça. Sem renda não tem como fazer milagre. 😅";
    mensagemZona.classList.add("mensagem-atenção");
    return;
  }

  // Mensagens de zoeira / alerta
  if (percentual < 50) {
    mensagemZona.innerHTML = `
       🔥Partiu baile! , <strong>${nome}</strong>!<br>
      <br> Bota o juju, chama os cria e vamo dominar a pista, tio!
      Sugestão: Dá até pra separar um troco pra guardar ou investir… antes que apareça aquele rolê do nada e te puxe, né? Bora beber, tio!
    `;
    mensagemZona.classList.add("mensagem-suave");
  } else if (percentual >= 50 && percentual < 80) {
    mensagemZona.innerHTML = `
      🟡  Calma lá Tio !!, <strong>${nome}</strong>...<br>
      Fim de ano é brabo, eu sei, mas cê já encaixou quase toda sua renda nos gasto, parça.<br>
      Sugestão: Pega a visão: dá uma segurada nos rolê, compra presente mais humilde e foge de meter tudo no crédito. Seu bolso agradece, tio.<br>
      Sugestão: corta um pouquinho de rolê, desce um nível nos presentes e foge de parcelar tudo no cartão.
    `;
    mensagemZona.classList.add("mensagem-atenção");
  } else if (percentual >= 80 && percentual < 100) {
    mensagemZona.innerHTML = `
      🔴Parça, cê tá torrando dinheiro como se não tivesse amanhã, hein? 👀, <strong>${nome}</strong>!<br>
     Dá um freio nessas ideia aí: revisa os gasto, corta o que tá pesando e segura a mão. Janeiro vai bater na porta e sua conta vai te agradecer, tio.<br>
      Sugestão: revisa essas despesas, vê o que dá pra cortar, renegociar ou adiar. Sua conta de janeiro agradece.
    `;
    mensagemZona.classList.add("mensagem-perigo");
  } else {
    mensagemZona.innerHTML = `
      ☠️Tá chapando nas ideia, parça, <strong>${nome}</strong>!<br>
      Cê tá torrando grana como se fosse rico!! <strong>Mano, cê tá viajando demais</strong> ativado.<br>
      Sugestão séria:Dá uma segurada nos gasto aí, cê tá muito na responsa errada. Depois fica chorando sem dinheiro, devendo até pro Serasa… Acorda
    `;
    mensagemZona.classList.add("mensagem-perigo");
  }
});
