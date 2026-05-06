<template>
  <main class="cart-page">
    <section class="cart-header">
      <span>Mon panier</span>
      <h1>Votre panier</h1>
      <p>Retrouvez ici les produits que vous souhaitez acheter.</p>
    </section>

    <section class="cart-layout">
      <div class="cart-items">
        <article class="cart-card">
          <img src="/images/figurine naruto 1.jpg" alt="Figurine Naruto" />

          <div class="cart-info">
            <h2>Figurine Naruto Uzumaki</h2>
            <p class="price">29.99 €</p>

            <div class="quantity">
              <button>-</button>
              <span>1</span>
              <button>+</button>
            </div>

            <button class="delete-btn">Supprimer</button>
          </div>
        </article>
      </div>

      <aside class="summary-card">
        <h2>Résumé de la commande</h2>

        <div class="summary-line">
          <span>Sous-total</span>
          <strong>29.99 €</strong>
        </div>

        <div class="summary-line">
          <span>Livraison</span>
          <strong>5.99 €</strong>
        </div>

        <div class="divider"></div>

        <div class="summary-line total">
          <span>Total</span>
          <strong>35.98 €</strong>
        </div>

        <button class="checkout-btn">Passer au paiement</button>
      </aside>
    </section>
  </main>
</template>

<style scoped>
.cart-page {
  min-height: 100vh;
  background: #f7f7f7;
  padding: 55px 70px;
  color: #111;
}

.cart-header {
  margin-bottom: 40px;
}

.cart-header span {
  display: inline-block;
  background: #111;
  color: white;
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 800;
  text-transform: uppercase;
  margin-bottom: 18px;
}

.cart-header h1 {
  font-size: 42px;
  margin-bottom: 10px;
}

.cart-header p {
  color: #555;
}

.cart-layout {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 45px;
  align-items: start;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.cart-card {
  background: white;
  border-radius: 26px;
  padding: 22px;
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 25px;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.08);
}

.cart-card img {
  width: 190px;
  height: 190px;
  object-fit: cover;
  border-radius: 20px;
}

.cart-info h2 {
  font-size: 22px;
  margin-bottom: 12px;
}

.price {
  color: #e50914;
  font-weight: 900;
  font-size: 20px;
  margin-bottom: 22px;
}

.quantity {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 22px;
}

.quantity button {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 10px;
  background: #111;
  color: white;
  font-size: 18px;
  cursor: pointer;
}

.quantity span {
  font-weight: 800;
}

.delete-btn {
  background: transparent;
  border: none;
  color: #e50914;
  font-weight: 800;
  cursor: pointer;
}

.summary-card {
  background: white;
  border-radius: 28px;
  padding: 35px;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 25px;
}

.summary-card h2 {
  font-size: 24px;
  margin-bottom: 35px;
  text-align: center;
}

.summary-line {
  display: flex;
  justify-content: space-between;
  margin-bottom: 22px;
  color: #444;
}

.summary-line strong {
  color: #111;
}

.divider {
  height: 1px;
  background: #ddd;
  margin: 25px 0;
}

.total {
  font-size: 20px;
  font-weight: 900;
}

.checkout-btn {
  width: 100%;
  margin-top: 25px;
  padding: 16px;
  border: none;
  border-radius: 14px;
  background: #e50914;
  color: white;
  font-weight: 900;
  cursor: pointer;
}

.checkout-btn:hover {
  background: #ff1f2d;
}

@media (max-width: 900px) {
  .cart-page {
    padding: 30px 20px;
  }

  .cart-layout {
    grid-template-columns: 1fr;
  }

  .cart-card {
    grid-template-columns: 1fr;
  }

  .cart-card img {
    width: 100%;
    height: 300px;
  }
}
</style>