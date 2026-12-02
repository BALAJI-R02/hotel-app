import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import { fetchHotels, removeHotel } from '../store/hotelSlice';
import HotelCard from '../components/HotelCard';
import SearchFilter from '../components/SearchFilter';
import Pagination from '../components/Pagination';

const LIMIT = 5;

function HotelList() {
  const dispatch = useDispatch();
  const { list, total, loading, error } = useSelector((state) => state.hotels);

  const [filters, setFilters] = useState({ search: '', minPrice: '', maxPrice: '' });
  const [page, setPage] = useState(1);

  const loadHotels = () => {
    dispatch(fetchHotels({ ...filters, offset: (page - 1) * LIMIT, limit: LIMIT }));
  };

  useEffect(() => {
    loadHotels();
  }, [filters, page]);

  const handleApply = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleDelete = (hotel) => {
    if (!window.confirm('Delete ' + hotel.title + '?')) return;

    dispatch(removeHotel(hotel.id)).then(() => {
      // last item of the page deleted, go to previous page
      if (list.length === 1 && page > 1) setPage(page - 1);
      else loadHotels();
    });
  };

  return (
    <div>
      <Helmet>
        <title>Hotels</title>
        <meta name="description" content="Search hotels by title and filter by price" />
      </Helmet>

      <h1>Hotels</h1>
      <div className="layout">
        <SearchFilter onApply={handleApply} />

        <div>
          <p className="count">{total} hotels found</p>

          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}
          {!loading && list.length === 0 && <p>No hotels found.</p>}

          <div className="list">
            {list.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} onDelete={handleDelete} />
            ))}
          </div>

          <Pagination page={page} total={total} limit={LIMIT} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}

export default HotelList;
