const formBaixa = document.getElementById("formBaixa");

const inputRM    = document.getElementById("rm");
const inputAluno = document.getElementById("aluno");
const inputLivro = document.getElementById("livro");

inputRM.addEventListener("blur", buscarEmprestimo);

async function buscarEmprestimo() {

  const rm = inputRM.value.trim();

  if (!rm) return;

  try {

    const resposta = await fetch(
      `http://192.168.1.3:3000/emprestimos/${rm}`
    );

    if (!resposta.ok) {
      throw new Error();
    }

    const dados = await resposta.json();

    inputAluno.value = dados.aluno;
    inputLivro.value = dados.livro;

  } catch (erro) {
    alert("Empréstimo não encontrado para este RM.");
    inputAluno.value = "";
    inputLivro.value = "";
  }

}

formBaixa.addEventListener("submit", async (e) => {
  e.preventDefault();

  const rm = inputRM.value.trim();

  if (!rm) {
    alert("Informe o RM.");
    return;
  }

  try {

    const resposta = await fetch(
      `http://192.168.1.3:3000/emprestimos/baixa/${rm}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          dataDevolucao: document.getElementById("dataDevolucao").value
        })
      }
    );

    if (!resposta.ok) {
      throw new Error();
    }

    alert("Baixa realizada com sucesso!");
    formBaixa.reset();

  } catch (erro) {
    alert("Erro ao realizar a baixa.");
  }

});