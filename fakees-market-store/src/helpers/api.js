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
