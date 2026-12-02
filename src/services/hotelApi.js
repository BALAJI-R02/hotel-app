import seed from '../data/seed';

// no backend, so hotels are kept in localStorage
const KEY = 'hotels';

const delay = () => new Promise((r) => setTimeout(r, 300));

function getAll() {
  const saved = localStorage.getItem(KEY);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(KEY, JSON.stringify(seed));
  return seed;
}

function saveAll(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    throw new Error('Storage full, please use a smaller image');
  }
}

export async function getHotels({ search, minPrice, maxPrice, offset, limit }) {
  await delay();
  let list = getAll();

  if (search) {
    list = list.filter((h) => h.title.toLowerCase().includes(search.toLowerCase()));
  }
  if (minPrice !== '') list = list.filter((h) => h.price >= Number(minPrice));
  if (maxPrice !== '') list = list.filter((h) => h.price <= Number(maxPrice));

  list = [...list].sort((a, b) => b.id - a.id);
  return { data: list.slice(offset, offset + limit), total: list.length };
}

export async function getHotel(id) {
  await delay();
  const hotel = getAll().find((h) => h.id === Number(id));
  if (!hotel) throw new Error('Hotel not found');
  return hotel;
}

export async function createHotel(values) {
  await delay();
  const list = getAll();
  const id = list.length ? Math.max(...list.map((h) => h.id)) + 1 : 1;
  const hotel = { ...values, id };
  saveAll([...list, hotel]);
  return hotel;
}

export async function updateHotel(id, values) {
  await delay();
  const list = getAll().map((h) => (h.id === Number(id) ? { ...h, ...values } : h));
  saveAll(list);
  return list.find((h) => h.id === Number(id));
}

export async function deleteHotel(id) {
  await delay();
  saveAll(getAll().filter((h) => h.id !== Number(id)));
}
