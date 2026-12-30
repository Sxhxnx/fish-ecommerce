async function request(path = '', options) {
  let response;
  try {
    response = await fetch(`/api/products${path}`, options);
  } catch {
    throw new Error('Cannot reach the server. Check that it is running and try again.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message || 'The server could not complete the request. Please try again.');
  if (data === null) throw new Error('The server returned an invalid response. Please try again.');
  return data;
}
export const productApi = {
  list: () => request('', { cache: 'no-store' }),
  create: product => request('', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product) }),
  update: (id, product) => request(`/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product) }),
  remove: id => request(`/${id}`, { method: 'DELETE' })
};
