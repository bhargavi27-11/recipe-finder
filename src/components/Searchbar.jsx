import "./Searchbar.css";

function SearchBar({ search, setSearch, searchRecipe }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={searchRecipe}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;