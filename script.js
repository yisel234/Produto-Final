document.addEventListener('DOMContentLoaded', () => {
  // Controle do tamanho da fonte
  const btnAumentar = document.getElementById('btn-aumentar');
  const btnDiminuir = document.getElementById('btn-diminuir');
  const btnContraste = document.getElementById('btn-contraste');
  
  let tamanhoFonteAtual = 100; // Porcentagem
  const PASSO_FONTE = 10;
  const TAMANHO_MAX = 150;
  const TAMANHO_MIN = 80;

  btnAumentar.addEventListener('click', () => {
    if (tamanhoFonteAtual < TAMANHO_MAX) {
      tamanhoFonteAtual += PASSO_FONTE;
      document.body.style.fontSize = `${tamanhoFonteAtual}%`;
    }
  });

  btnDiminuir.addEventListener('click', () => {
    if (tamanhoFonteAtual > TAMANHO_MIN) {
      tamanhoFonteAtual -= PASSO_FONTE;
      document.body.style.fontSize = `${tamanhoFonteAtual}%`;
    }
  });

  // Controle de Alto Contraste
  btnContraste.addEventListener('click', () => {
    document.body.classList.toggle('alto-contraste');
    
    // Atualização do estado do atributo ARIA para leitores de tela
    const estaAtivo = document.body.classList.contains('alto-contraste');
    btnContraste.setAttribute('aria-pressed', estaAtivo ? 'true' : 'false');
  });
});
