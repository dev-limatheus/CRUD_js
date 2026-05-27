var selectedRow = null

function adicionar(){
    var formDados = lerDados();
    if(selectedRow == null)
        inserirRegistro(formDados)
        else
        atualizarDados(formDados)
    resetForm();
    console.log()
}

function lerDados(){
    var formDados = {};
    formDados["nome"] = document.getElementById('nome').value;
    formDados["idade"] = document.getElementById('idade').value;
    formDados["estado"] = document.getElementById('estado').value;
    formDados["cidade"] = document.getElementById('cidade').value;
    return formDados;

}

function inserirRegistro(dados){
    var table = document.getElementById('lista').getElementsByTagName('tbody')[0];
    var novaLinha = table.insertRow(table.length);
    cell1 = novaLinha.insertCell(0)
    cell1.innerHTML = dados.nome;

    cell2 = novaLinha.insertCell(1)
    cell2.innerHTML = dados.idade;

    cell3 = novaLinha.insertCell(2)
    cell3.innerHTML = dados.estado;

    cell4 = novaLinha.insertCell(3)
    cell4.innerHTML = dados.cidade;

    cell4 = novaLinha.insertCell(4);
    cell4.innerHTML = `<a onClick = "onEdit(this)">Editar -</a>
                        <a onClick = "onDelete(this)"> Deletar</a>`;

}

function resetForm(){
    document.getElementById('nome').value = "";
    document.getElementById('idade').value = "";
    document.getElementById('estado').value = "";
    document.getElementById('cidade').value = "";
    selectedRow = null
}

function onEdit(td){
    selectedRow = td.parentElement.parentElement;
    document.getElementById('nome').value = selectedRow.cells[0].innerHTML;
    document.getElementById('idade').value = selectedRow.cells[1].innerHTML;
    document.getElementById('estado').value = selectedRow.cells[2].innerHTML;
    document.getElementById('cidade').value = selectedRow.cells[3].innerHTML;

}

function atualizarDados(formDados){
    selectedRow.cells[0].innerHTML = formDados.nome;
    selectedRow.cells[1].innerHTML = formDados.idade;
    selectedRow.cells[2].innerHTML = formDados.estado;
    selectedRow.cells[3].innerHTML = formDados.cidade;
    
}

function onDelete(td){
    row = td.parentElement.parentElement;
    document.getElementById('lista').deleteRow(row.rowIndex);
    resetForm();
}