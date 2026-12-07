//this is created to test the API

import { getProducts, getCategories, getBestSellers } from "./api.js";

try {
  const products = await getProducts();
  // const categories = await getCategories();
  // const bestsellers = await getBestSellers();

  // console.log("Products:", products.length, products[0]);
  // console.log("Categories:", categories);
  // console.log("BestSellers:", bestsellers);
  console.log("Products:", products);
} catch (error) {
  console.error("Fetch test failed:", error.message);
}
