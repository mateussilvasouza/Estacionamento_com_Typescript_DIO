interface Veiculo {
  nome: string;
  placa: string;
  entrada: Date | string;
}

(function () {
  const $ = (query: string): HTMLInputElement | null =>
    document.querySelector(query);

  function patio() {
    function read(): Veiculo[] {
      return <Veiculo[]>localStorage.patio
        ? JSON.parse(localStorage.patio)
        : [];
    }
    function add(veiculo: Veiculo, save?: boolean) {
      const patio = $("#patio");
      const row = document.createElement("tr");
      const nome = document.createElement("td");
      const placa = document.createElement("td");
      const entrada = document.createElement("td");
      const actions = document.createElement("td");
      const deleteButton = document.createElement("button");
      deleteButton.innerHTML = "X";
      deleteButton.className = "delete";
      deleteButton.dataset.placa = `${veiculo.placa}`;
      deleteButton.addEventListener("click", function () {
        remove(this.dataset.placa!);
      });
      actions.appendChild(deleteButton);
      nome.innerText = veiculo.nome;
      placa.innerText = veiculo.placa;
      entrada.innerText = veiculo.entrada.toString();

      row.appendChild(nome);
      row.appendChild(placa);
      row.appendChild(entrada);
      row.appendChild(actions);
      patio?.appendChild(row);

      if (save) salvar([...read(), veiculo]);
    }

    function calcTempo(mil: number) {
      const min = Math.floor(mil / 6000);
      const sec = Math.floor((mil % 6000) / 1000);

      return `${min}m e ${sec}s`;
    }

    function remove(placa: string) {
      const veiculo = read().find((veiculo) => veiculo.placa === placa);
      const tempo = calcTempo(
        new Date().getTime() - new Date(veiculo?.entrada!).getTime(),
      );

      if (
        !confirm(
          `O veiculo ${veiculo?.nome} permaneceu ${tempo}. Deseja encerrar?`,
        )
      )
        return;

      salvar(read().filter((v) => v.placa !== veiculo?.placa));
      render();
    }

    function salvar(veiculo: Veiculo[]) {
      localStorage.setItem("patio", JSON.stringify(veiculo));
    }

    function render() {
      const patio = read();
      $("#patio")!.innerHTML = "";

      if (patio.length) {
        patio.forEach((veiculo) => add(veiculo, false));
      }
    }

    return { add, remove, salvar, render, read };
  }

  patio().render();

  $("#cadastrar")?.addEventListener("click", () => {
    console.log("clicou");
    const nome = $("#nome")?.value;
    const placa = $("#placa")?.value;
    console.log(nome);
    console.log(placa);
    if (!nome || !placa) {
      alert("Os campos nome e placa são obrigatórios");
      return;
    }

    patio().add({ nome, placa, entrada: new Date().toISOString() }, true);
  });
})();
