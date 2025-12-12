<script setup>
// import { useFavoritesStore } from '../stores/favoritesStore' // Not needed in Nuxt

defineProps({
  item: {
    type: Object,
    required: true
  }
})

const favoritesStore = useFavoritesStore()
</script>

<template>
  <div class="item-card">
    <button
      @click.stop="favoritesStore.toggleFavorite(item)"
      :class="['favorite-btn', { 'is-favorite': favoritesStore.isFavorite(item.mal_id) }]"
    >
      ❤️
    </button>
    <div class="card-image-container">
      <img
        v-if="item.images?.jpg?.image_url"
        :src="item.images.jpg.image_url"
        :alt="item.title"
        class="card-image"
      />
      <div v-else class="no-image">
        <span>No Image Available</span>
      </div>
    </div>
    <div class="card-content">
      <h3 class="card-title">{{ item.title }}</h3>
    </div>
  </div>
</template>

<style scoped>
:root {
  --card-bg: #ffffff;
  --card-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  --card-shadow-hover: 0 8px 16px rgba(0, 0, 0, 0.2);
  --card-border-radius: 12px;
  --font-color: #333;
  --placeholder-bg: #f0f2f5;
  --placeholder-color: #a0a0a0;
  --favorite-color: #dc143c; /* Crimson */
}

.item-card {
  background-color: var(--card-bg);
  border-radius: var(--card-border-radius);
  box-shadow: var(--card-shadow);
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative; /* Needed for absolute positioning of the button */
}

.item-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--card-shadow-hover);
}

.favorite-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 255, 255, 0.8);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1.5rem;
  color: #e0e0e0;
  transition: color 0.2s ease, transform 0.2s ease;
  z-index: 10;
}

.favorite-btn:hover {
  transform: scale(1.1);
}

.favorite-btn.is-favorite {
  color: var(--favorite-color);
}

.card-image-container {
  position: relative;
  width: 100%;
  padding-top: 140%; /* Aspect ratio 10:14, common for posters */
  background-color: var(--placeholder-bg);
}

.card-image,
.no-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.no-image {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--placeholder-color);
  font-weight: 500;
  text-align: center;
}

.card-content {
  padding: 16px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 70px; /* Give some minimum height for content area */
}

.card-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--font-color);
  text-align: center;
  /* Clamp text to 2 lines */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>