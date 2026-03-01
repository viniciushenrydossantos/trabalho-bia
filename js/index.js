const formLivro = document.getElementById("formLivro");

formLivro.addEventListener("submit", async (e) => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const autor  = document.getElementById("autor").value.trim();
  const aluno  = document.getElementById("aluno").value.trim();
  const rm     = document.getElementById("Rm").value.trim();
  const ano    = document.getElementById("Ano").value;
  const status = document.getElementById("status").value;

  if (!titulo || !autor || !ano || !status) {
    alert("Preencha os campos obrigatórios.");
    return;
  }

  const dados = {
    titulo,
    autor,
    aluno,
    rm,
    ano,
    status
  };

  try {
    const resposta = await fetch("http://192.168.1.3:3000/livros", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(dados)
    });

    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar livro");
    }

    alert("Livro cadastrado com sucesso!");
    formLivro.reset();

  } catch (erro) {
    console.error(erro);
    alert("Erro ao cadastrar o livro.");
  }
});