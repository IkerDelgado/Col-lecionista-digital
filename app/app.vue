<script setup>
// 'onMounted' and 'useFavoritesStore' are auto-imported by Nuxt
onMounted(() => {
  const favoritesStore = useFavoritesStore();
  favoritesStore.loadFavorites();
});
</script>

<template>
  <header class="app-header">
    <TheNavbar />
  </header>

  <main class="app-main">
    <NuxtPage />
  </main>
</template>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000; /* Ensures the navbar stays on top of other content */
}

.app-main {
  padding-top: 60px; /* Height of the navbar */
  padding-left: 2rem;
  padding-right: 2rem;
}
</style>