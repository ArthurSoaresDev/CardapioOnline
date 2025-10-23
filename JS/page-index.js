function validateLogin() {
  var username = document.getElementById('username').value;
  var password = document.getElementById('password').value;

  // Verificar se o nome de usuário e a senha correspondem a algum critério (pode ser mais complexo)
  if (username === 'admin' && password === 'senha123') {
    alert('Login bem-sucedido!');

    window.location.href = 'home.html';
    // Aqui você pode redirecionar para outra página ou executar outras ações após o login
  } else {
    alert('Nome de usuário ou senha incorretos. Tente novamente.');
  }
}

function loginAsAdmin() {
  // Preencher automaticamente o nome de usuário e senha com credenciais de administrador
  window.location.href = 'admin.html';

}