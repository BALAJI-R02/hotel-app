import { useState } from 'react';

function SearchFilter({ onApply }) {
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice)) {
      setError('Min price should be less than max price');
      return;
    }
    setError('');
    onApply({ search, minPrice, maxPrice });
  };

  const handleReset = () => {
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setError('');
    onApply({ search: '', minPrice: '', maxPrice: '' });
  };

  return (
    <form className="filters" onSubmit={handleSubmit}>
      <label>Search by title</label>
      <input type="text" placeholder="Hotel name" value={search} onChange={(e) => setSearch(e.target.value)} />

      <label>Price range</label>
      <div className="price-row">
        <input type="number" min="0" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
        <input type="number" min="0" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
      </div>
      {error && <p className="error">{error}</p>}

      <button type="submit" className="btn btn-primary">Apply</button>
      <button type="button" className="btn btn-outline" onClick={handleReset}>Reset</button>
    </form>
  );
}

export default SearchFilter;
