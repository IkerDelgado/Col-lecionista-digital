import { ref } from "vue";
// useApi will be auto-imported by Nuxt

export const useSearch = () => {
  const { get } = useApi(); // Correctly call useApi to get the 'get' function

  const query = ref("");
  const results = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const search = async () => {
    loading.value = true;
    error.value = null;

    try {
      const response = await get("/anime", { // Use the 'get' function
        params: { q: query.value },
      });
      if (response.data && response.data.data) {
        results.value = response.data.data;
      } else {
        results.value = [];
      }
    } catch (e) {
      console.error("Error al buscar:", e);
      error.value = "No se pudieron obtener los resultados. Inténtalo de nuevo más tarde.";
    }

    loading.value = false;
  };

  return { query, results, loading, error, search };
};