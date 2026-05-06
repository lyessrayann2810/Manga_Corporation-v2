<template>
  <main class="detail-page">
    <section class="detail-hero">
      <div class="image-card">
        <img src="/images/figurine naruto 1.jpg" alt="Figurine Naruto Uzumaki" />
      </div>

      <div class="info-card">
        <span class="badge">Produit populaire</span>

        <h1>Figurine Naruto Uzumaki</h1>

        <p class="price">29.99 €</p>

        <p class="description">
          Figurine détaillée du personnage Naruto en mode ermite,
          issue de l’anime Naruto.
        </p>

        <div class="actions">
          <button>Ajouter au panier</button>
          <span>En stock</span>
        </div>
      </div>
    </section>

    <section class="details-box">
      <h2>Description</h2>
      <p>
        Figurine de collection représentant Naruto Uzumaki en mode ermite.
        Produit idéal pour les fans de manga et les collectionneurs.
      </p>
    </section>
  </main>
</template>

<style scoped>
.detail-page {
  min-height: 100vh;
  background: #f7f7f7;
  padding: 60px 70px;
  color: #111;
}

.detail-hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 55px;
  align-items: center;
}

.image-card {
  background: white;
  border-radius: 28px;
  padding: 18px;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.1);
}

.image-card img {
  width: 100%;
  height: 520px;
  object-fit: cover;
  border-radius: 22px;
}

.info-card {
  background: white;
  border-radius: 28px;
  padding: 45px;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.1);
  border: 1px solid #eee;
}

.badge {
  display: inline-block;
  background: rgba(229, 9, 20, 0.1);
  color: #e50914;
  padding: 8px 16px;
  border-radius: 999px;
  font-weight: 700;
  margin-bottom: 20px;
}

.info-card h1 {
  font-size: 42px;
  margin-bottom: 20px;
}

.price {
  color: #e50914;
  font-size: 28px;
  font-weight: 900;
  margin-bottom: 25px;
}

.description {
  color: #555;
  line-height: 1.7;
  margin-bottom: 30px;
}

.actions {
  display: flex;
  align-items: center;
  gap: 18px;
}

.actions button {
  background: #e50914;
  color: white;
  border: none;
  border-radius: 14px;
  padding: 15px 28px;
  font-weight: 800;
  cursor: pointer;
}

.actions button:hover {
  background: #ff1f2d;
}

.actions span {
  color: #1f9d55;
  font-weight: 700;
}

.details-box {
  margin-top: 50px;
  background: white;
  padding: 35px;
  border-radius: 24px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
}

.details-box h2 {
  margin-bottom: 12px;
}

.details-box p {
  color: #555;
  line-height: 1.7;
}

@media (max-width: 900px) {
  .detail-page {
    padding: 30px 20px;
  }

  .detail-hero {
    grid-template-columns: 1fr;
  }

  .image-card img {
    height: 360px;
  }

  .info-card h1 {
    font-size: 30px;
  }
}
</style>