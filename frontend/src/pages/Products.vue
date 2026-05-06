<template>
  <main class="products-page">
    <section class="catalog-hero">
      <h1>Catalogue de figurines</h1>
      <p>Découvrez toutes nos figurines manga disponibles</p>
    </section>

    <section class="catalog-layout">
      <aside class="filters">
        <h2>Filtres</h2>

        <div class="filter-group">
          <h3>Univers</h3>
          <label><input type="checkbox" /> Dragon Ball</label>
          <label><input type="checkbox" /> One Piece</label>
          <label><input type="checkbox" /> Naruto</label>
          <label><input type="checkbox" /> Demon Slayer</label>
          <label><input type="checkbox" /> Jujutsu Kaisen</label>
        </div>

        <div class="filter-group">
          <h3>Prix</h3>
          <p>10 € — 200 €</p>
          <input type="range" min="10" max="200" />
        </div>

        <button class="reset-btn">Réinitialiser</button>
      </aside>

      <section class="products-content">
        <div class="products-top">
          <p>Découvrez toutes nos figurines</p>

          <select>
            <option>Populaires</option>
            <option>Prix croissant</option>
            <option>Prix décroissant</option>
          </select>
        </div>

        <div class="products-grid">
          <article
            v-for="product in products"
            :key="product.id"
            class="product-card"
          >
            <div class="product-image">
              <img :src="product.image" :alt="product.nom" />
              <button class="favorite">♡</button>
            </div>

            <div class="product-info">
              <h3>{{ product.nom }}</h3>
              <p class="price">{{ product.prix }} €</p>

              <div class="actions">
                <button class="details-btn">Voir le produit</button>
                <button class="cart-btn">🛒</button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </section>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue"

const products = ref([])

const fetchProducts = async () => {
  try {
    const res = await fetch("http://localhost:3000/produits")
    products.value = await res.json()
  } catch (error) {
    console.error("Erreur chargement produits :", error)
  }
}

onMounted(fetchProducts)
</script>

<style scoped>
.products-page {
  min-height: 100vh;
  background: #f7f7f7;
  color: #111;
}

.catalog-hero {
  padding: 70px 70px;
  color: white;
  background:
    linear-gradient(rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0.78)),
    url("/images/catalog-banner.jpg") center/cover;
}

.catalog-hero h1 {
  font-size: 46px;
  margin-bottom: 12px;
}

.catalog-hero p {
  color: #ddd;
}

.catalog-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 35px;
  padding: 50px 70px;
}

.filters {
  background: white;
  padding: 25px;
  border-radius: 22px;
  height: fit-content;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
}

.filters h2 {
  margin-bottom: 25px;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 28px;
}

.filter-group h3 {
  margin-bottom: 8px;
}

.filter-group label {
  color: #444;
  font-size: 14px;
}

.filter-group input[type="range"] {
  accent-color: #e50914;
}

.reset-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 12px;
  background: #e50914;
  color: white;
  font-weight: 700;
  cursor: pointer;
}

.products-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 35px;
}

.products-top select {
  padding: 12px 18px;
  border-radius: 12px;
  border: 1px solid #ddd;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.product-card {
  background: white;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.08);
  transition: 0.3s;
}

.product-card:hover {
  transform: translateY(-6px);
}

.product-image {
  position: relative;
  height: 260px;
  background: #111;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.favorite {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  background: white;
  color: #e50914;
  font-size: 22px;
  cursor: pointer;
}

.product-info {
  padding: 18px;
}

.product-info h3 {
  font-size: 17px;
  margin-bottom: 8px;
}

.price {
  color: #e50914;
  font-weight: 800;
  margin-bottom: 16px;
}

.actions {
  display: grid;
  grid-template-columns: 1fr 45px;
  gap: 12px;
}

.details-btn,
.cart-btn {
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 700;
}

.details-btn {
  background: #111;
  color: white;
  padding: 12px;
}

.cart-btn {
  background: #f2f2f2;
}

.details-btn:hover {
  background: #e50914;
}

@media (max-width: 900px) {
  .catalog-layout {
    grid-template-columns: 1fr;
    padding: 30px 20px;
  }

  .products-grid {
    grid-template-columns: 1fr;
  }

  .catalog-hero {
    padding: 45px 25px;
  }

  .catalog-hero h1 {
    font-size: 34px;
  }
}
</style>