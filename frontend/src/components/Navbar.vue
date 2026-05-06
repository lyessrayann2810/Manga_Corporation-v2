<template>
  <nav class="navbar">

    <!-- Logo -->
    <div class="logo-container">
      <img src="/images/logo.jpg" alt="logo" class="logo" />
      <h2>Manga Corporation</h2>
    </div>

    <!-- Menu -->
    <ul class="nav-links">
      <li><RouterLink to="/">Accueil</RouterLink></li>
      <li><RouterLink to="/produits">Produits</RouterLink></li>
      <li><RouterLink to="/panier">Panier</RouterLink></li>
      <li><RouterLink to="/connexion">Connexion</RouterLink></li>
      <li><RouterLink to="/admin">Admin</RouterLink></li>
    </ul>

    <!-- Recherche -->
    <input type="text" placeholder="Rechercher" class="search" />

  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #222;
  color: white;
  padding: 15px 40px;
}

/* Logo */
.logo-container {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  width: 45px;
  height: 45px;
  object-fit: cover;
  border-radius: 8px;
}

/* Liens */
.nav-links {
  display: flex;
  gap: 30px;
  list-style: none;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-weight: 600;
}

.nav-links a:hover {
  color: #e50914;
}

/* Barre recherche */
.search {
  padding: 8px 14px;
  border-radius: 20px;
  border: none;
}
</style>