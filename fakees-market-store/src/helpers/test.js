import { getProducts, getCategories } from "./api.js";

try {
  const products = await getProducts();
  const categories = await getCategories();

  console.log("Products:", products.length, products[0]);
  console.log("Categories:", categories);
} catch (error) {
  console.error("Fetch test failed:", error.message);
}
