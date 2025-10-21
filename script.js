function tabuada() {
    var num = document.getElementById('num').value;
    var resposta = document.getElementById('resposta');
    resposta.innerHTML = ''; // Limpa a resposta anterior

    if (num === '') {
        resposta.innerHTML = 'Por favor, insira um número.';
        return;
    }

    num = Number(num);
    for (var i = 1; i <= 10; i++) {
        resposta.innerHTML += `${num} x ${i} = ${num * i}<br>`;
    }
}