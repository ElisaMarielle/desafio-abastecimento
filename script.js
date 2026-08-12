function cadastrar(){
    let data = document.getElementById('data').value
    let combustivel = document.getElementById('combustivel').value
    let quilometragem = document.getElementById('quilometragem').value
    let litros = document.getElementById('litros').value
    let valor = document.getElementById('valor').value

    let item = {
        'data':data,
        'combustivel':combustivel,
        'litros':Number(litros),
        'valor':Number(valor),
        'quilometragem':parseFloat(quilometragem)
    }

    let lista = localStorage.getItem('itens')
    if(lista == null){
        lista = []
    }else{
        lista = JSON.parse(lista)
    }

    lista.push(item)
    localStorage.setItem('itens', JSON.stringify(lista))
}

function limpar(){
    localStorage.removeItem('itens')
}

function listar(){
    let lista = localStorage.getItem('itens')
    lista = JSON.parse(lista)

    let tbody = document.querySelector('tbody')

    tbody.innerHTML = "";

    lista.forEach((item, indice) => {
        let linha = document.createElement('tr')
        let tdData = document.createElement('td')
        let tdComb = document.createElement('td')
        let tdLitros = document.createElement('td')
        let tdValor = document.createElement('td')
        let tdMetragem = document.createElement('td')
        let tdCustoMedio = document.createElement('td')
        let tdConsumoMedio = document.createElement('td')
        let tdExcluir = document.createElement('td')
        let btExcluir = document.createElement('button')

        btExcluir.innerHTML = "Excluir"
        btExcluir.addEventListener('click', () => {excluirItem(indice)})
        tdExcluir.appendChild(btExcluir)

        let custo = item.valor / item.litros;
        let consumo = item.quilometragem / item.litros;
    

        tdData.innerHTML = item.data
        tdComb.innerHTML = item.combustivel
        tdLitros.innerHTML = item.litros
        tdValor.innerHTML = item.valor
        tdMetragem.innerHTML = item.quilometragem
        tdConsumoMedio.innerHTML = consumo.toFixed(2) + " Km/L"
        tdCustoMedio.innerHTML = "R$ " + custo.toFixed(2)
        linha.appendChild(tdData)
        linha.appendChild(tdComb)
        linha.appendChild(tdLitros)
        linha.appendChild(tdValor)
        linha.appendChild(tdMetragem)
        linha.appendChild(tdCustoMedio)
        linha.appendChild(tdConsumoMedio)
        linha.appendChild(tdExcluir)

        tbody.appendChild(linha)
    });
}

function excluirItem(indice){
    let lista = localStorage.getItem('itens')

    lista = JSON.parse(lista)
    lista.splice(indice, 1)

    localStorage.setItem('itens', JSON.stringify(lista));
    listar()
}