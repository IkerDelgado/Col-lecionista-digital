<script setup>
// Imports are not needed, Nuxt auto-imports them
const { query, results, loading, error, search } = useSearch();
const searchPerformed = ref(false); // To know if a search has been done

const performSearch = async () => {
  searchPerformed.value = true;
  if (!query.value.trim()) {
    results.value = [];
    return;
  }
  await search();
};
</script>

<template>
  <div class="search-page">
    <div class="search-container">
      <h1 class="title">Busca tu Anime Favorito</h1>
      <p class="subtitle">Explora un universo de historias</p>
      <form @submit.prevent="performSearch" class="search-form">
        <input
          v-model="query"
          type="text"
          placeholder="Ej: Naruto, One Piece, Jujutsu Kaisen..."
          class="search-input"
        />
        <button type="submit" class="search-button">Buscar</button>
      </form>
    </div>

    <div v-if="loading" class="status-message loading">Cargando...</div>

    <div v-if="error" class="status-message error-message">{{ error }}</div>

    <div v-if="results && results.length > 0" class="results-grid">
      <ItemCard v-for="anime in results" :key="anime.mal_id" :item="anime" />
    </div>

    <div
      v-if="
        !loading && results && results.length === 0 && searchPerformed && query
      "
      class="status-message no-results"
    >
      <p>No se encontraron resultados para "{{ query }}".</p>
    </div>
  </div>
</template>

<style scoped>
.search-page {
  padding: 2rem;
}

.search-container {
  text-align: center;
  margin-bottom: 3rem;
}

.title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 1.2rem;
  color: #6c757d;
  margin-bottom: 2rem;
}

.search-form {
  display: flex;
  max-width: 600px;
  margin: 0 auto;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border-radius: 50px;
  overflow: hidden;
}

.search-input {
  flex-grow: 1;
  border: none;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  outline: none;
}

.search-button {
  border: none;
  background-color: #3498db;
  color: white;
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.search-button:hover {
  background-color: #2980b9;
}

.status-message {
  text-align: center;
  margin-top: 4rem;
  font-size: 1.2em;
}

.error-message {
  color: #e74c3c;
  background-color: #fbeeee;
  padding: 1rem;
  border-radius: 8px;
  max-width: 600px;
  margin: 4rem auto;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

/* --- Responsive Design --- */

/* For tablets */
@media (max-width: 1200px) {
  .results-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* For smaller tablets */
@media (max-width: 768px) {
  .results-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .title {
    font-size: 2rem;
  }
  .search-page {
    padding: 1rem;
  }
}

/* For mobile phones */
@media (max-width: 480px) {
  .results-grid {
    grid-template-columns: repeat(1, 1fr);
  }
  .search-form {
    flex-direction: column;
    border-radius: 20px;
  }
  .search-input {
    border-radius: 20px 20px 0 0;
  }
  .search-button {
    border-radius: 0 0 20px 20px;
  }
}
</style>
