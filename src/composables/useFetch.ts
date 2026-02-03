import { ref } from 'vue';

export function useFetch<T>() {
  const data = ref<T | null>(null);
  const isLoading = ref(false);
  const error = ref<Error | null>(null);

  async function execute(fetcher: () => Promise<T>) {
    isLoading.value = true;
    error.value = null;

    try {
      data.value = await fetcher();
    } catch (e) {
      error.value = e as Error;
      console.error('Fetch error:', e);
    } finally {
      isLoading.value = false;
    }
  }

  return {
    data,
    isLoading,
    error,
    execute,
  };
}
