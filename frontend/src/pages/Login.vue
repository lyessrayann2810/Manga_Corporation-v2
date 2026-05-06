<template>
  <main class="login-page">
    <div class="login-container">

      <!-- Logo -->
      <img src="/images/logo.jpg" alt="logo" class="logo" />

      <h1>Connexion</h1>
      <p>Accédez à votre compte Manga Corporation</p>

      <!-- Formulaire -->
      <form class="login-form">
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Mot de passe" />

        <button type="submit">Se connecter</button>
      </form>

      <p class="register">
        Pas encore de compte ?
        <span>Créer un compte</span>
      </p>

    </div>
  </main>
</template>

<script setup>
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #111, #1a1a1a);
}

.login-container {
  background: white;
  padding: 45px;
  border-radius: 25px;
  width: 400px;
  text-align: center;
  box-shadow: 0 25px 60px rgba(0,0,0,0.3);
}

.logo {
  width: 120px;
  margin-bottom: 20px;
}

h1 {
  margin-bottom: 10px;
}

p {
  color: #666;
  margin-bottom: 25px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.login-form input {
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #ddd;
  font-size: 14px;
}

.login-form input:focus {
  outline: none;
  border-color: #e50914;
}

.login-form button {
  background: #e50914;
  color: white;
  padding: 14px;
  border: none;
  border-radius: 12px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.login-form button:hover {
  background: #b20710;
}

.register {
  margin-top: 20px;
}

.register span {
  color: #e50914;
  font-weight: bold;
  cursor: pointer;
}
</style>