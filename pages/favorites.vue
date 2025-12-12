<script setup>
// Imports are not needed, Nuxt auto-imports them
const favoritesStore = useFavoritesStore()
</script>

<template>
  <div>
    <h1>My Favorites</h1>
    <div v-if="favoritesStore.favorites.length > 0" class="favorites-grid">
      <ItemCard
        v-for="item in favoritesStore.favorites"
        :key="item.id"
        :item="item"
      />
    </div>
    <div v-else>
      <p>You haven't added any favorites yet. Start searching and add some!</p>
    </div>
  </div>
</template>

<style scoped>
.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
</style>
