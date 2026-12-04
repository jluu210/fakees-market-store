const API_BASE_URL = "https://fakestoreapi.com";

export function getProducts() {
  return fetch(`${API_BASE_URL}/products`).then((response) => {
    if (!response.ok) {
      throw new Error("Could not load products.");
    }

    return response.json();
  });
}

export function getCategories() {
  return fetch(`${API_BASE_URL}/products/categories`).then((response) => {
    if (!response.ok) {
      throw new Error("Could not load categories.");
    }

    return response.json();
  });
}

export function getProductsByCategory(category) {
  return fetch(
    `${API_BASE_URL}/products/category/${encodeURIComponent(category)}`
  ).then((response) => {
    if (!response.ok) {
      throw new Error("Could not load products for this category.");
    }

    return response.json();
  });
}

export async function getBestSellers() {
  const response = await fetch(`${API_BASE_URL}/products`);

  if (!response.ok) {
    throw new Error("Could not load best sellers.");
  }

  const products = await response.json();
  const highlyRated = products.filter((product) => product.rating?.rate > 4);

  // Shuffle the eligible products in place.
  for (let i = highlyRated.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [highlyRated[i], highlyRated[j]] = [highlyRated[j], highlyRated[i]];
  }

  return highlyRated.slice(0, 4);
}

export function getProductById(id) {
  return fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`).then(
    (response) => {
      if (!response.ok) {
        throw new Error("Could not load product.");
      }

      return response.json();
    }
  );
}
