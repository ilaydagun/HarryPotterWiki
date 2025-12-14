
const BASE_URL = "https://api.potterdb.com/v1";

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`API Hatası: ${res.status} - ${errorText || "Bilinmeyen Ağ Hatası!"}`);
  }
  return res.json();
}

function buildQuery(page, filter, sort) {
  let query = `?page[number]=${page}&page[size]=24`;
  
  if (filter && filter.trim() !== "") { 
    const searchTerms = filter.trim().split(/\s+/); 
    
    searchTerms.forEach(term => {
        if (term) {
            query += `&filter[name_cont]=${encodeURIComponent(term)}`;
        }
    });
  }
  
  if (sort) {
    query += `&sort=${encodeURIComponent(sort)}`;
  }
  return query;
}


export async function getCharacters(page = 1, filter, sort) {
  const query = buildQuery(page, filter, sort);
  return fetchJson(`${BASE_URL}/characters${query}`);
}
export async function getBooks(page = 1, filter, sort) {
  const query = buildQuery(page, filter, sort);
  return fetchJson(`${BASE_URL}/books${query}`);
}
export async function getMovies(page = 1, filter, sort) {
  const query = buildQuery(page, filter, sort);
  return fetchJson(`${BASE_URL}/movies${query}`);
}
export async function getSpells(page = 1, filter, sort) {
  const query = buildQuery(page, filter, sort);
  return fetchJson(`${BASE_URL}/spells${query}`);
}
export async function getPotions(page = 1, filter, sort) {
  const query = buildQuery(page, filter, sort);
  return fetchJson(`${BASE_URL}/potions${query}`);
}

export async function getCharacterById(id) {
  return fetchJson(`${BASE_URL}/characters/${id}`);
}
export async function getBookById(id) {
  return fetchJson(`${BASE_URL}/books/${id}`);
}
export async function getMovieById(id) {
  return fetchJson(`${BASE_URL}/movies/${id}`);
}
export async function getSpellById(id) {
  return fetchJson(`${BASE_URL}/spells/${id}`);
}
export async function getPotionById(id) {
  return fetchJson(`${BASE_URL}/potions/${id}`);
}