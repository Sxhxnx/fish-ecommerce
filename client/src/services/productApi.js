async function request(path = '', options) {
  const response = await fetch(`/api/products${path}`, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed. Please try again.');
  return data;
}
export const productApi = {
  list: () => request('', { cache: 'no-store' }),
  create: product => request('', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product) }),
  update: (id, product) => request(`/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product) }),
  remove: id => request(`/${id}`, { method: 'DELETE' })
};
