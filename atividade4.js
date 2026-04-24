const input = document.getElementById("inputItem");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");

botao.addEventListener("click", function () {
  const texto = input.value.trim();

  if (texto !== "") {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;

    span.addEventListener("click", function () {
      span.classList.toggle("concluido");
    });

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";

    btnRemover.addEventListener("click", function () {
      li.remove();
    });

    li.appendChild(span);
    li.appendChild(document.createTextNode(" "));
    li.appendChild(btnRemover);

    lista.appendChild(li);

    input.value = "";
    input.focus();
  }
});