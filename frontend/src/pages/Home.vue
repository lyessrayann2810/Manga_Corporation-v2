<template>
  <main class="home-page">
    <section class="hero">
      <div class="hero-content">
        <span class="badge">Collection manga premium</span>

        <h1>Collectionne les figurines de tes héros préférés</h1>

        <p>
          Découvre une sélection de figurines manga modernes, rares et stylées,
          pensées pour les vrais passionnés.
        </p>

        <div class="hero-actions">
          <RouterLink to="/produits" class="primary-btn">Voir le catalogue</RouterLink>
          <RouterLink to="/panier" class="secondary-btn">Voir le panier</RouterLink>
        </div>
      </div>

      <div class="hero-visual">
        <div class="circle"></div>
        <img src="/images/figurine naruto 1.jpg" alt="Figurine manga" />
      </div>
    </section>

    <section class="features">
      <div class="feature-card">
        <h3>Livraison rapide</h3>
        <p>Recevez vos figurines rapidement et en sécurité.</p>
      </div>

      <div class="feature-card">
        <h3>Produits officiels</h3>
        <p>Une sélection fiable pour enrichir votre collection.</p>
      </div>

      <div class="feature-card">
        <h3>Paiement sécurisé</h3>
        <p>Une expérience d’achat simple et rassurante.</p>
      </div>
    </section>

    <section class="popular">
      <div class="section-title">
        <span>Populaires</span>
        <h2>Figurines tendances</h2>
      </div>

      <div class="popular-grid">
        <article class="product-card">
          <img src="/images/figurine naruto 1.jpg" alt="Naruto" />
          <h3>Figurine Naruto</h3>
          <p>29.99 €</p>
        </article>

        <article class="product-card">
          <img src="/images/figurine satoru gojo 1.jpg" alt="Gojo" />
          <h3>Figurine Gojo</h3>
          <p>27.99 €</p>
        </article>

        <article class="product-card">
          <img src="/images/figurine luffy gear 5 1.jpg" alt="Luffy" />
          <h3>Figurine Luffy</h3>
          <p>28.99 €</p>
        </article>
      </div>
    </section>

    <section class="cta">
      <h2>Prêt à compléter ta collection ?</h2>
      <p>Explore notre catalogue et trouve ta prochaine figurine manga.</p>
      <RouterLink to="/produits">Découvrir les produits</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
  background: #f7f7f7;
  color: #111;
}

.hero {
  min-height: 720px;
  padding: 80px 70px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 60px;
  background:
    radial-gradient(circle at 85% 20%, rgba(229, 9, 20, 0.35), transparent 30%),
    linear-gradient(135deg, #0d0d0f, #1d1d24);
  color: white;
  overflow: hidden;
}

.badge {
  display: inline-block;
  padding: 10px 18px;
  border-radius: 999px;
  background: rgba(229, 9, 20, 0.15);
  color: #ff4d55;
  border: 1px solid rgba(229, 9, 20, 0.35);
  font-weight: 800;
  margin-bottom: 25px;
}

.hero h1 {
  font-size: 64px;
  line-height: 1.05;
  margin-bottom: 25px;
}

.hero p {
  max-width: 540px;
  color: #d0d0d0;
  font-size: 18px;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-top: 35px;
}

.primary-btn,
.secondary-btn,
.cta a {
  text-decoration: none;
  font-weight: 900;
  border-radius: 14px;
  padding: 15px 28px;
}

.primary-btn,
.cta a {
  background: #e50914;
  color: white;
}

.secondary-btn {
  color: white;
  border: 1px solid #555;
}

.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
}

.hero-visual img {
  width: 420px;
  height: 540px;
  object-fit: cover;
  border-radius: 32px;
  position: relative;
  z-index: 2;
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.55);
}

.circle {
  position: absolute;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: linear-gradient(135deg, #e50914, #ff626a);
  filter: blur(2px);
  opacity: 0.75;
}

.features {
  padding: 55px 70px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  margin-top: -45px;
  position: relative;
  z-index: 5;
}

.feature-card {
  background: white;
  padding: 30px;
  border-radius: 24px;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.08);
}

.feature-card h3 {
  margin-bottom: 10px;
}

.feature-card p {
  color: #555;
  line-height: 1.6;
}

.popular {
  padding: 60px 70px;
}

.section-title {
  text-align: center;
  margin-bottom: 40px;
}

.section-title span {
  color: #e50914;
  font-weight: 900;
}

.section-title h2 {
  font-size: 38px;
  margin-top: 8px;
}

.popular-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.product-card {
  background: white;
  border-radius: 24px;
  padding: 22px;
  text-align: center;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.08);
  transition: 0.3s;
}

.product-card:hover {
  transform: translateY(-8px);
}

.product-card img {
  width: 100%;
  height: 280px;
  object-fit: cover;
  border-radius: 20px;
  margin-bottom: 18px;
}

.product-card h3 {
  margin-bottom: 8px;
}

.product-card p {
  color: #e50914;
  font-weight: 900;
}

.cta {
  margin: 40px 70px 70px;
  padding: 60px;
  border-radius: 30px;
  text-align: center;
  color: white;
  background:
    radial-gradient(circle at top right, rgba(229, 9, 20, 0.4), transparent 35%),
    linear-gradient(135deg, #111, #262630);
}

.cta h2 {
  font-size: 38px;
  margin-bottom: 12px;
}

.cta p {
  color: #ddd;
  margin-bottom: 30px;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 50px 25px;
  }

  .hero h1 {
    font-size: 40px;
  }

  .hero-visual img {
    width: 100%;
    height: 420px;
  }

  .features,
  .popular-grid {
    grid-template-columns: 1fr;
  }

  .features,
  .popular {
    padding: 35px 20px;
  }

  .cta {
    margin: 30px 20px;
    padding: 35px 20px;
  }
}
</style>