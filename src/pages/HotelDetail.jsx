import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import { fetchHotel } from '../store/hotelSlice';
import MapView from '../components/MapView';

function HotelDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { hotel, error } = useSelector((state) => state.hotels);
  const [userPosition, setUserPosition] = useState(null);

  useEffect(() => {
    dispatch(fetchHotel(id));
  }, [id]);

  // Geolocation API - get the user's current location
  const showMyLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported in this browser');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserPosition([pos.coords.latitude, pos.coords.longitude]),
      () => alert('Please allow location access')
    );
  };

  if (error) return <p className="error">{error}</p>;
  if (!hotel) return <p>Loading...</p>;

  return (
    <div className="detail">
      <Helmet>
        <title>{hotel.title}</title>
        <meta name="description" content={hotel.description.slice(0, 150)} />
        <meta property="og:title" content={hotel.title} />
        <meta property="og:image" content={hotel.image} />
      </Helmet>

      <Link to="/">← Back</Link>

      <div className="detail-top">
        <img src={hotel.image} alt={hotel.title} />
        <div>
          <h1>{hotel.title}</h1>
          <h2 className="price">₹{hotel.price} / night</h2>
          <p>{hotel.description}</p>
          <p>Latitude: {hotel.latitude}</p>
          <p>Longitude: {hotel.longitude}</p>
          <button className="btn btn-outline" onClick={showMyLocation}>Show my location</button>
        </div>
      </div>

      <h2>Location</h2>
      <MapView
        latitude={hotel.latitude}
        longitude={hotel.longitude}
        title={hotel.title}
        userPosition={userPosition}
      />
    </div>
  );
}

export default HotelDetail;
