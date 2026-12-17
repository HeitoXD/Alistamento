
function old() {
    let anohoje = new Date().getFullYear()
    let nascimento = document.getElementById("pergunta2").value
    let [ano, mes, dia] = nascimento.split("-")
    let idade = (anohoje - ano)
    return idade
}

function sorteio() {
    let sorteio = Math.random() < 0.5
    return sorteio
}

function execucao() {
    let idade = old()
    let selecionado = document.getElementById("pergunta3").value
    let nome = document.getElementById("pergunta1").value
    let trabalho = sorteio()

    if (idade < 0 || idade > 149) {
        alert(`Como que voçê tem ${idade} anos?`)
    } else if (idade >= 18) {
        if (selecionado == "sim") {
            alert(`O ${nome} não pode entrar no exército pelo motivo de ser estudante.`)
        } else if (selecionado == "emp") {
            if (trabalho == true) {
                alert(`O ${nome} não pode entrar no exército pelo motivo de ter um emprego.`)
            } else {
                alert(`O ${nome} teve seu alistamento bem sucedido. Emprego não atrapalha seu rendiemnto.`)
            }
        } else if (selecionado == "nada") {
            alert(`O ${nome} teve seu alistamento bem sucedido. Vai aprender a fazer algo na vida agora.`)
        } else {
            alert(`O ${nome} teve seu alistamento bem sucedido.`)
        }
    } else if (idade < 18) {
        if (selecionado == "sim") {
            alert(`O ${nome} não pode entrar no exercito pelo motivo de ser menor de idade e por ser estudante.`)
        } else if (selecionado == "emp") {
            alert(`O ${nome} não pode entrar no exercito pelo motivo de ser menor de idade e ter um emprego.`)
        } else {
            alert(`O ${nome} não pode entrar no exército pelo motivo de ser menor de idade.`)
        }
    } else {
        alert("Erro no alistamento.")
    }
}