function somar() {
    // Pega os valores dos inputs
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);

    // Soma os números
    let soma = numero1 + numero2;

    // Exibe o resultado na tela
    document.getElementById("resultado").innerHTML = "Resultado: " + soma;
}