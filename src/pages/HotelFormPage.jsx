import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import { fetchHotel, saveHotel } from '../store/hotelSlice';
import HotelForm from '../components/HotelForm';

function HotelFormPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { hotel, error } = useSelector((state) => state.hotels);
  const [saveError, setSaveError] = useState('');

  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) dispatch(fetchHotel(id));
  }, [id]);

  const handleSubmit = (values) => {
    dispatch(saveHotel({ id, values }))
      .unwrap()
      .then((saved) => navigate('/hotels/' + saved.id))
      .catch((err) => setSaveError(err.message));
  };

  return (
    <div className="form-page">
      <Helmet>
        <title>{isEdit ? 'Edit Hotel' : 'Add Hotel'}</title>
      </Helmet>

      <h1>{isEdit ? 'Edit Hotel' : 'Add Hotel'}</h1>

      {isEdit && error && <p className="error">{error}</p>}
      {isEdit && !hotel && !error && <p>Loading...</p>}

      {(!isEdit || hotel) && (
        <HotelForm
          initialValues={isEdit ? hotel : null}
          onSubmit={handleSubmit}
          buttonText={isEdit ? 'Update Hotel' : 'Add Hotel'}
        />
      )}
      {saveError && <p className="error">{saveError}</p>}
    </div>
  );
}

export default HotelFormPage;
