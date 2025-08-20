function login(event) {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const senha = document.getElementById('senha').value;

  if (email === 'mortis@game.com' && senha === 'criaturadastrevas') {
    window.location.href = 'html/produtos.html';
  } else {
    alert('"mortis@game.com" + "criaturadastrevas"');
  }
}
