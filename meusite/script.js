document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contatoForm');
  if (form) {
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      const nome = document.getElementById('nome').value;
      const email = document.getElementById('email').value;
      const mensagem = document.getElementById('mensagem').value;

      const resposta = document.getElementById('respostaForm');
      resposta.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada.`;

      form.reset(); 
    });
  }
});
