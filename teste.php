<?php


session_start();

// Verificar se o usuário está logado
if (!isset($_SESSION['email'])) {
    // Se o usuário não estiver logado, redirecione para a página de login
    header("Location: login.php");
    exit();
}

// Obter o e-mail do usuário da sessão
$emailUsuario = $_SESSION['email'];
?>

<!DOCTYPE html>
<html lang=

<!DOCTYPE html>
<html lang=
"pt-br">
<head>
    <!-- Seu cabeçalho HTML aqui -->
</head>
<body>
  
    

    <div class="welcome-message">
        <p>Olá, <?php echo $emailUsuario; ?>!</p>
    </div>

    <!-- Outros elementos da página -->

</body>
</html>