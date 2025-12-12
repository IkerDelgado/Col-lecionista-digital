import { defineStore } from "pinia";

export const useFavoritesStore = defineStore("favorites", {
  state: () => ({
    favorites: [], // Start with an empty array
  }),

  getters: {
    isFavorite: (state) => (itemId) => {
      return state.favorites.some((item) => item.mal_id === itemId);
    },
  },

  actions: {
    // Action to load favorites from localStorage on the client side
    loadFavorites() {
      if (process.client) {
        this.favorites = JSON.parse(localStorage.getItem("favorites")) || [];
      }
    },

    toggleFavorite(item) {
      if (!process.client) return; // Guard against running on server

      if (this.isFavorite(item.mal_id)) {
        this.favorites = this.favorites.filter(
          (favorite) => favorite.mal_id !== item.mal_id
        );
      } else {
        this.favorites.push(item);
      }
      localStorage.setItem("favorites", JSON.stringify(this.favorites));
    },
  },
});