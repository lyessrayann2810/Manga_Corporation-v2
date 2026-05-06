<template>
  <main class="tracking-page">
    <section class="tracking-header">
      <span>Suivi de commande</span>
      <h1>Suivre ma commande</h1>
      <p>Consultez l’état d’avancement de votre livraison.</p>
    </section>

    <section class="tracking-card">
      <div class="order-info">
        <div>
          <h2>Commande #1030120268</h2>
          <p>Figurine Naruto Uzumaki</p>
        </div>

        <strong>Livraison estimée : 11 mars 2026</strong>
      </div>

      <div class="timeline">
        <div class="step done">
          <span></span>
          <div>
            <h3>Commande confirmée</h3>
            <p>Votre commande a bien été enregistrée.</p>
          </div>
        </div>

        <div class="step done">
          <span></span>
          <div>
            <h3>Préparation</h3>
            <p>Votre colis est en préparation.</p>
          </div>
        </div>

        <div class="step active">
          <span></span>
          <div>
            <h3>Expédition</h3>
            <p>Votre colis est en cours d’expédition.</p>
          </div>
        </div>

        <div class="step">
          <span></span>
          <div>
            <h3>Livraison</h3>
            <p>Votre colis sera bientôt livré.</p>
          </div>
        </div>
      </div>

      <button>Actualiser le suivi</button>
    </section>
  </main>
</template>

<style scoped>
.tracking-page {
  min-height: 100vh;
  background: #f7f7f7;
  padding: 55px 70px;
  color: #111;
}

.tracking-header {
  margin-bottom: 40px;
}

.tracking-header span {
  display: inline-block;
  background: #111;
  color: white;
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 800;
  text-transform: uppercase;
  margin-bottom: 18px;
}

.tracking-header h1 {
  font-size: 42px;
  margin-bottom: 10px;
}

.tracking-header p {
  color: #555;
}

.tracking-card {
  max-width: 850px;
  margin: auto;
  background: white;
  border-radius: 28px;
  padding: 40px;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.08);
}

.order-info {
  display: flex;
  justify-content: space-between;
  gap: 25px;
  padding-bottom: 25px;
  border-bottom: 1px solid #eee;
  margin-bottom: 35px;
}

.order-info h2 {
  font-size: 24px;
}

.order-info p {
  color: #666;
  margin-top: 6px;
}

.order-info strong {
  color: #e50914;
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 28px;
  margin-bottom: 35px;
}

.step {
  display: grid;
  grid-template-columns: 38px 1fr;
  gap: 18px;
  position: relative;
}

.step span {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #ddd;
  margin-top: 4px;
}

.step.done span,
.step.active span {
  background: #e50914;
}

.step.active h3 {
  color: #e50914;
}

.step h3 {
  margin-bottom: 6px;
}

.step p {
  color: #555;
}

.tracking-card button {
  width: 100%;
  padding: 16px;
  border: none;
  border-radius: 14px;
  background: #e50914;
  color: white;
  font-weight: 900;
  cursor: pointer;
}

@media (max-width: 900px) {
  .tracking-page {
    padding: 30px 20px;
  }

  .order-info {
    flex-direction: column;
  }

  .tracking-header h1 {
    font-size: 32px;
  }
}
</style>