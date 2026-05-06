function fetchData() {
  fetch("https://6834fb1acd78db2058bff0e6.mockapi.io/api/Pets")
    .then((response) => response.json())
    .then((data) => {
      let body = document.querySelector("body");
      let main = document.createElement("div");
      main.classList.add("main");
      localStorage.setItem("data", JSON.stringify(data));
      data.map((item) => {
        let div = document.createElement("div");
        div.innerHTML += `
          <div class="card" style="width: 18rem;">
            <img src="${item.foto}" class="card-img-top" alt="...">
            <div id="vazio">
            </div>
            <div id="titulo"> 
              <div id="bt1"><i class="fa-solid fa-trash" id="trash"></i>
              </div>
              <div id="nome1" onclick="confirmDeleteItem(${item.id}, '${item.name}')">Remover	<i class="fa-solid fa-trash"></i>
              </div>
              <div id="bt2"><i class="fa-solid fa-pen" id="pen"></i>
              </div>
              <div id="nome2" onclick="renderFormEdit(${item.id})">Editar <i class="fa-solid fa-pen" ></i>
              </div>
            </div>
            <div class="card-body">
              <div class="titleHeader">
                <h5 class="card-title" >${item.name}</h5>
              </div>                            
              <p class="card-text"><strong>Raça:</strong> ${item.raca}</p>
              <p class="card-text"><strong>Sexo:</strong> ${item.sexo}</p>
              <p class="card-text"><strong>Idade:</strong> ${item.idade}</p>
              <p class="card-text"><strong>Cor:</strong> ${item.cor}</p>
              <a href="#" class="btn btn-primary">Adotar ${item.name}</a>
            </div>
          </div>
          `;
        body.appendChild(main);
        main.appendChild(div);
      });
    });
}
fetchData();

function deleteItem(id) {
  fetch(`https://6834fb1acd78db2058bff0e6.mockapi.io/api/Pets/${id}`, {
    method: "DELETE"
  })
  .then((response) => {
    if (response.ok) {
      console.log("Item deletado com sucesso!");
      location.reload();
    } else {
      console.log("Erro ao deletar o item!");
    }
  });
}

function confirmDeleteItem(id, nome) {
  let body = document.querySelector("body");
  let div = document.createElement("div");
  div.classList.add("modal-overlay");
  div.innerHTML = `
  <div class="modal-confirm">
      <div class="modal-header">
        <h5 class="modal-title">Excluir <strong>${nome}</strong>?</h5>
      </div><br>
      <div>
        <p>Tem certeza que deseja excluir?<br>Todos os dados de <strong>${nome}</strong> serão perdidos.</p>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-delete" data-bs-dismiss="modal" onclick="deleteItem(${id})">Excluir</button>
        <button type="button" class="btn btn-primary" onclick="removeForm()">Fechar</button>
      </div>
  </div>

`;
  body.appendChild(div);
}

function renderForm() {
  let body = document.querySelector("body");
  let div = document.createElement("div");
  div.classList.add("modal-overlay");
  div.innerHTML = `
      <div id="createModal" class="modal-content">
        <form>
          <div class="form-group">
              <label><strong>Nome:</strong></label>
              <input type="text" class="form-control" id="inputName" placeholder="Digite o nome do animal">
          </div>
          <div class="form-group">
              <label><strong>Raça:</strong></label>
              <input type="text" class="form-control" id="inputRaca" placeholder="Digite a raça do animal ">
          </div>
          <div class="form-group">
              <label><strong>Sexo:</strong></label>
              <input type="text" class="form-control" id="inputSexo" placeholder="Digite o sexo do animal">
          </div>
          <div class="form-group">
              <label><strong>Idade:</strong></label>
              <input type="text" class="form-control" id="inputIdade" placeholder="Digite a idade do animal">
          </div>
          <div class="form-group">
              <label><strong>Cor:</strong></label>
              <input type="text" class="form-control" id="inputCor" placeholder="Digite a cor do animal">
          </div>
          <div class="form-group">
              <label><strong>Foto:</strong></label>
              <input type="text" class="form-control" id="inputImagem" placeholder="Digite a URL da imagem do animal">
          </div>
          <button onclick="createData()" type="button" class="btn btn-enviar">Enviar</button>
          <button onclick="removeForm()" type="button" class="btn btn-fechar">Fechar</button>
        </form>
      </div>
    `;
  body.appendChild(div);
}

function removeForm() {
  let body = document.querySelector("body");
  let div = document.querySelector(".modal-overlay");
  body.removeChild(div);
}
function createData() {
  let name = document.querySelector("#inputName").value;
  let raca = document.querySelector("#inputRaca").value;
  let sexo = document.querySelector("#inputSexo").value;
  let idade = document.querySelector("#inputIdade").value;
  let cor = document.querySelector("#inputCor").value;
  let foto = document.querySelector("#inputImagem").value;

  fetch("https://6834fb1acd78db2058bff0e6.mockapi.io/api/Pets", 
    {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name,
      foto,
      raca,
      sexo,
      idade,
      cor,
    }),
  }).then((response) => {
    if (response.ok) {
      console.log("Postado com sucesso!");
      location.reload();
    } else {
      console.log("Erro ao postar!");
    }
  });
}

function renderFormEdit(id) {
  let body = document.querySelector("body");
  let div = document.createElement("div");
  let data = JSON.parse(localStorage.getItem("data"));
  let item = data.find((item) => item.id == id);
  div.classList.add("modal-overlay");
  div.innerHTML = `
      <div id="createModal" class="modal-content">
        <form>
          <div class="form-group">
              <label><strong>Nome:</strong></label>
              <input type="text" class="form-control" id="inputName" placeholder="Digite o nome do animal" value="${item.name}">
          </div>
          <div class="form-group">
              <label><strong>Raça:</strong></label>
              <input type="text" class="form-control" id="inputRaca" placeholder="Digite a raça do animal" value="${item.raca}">
          </div>
          <div class="form-group">
              <label><strong>Sexo:</strong></label>
              <input type="text" class="form-control" id="inputSexo" placeholder="Digite o sexo do animal" value="${item.sexo}">
          </div>
          <div class="form-group">
              <label><strong>Idade:</strong></label>
              <input type="text" class="form-control" id="inputIdade" placeholder="Digite a idade do animal" value="${item.idade}">
          </div>
          <div class="form-group">
              <label><strong>Cor:</strong></label>
              <input type="text" class="form-control" id="inputCor" placeholder="Digite a cor do animal" value="${item.cor}">
          </div>
          <div class="form-group">
              <label><strong>Foto:</strong></label>
              <input type="text" class="form-control" id="inputImagem" placeholder="Digite a URL da imagem do animal" value="${item.foto}">
          </div>
          <button onclick="updateFormData(${item.id})" type="button" class="btn btn-enviar">Enviar</button>
          <button onclick="removeForm()" type="button" class="btn btn-fechar">Fechar</button>
        </form>
      </div>
    `;
  body.appendChild(div);

}

function updateFormData(id) {
  let name = document.querySelector("#inputName").value;
  let raca = document.querySelector("#inputRaca").value;
  let sexo = document.querySelector("#inputSexo").value;
  let idade = document.querySelector("#inputIdade").value;
  let cor = document.querySelector("#inputCor").value;
  let foto = document.querySelector("#inputImagem").value;

  fetch(`https://6834fb1acd78db2058bff0e6.mockapi.io/api/Pets/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      foto,
      raca,
      sexo,
      idade,
      cor,
    }),
  }).then((response) => {
    if (response.ok) {
      console.log("Atualizado com sucesso!");
      location.reload();
    } else {
      console.log("Erro ao atualizar!");
    }
  });
}