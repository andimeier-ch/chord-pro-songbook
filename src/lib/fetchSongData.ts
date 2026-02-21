export default async function fetchSongData(
  endpoint: string = '/',
  accept: string = 'application/json',
) {
  const baseURL = import.meta.env.VITE_CHORD_PRO_BASE_URL;

  const result = await fetch(`${baseURL}${endpoint}`, {
    headers: {
      Accept: accept,
    },
  });

  const contentType = result.headers.get('content-type');

  if (contentType?.includes('application/json')) {
    return result.json();
  }

  if (contentType?.includes('text/')) {
    return result.text();
  }

  return result.blob();
}
