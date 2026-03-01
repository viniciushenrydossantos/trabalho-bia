const tabela = document.getElementById("listaEmprestados");
const inputAluno = document.getElementById("buscaAluno");
const inputLivro = document.getElementById("buscaLivro");

let dadosEmprestimos = [];

async function carregarEmprestimos() {
  try {
    const resposta = await fetch("http://192.168.1.3:3000/emprestimos");
    const dados = await resposta.json();

    dadosEmprestimos = dados;
    renderizarTabela(dadosEmprestimos);

  } catch (erro) {
    console.error("Erro ao buscar empréstimos", erro);
  }
}

function renderizarTabela(lista) {
  tabela.innerHTML = "";

  if (lista.length === 0) {
    tabela.innerHTML = `
      <tr>
        <td colspan="5" style="padding:14px;">Nenhum registro encontrado</td>
      </tr>
    `;
    return;
  }

  lista.forEach(item => {
    tabela.innerHTML += `
      <tr>
        <td style="padding:12px;">${item.rm}</td>
        <td style="padding:12px;">${item.aluno}</td>
        <td style="padding:12px;">${item.livro}</td>
        <td style="padding:12px;">${item.ano}</td>
        <td style="padding:12px;">${item.status}</td>
      </tr>
    `;
  });
}

/* filtros */

inputAluno.addEventListener("input", filtrar);
inputLivro.addEventListener("input", filtrar);

function filtrar() {
  const aluno = inputAluno.value.toLowerCase();
  const livro = inputLivro.value.toLowerCase();

  const filtrado = dadosEmprestimos.filter(item =>
    item.aluno.toLowerCase().includes(aluno) &&
    item.livro.toLowerCase().includes(livro)
  );

  renderizarTabela(filtrado);
}

carregarEmprestimos();