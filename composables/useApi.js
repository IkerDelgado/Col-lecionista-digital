// This composable will be auto-imported by Nuxt
export const useApi = () => {
  const config = useRuntimeConfig();
  const base = config.public.apiBase;

  // Use $fetch for universal data fetching
  const get = (endpoint) => $fetch(endpoint, { baseURL: base });

  return { get };
};