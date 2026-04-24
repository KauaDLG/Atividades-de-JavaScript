const input = document.getElementById("inputItem");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");

botao.addEventListener("click", function () {
  const texto = input.value.trim();

  if (texto !== "") {
    
    const li = document.createElement("li");

    li.textContent = texto;

    lista.appendChild(li);

    input.value = "";
    input.focus();
  }
});