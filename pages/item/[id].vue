<script setup>
// Get the route and the api composable
const route = useRoute();
const { get } = useApi();

// Get the item ID from the route parameters
const itemId = route.params.id;

// Fetch the data for the specific item using useAsyncData for SSR
const { data: item, pending, error } = await useAsyncData(
  `item-${itemId}`, // Unique key for this fetch
  () => get(`/anime/${itemId}`), // API call function
  {
    // The API returns data inside a 'data' property
    transform: (response) => response.data
  }
);

// Set page title
useHead({
  title: () => item.value?.title || 'Item Detail'
});
</script>

<template>
  <div class="item-detail-page">
    <!-- Loading state -->
    <div v-if="pending" class="loading-state">
      <p>Loading...</p>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="error-state">
      <p>Sorry, something went wrong while fetching the item.</p>
      <pre>{{ error.message }}</pre>
    </div>

    <!-- Content -->
    <article v-else-if="item" class="item-content">
      <h1 class="item-title">{{ item.title }}</h1>
      <div class="content-wrapper">
        <div class="item-image">
          <img :src="item.images.jpg.large_image_url" :alt="`Image of ${item.title}`" />
        </div>
        <div class="item-details">
          <p><strong>Score:</strong> {{ item.score || 'N/A' }}</p>
          <p><strong>Year:</strong> {{ item.year || 'N/A' }}</p>
          <p><strong>Synopsis:</strong></p>
          <p class="synopsis">{{ item.synopsis || 'No synopsis available.' }}</p>
        </div>
      </div>
    </article>

     <!-- No item found -->
    <div v-else class="not-found">
      <p>Item not found.</p>
    </div>
  </div>
</template>

<style scoped>
.item-detail-page {
  max-width: 960px;
  margin: 2rem auto;
  padding: 1rem;
}

.loading-state, .error-state, .not-found {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
}

.item-content {
  display: flex;
  flex-direction: column;
}

.item-title {
  margin-bottom: 1.5rem;
  text-align: center;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
}

.item-image img {
  width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.item-details {
  line-height: 1.6;
}

.synopsis {
  white-space: pre-wrap; /* preserves whitespace and newlines */
  text-align: justify;
}

@media (max-width: 768px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .item-image {
    text-align: center;
  }
  .item-image img {
    max-width: 300px;
  }
}
</style>
