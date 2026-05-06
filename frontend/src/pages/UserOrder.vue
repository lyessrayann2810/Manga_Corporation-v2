<template>
  <main class="order-page">
    <section class="order-header">
      <span>Mes commandes</span>
      <h1>Merci pour votre commande</h1>
      <p>Retrouvez le résumé de votre achat et le suivi de livraison.</p>
    </section>

    <section class="order-layout">
      <article class="order-card">
        <div class="order-product">
          <img src="/images/figurine naruto 1.jpg" alt="Naruto" />

          <div>
            <h2>Figurine Naruto Uzumaki</h2>
            <p>1 article · Manga Corporation</p>
          </div>
        </div>

        <div class="success-box">
          <h3>Commande passée</h3>
          <p>Commande passée le mercredi 4 mars</p>
        </div>

        <div class="order-number">
          <span>Numéro de commande</span>
          <strong>1030120268</strong>
        </div>

        <div class="actions">
          <button class="primary">Afficher le récapitulatif</button>
          <button class="secondary">Afficher l’article</button>
        </div>
      </article>

      <article class="delivery-card">
        <h2>Livraison estimée :</h2>
        <h3>lundi 9 mars 2026 - mercredi 11 mars 2026</h3>

        <p>
          Bonjour, merci pour votre commande chez Manga Corporation.
          Nous vous informerons par e-mail dès qu’elle sera expédiée.
        </p>

        <button>Voir ma commande</button>
      </article>
    </section>
  </main>
</template>

<style scoped>
.order-page {
  min-height: 100vh;
  background: #f7f7f7;
  padding: 55px 70px;
  color: #111;
}

.order-header {
  margin-bottom: 35px;
}

.order-header span {
  display: inline-block;
  background: #111;
  color: white;
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 800;
  text-transform: uppercase;
  margin-bottom: 18px;
}

.order-header h1 {
  font-size: 42px;
  margin-bottom: 10px;
}

.order-header p {
  color: #555;
}

.order-layout {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.order-card,
.delivery-card {
  background: white;
  border-radius: 26px;
  padding: 32px;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.08);
}

.order-product {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 28px;
}

.order-product img {
  width: 95px;
  height: 95px;
  object-fit: cover;
  border-radius: 18px;
}

.order-product h2 {
  font-size: 20px;
  margin-bottom: 6px;
}

.order-product p {
  color: #666;
}

.success-box {
  background: rgba(229, 9, 20, 0.08);
  border: 1px solid rgba(229, 9, 20, 0.2);
  border-radius: 18px;
  padding: 22px;
  margin-bottom: 24px;
  text-align: center;
}

.success-box h3 {
  color: #e50914;
  font-size: 26px;
  margin-bottom: 10px;
}

.success-box p {
  color: #555;
}

.order-number {
  display: flex;
  justify-content: space-between;
  background: #f3f3f3;
  padding: 18px;
  border-radius: 16px;
  margin-bottom: 25px;
}

.order-number span {
  color: #555;
}

.order-number strong {
  color: #111;
}

.actions {
  display: flex;
  gap: 16px;
}

.actions button,
.delivery-card button {
  border: none;
  border-radius: 14px;
  padding: 14px 22px;
  font-weight: 800;
  cursor: pointer;
}

.primary {
  background: #e50914;
  color: white;
}

.secondary {
  background: #111;
  color: white;
}

.delivery-card {
  background: linear-gradient(135deg, #1a1a1a, #333);
  color: white;
}

.delivery-card h2 {
  font-size: 22px;
  margin-bottom: 5px;
}

.delivery-card h3 {
  font-size: 24px;
  margin-bottom: 24px;
}

.delivery-card p {
  color: #ddd;
  line-height: 1.7;
  margin-bottom: 28px;
}

.delivery-card button {
  background: white;
  color: #111;
}

@media (max-width: 900px) {
  .order-page {
    padding: 30px 20px;
  }

  .order-header h1 {
    font-size: 32px;
  }

  .order-product,
  .actions,
  .order-number {
    flex-direction: column;
  }

  .actions button {
    width: 100%;
  }
}
</style>