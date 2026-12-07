const categories = [
  { value: "electronics", label: "Electronics" },
  { value: "women's clothing", label: "Women's clothing" },
  { value: "men's clothing", label: "Men's clothing" },
  { value: "jewelery", label: "Jewelry" },
];

export default function ProductSorting({
  selectedCategories,
  onCategoriesChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
}) {
  function toggleCategory(category) {
    const isSelected = selectedCategories.includes(category);

    onCategoriesChange(
      isSelected
        ? selectedCategories.filter((item) => item !== category)
        : [...selectedCategories, category]
    );
  }

  return (
    <aside className="side-left">
      <fieldset className="category-filter">
        <legend>Categories</legend>

        <ul className="category-list">
          {categories.map((category) => (
            <li key={category.value}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.value)}
                  onChange={() => toggleCategory(category.value)}
                />
                {category.label}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <label className="sort-by-dropdown">
        Sort by
        <select
          value={sortBy}
          onChange={(event) => onSortByChange(event.target.value)}
        >
          <option value="id">ID</option>
          <option value="title">Title</option>
          <option value="price">Price</option>
          <option value="category">Category</option>
        </select>
      </label>

      <label className="order-by-dropdown">
        Order
        <select
          value={sortOrder}
          onChange={(event) => onSortOrderChange(event.target.value)}
        >
          <option value="ascending">Ascending</option>
          <option value="descending">Descending</option>
        </select>
      </label>
    </aside>
  );
}
