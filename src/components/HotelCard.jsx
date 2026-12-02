import { Link, useNavigate } from 'react-router-dom';

function HotelCard({ hotel, onDelete }) {
  const navigate = useNavigate();

  // short description
  const snippet = hotel.description.length > 100 ? hotel.description.slice(0, 100) + '...' : hotel.description;

  return (
    <div className="card" onClick={() => navigate('/hotels/' + hotel.id)}>
      <img src={hotel.image} alt={hotel.title} />
      <div className="card-body">
        <h3>{hotel.title}</h3>
        <p>{snippet}</p>
      </div>
      <div className="card-side">
        <div className="price">₹{hotel.price}</div>
        <div className="buttons">
          <Link
            to={'/hotels/' + hotel.id + '/edit'}
            className="btn btn-outline"
            onClick={(e) => e.stopPropagation()}
          >
            Edit
          </Link>
          <button
            className="btn btn-danger"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(hotel);
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
