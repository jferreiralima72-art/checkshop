// ================= LOGIN =================

function login() {
  let usuario = document.getElementById("usuario").value;
  let senha = document.getElementById("senha").value;

  const usuarios = [
    { user: "Joao", pass: "123" },
    { user: "Emerson", pass: "456" },
    { user: "adm", pass: "123"}
  ];

  let encontrado = usuarios.find(
    u => u.user === usuario && u.pass === senha
  );

  if (encontrado) {
    localStorage.setItem("usuarioLogado", usuario);

    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";

    carregarLista();
    ativarEnter();
  } else {
    alert("Usuário ou senha incorretos!");
  }
}

// ================= AUTO LOGIN =================

window.onload = function () {
  let usuario = localStorage.getItem("usuarioLogado");

  if (usuario) {
    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";

    carregarLista();
    ativarEnter();
  }
};

// ================= LOGOUT =================

function logout() {
  localStorage.removeItem("usuarioLogado");

  document.getElementById("app").style.display = "none";
  document.getElementById("login").style.display = "block";
}

// ================= ADICIONAR PRODUTO =================

function adicionarProduto() {
  let nome = document.getElementById("produto").value;

  if (!nome) return;

  let lista = JSON.parse(localStorage.getItem("lista")) || [];

  lista.push({
    nome: nome,
    marcado: false,
    valor: 0
  });

  localStorage.setItem("lista", JSON.stringify(lista));

  document.getElementById("produto").value = "";

  carregarLista();
}

// ================= CARREGAR LISTA =================

function carregarLista() {
  let lista = JSON.parse(localStorage.getItem("lista")) || [];
  let ul = document.getElementById("lista");

  ul.innerHTML = "";

  let total = 0;

  lista.forEach((item, index) => {
    let li = document.createElement("li");

    // CHECKBOX
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.marcado;

    checkbox.onchange = () => {
      lista[index].marcado = checkbox.checked;
      salvar(lista);
    };

    // NOME
    let span = document.createElement("span");
    span.innerText = item.nome;

    // VALOR
    let inputValor = document.createElement("input");
    inputValor.type = "number";
    inputValor.placeholder = "R$";
    inputValor.value = item.valor;

    inputValor.onchange = () => {
      lista[index].valor = parseFloat(inputValor.value) || 0;
      salvar(lista);
    };

    // ESTILO (marcado)
    if (item.marcado) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    // BOTÃO EXCLUIR
    let btnExcluir = document.createElement("button");
    btnExcluir.innerText = "❌";

    btnExcluir.onclick = () => {
      if (confirm("Deseja excluir este item?")) {
        lista.splice(index, 1);
        salvar(lista);
      }
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(inputValor);
    li.appendChild(btnExcluir);

    ul.appendChild(li);

    total += item.valor;
  });

  document.getElementById("total").innerText = total.toFixed(2);
}

// ================= SALVAR =================

function salvar(lista) {
  localStorage.setItem("lista", JSON.stringify(lista));
  carregarLista();
}

// ================= LIMPAR LISTA =================

function limparLista() {
  if (confirm("Tem certeza que deseja apagar toda a lista?")) {
    localStorage.removeItem("lista");
    carregarLista();
  }
}

// ================= ENTER =================

function ativarEnter() {
  let input = document.getElementById("produto");

  if (input) {
    input.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        adicionarProduto();
      }
    });
  }
}