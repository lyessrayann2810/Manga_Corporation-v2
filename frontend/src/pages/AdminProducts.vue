<template>
  <main class="admin-page">
    <h1>Admin - Produits</h1>

    <form @submit.prevent="addProduct" class="form">
      <input v-model="form.nom" placeholder="Nom" />
      <input v-model="form.prix" placeholder="Prix" type="number" />
      <input v-model="form.image" placeholder="Image (URL)" />
      <input type="file" @change="uploadImage" accept="image/*" />

      <button>{{ editingId ? "Modifier" : "Ajouter" }}</button>
    </form>

    <div class="products">
      <div v-for="product in products" :key="product.id" class="card">
        <img :src="product.image" />

        <h3>{{ product.nom }}</h3>
        <p>{{ product.prix }} €</p>

        <button @click="editProduct(product)">Modifier</button>
        <button @click="deleteProduct(product.id)">Supprimer</button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue"

const products = ref([])
const editingId = ref(null)

const form = ref({
  nom: "",
  prix: "",
  image: ""
})

const API = "http://localhost:3000/produits"

const fetchProducts = async () => {
  const res = await fetch(API)
  products.value = await res.json()
}

onMounted(fetchProducts)

const addProduct = async () => {
  if (editingId.value) {
    await fetch(`${API}/${editingId.value}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form.value)
    })

    editingId.value = null
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form.value)
    })
  }

  form.value = { nom: "", prix: "", image: "" }
  fetchProducts()
}

const editProduct = (product) => {
  editingId.value = product.id

  form.value = {
    nom: product.nom,
    prix: product.prix,
    image: product.image
  }
}

const deleteProduct = async (id) => {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  })

  fetchProducts()
}

const uploadImage = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  const formData = new FormData()
  formData.append("image", file)

  const res = await fetch("http://localhost:3000/produits/upload", {
    method: "POST",
    body: formData
  })

  const data = await res.json()
  form.value.image = data.imageUrl
}
</script>

<style scoped>
.admin-page {
  padding: 40px;
}

.form {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}

.form input {
  padding: 10px;
}

.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.card {
  border: 1px solid #ddd;
  padding: 10px;
}

.card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

button {
  margin-right: 8px;
  cursor: pointer;
}
</style>