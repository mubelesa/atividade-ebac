function calcularIMC() {
      const peso = parseFloat(document.getElementById('peso').value);
      const altura = parseFloat(document.getElementById('altura').value);
      const resultadoIMC = document.getElementById('resultadoIMC');
      const classificacaoIMC = document.getElementById('classificacaoIMC');
      
      if (!peso || !altura || altura <= 0) {
        resultadoIMC.textContent = 'Por favor, preencha ambos os campos corretamente.';
        classificacaoIMC.textContent = '';
        return;
      }

      const imc = peso / (altura * altura);
      resultadoIMC.textContent = `Seu IMC é: ${imc.toFixed(2)}`;

      const limites = [18.5, 24.9, 29.9, 34.9, 39.9, Infinity];
      const classificacoes = [
        'Abaixo do peso',
        'Peso normal',
        'Sobrepeso',
        'Obesidade grau 1',
        'Obesidade grau 2',
        'Obesidade grau 3 ou mórbida'
      ];

      // encontra o índice do primeiro limite que o imc é menor ou igual
      const idx = limites.findIndex(limite => imc <= limite);

      classificacaoIMC.textContent = `Classificação: ${classificacoes[idx]}`;
    }