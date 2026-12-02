import { useEffect, useState } from 'react';

const emptyForm = {
  image: '',
  title: '',
  description: '',
  latitude: '',
  longitude: '',
  price: '',
};

// used for both add and edit
function HotelForm({ initialValues, onSubmit, buttonText }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // fill the form when editing
  useEffect(() => {
    if (initialValues) setValues(initialValues);
  }, [initialValues]);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors({ ...errors, image: 'Please select an image file' });
      return;
    }
    if (file.size > 1024 * 1024) {
      setErrors({ ...errors, image: 'Image should be less than 1MB' });
      return;
    }

    // convert to base64 so we can preview and store it
    const reader = new FileReader();
    reader.onload = () => {
      setValues({ ...values, image: reader.result });
      setErrors({ ...errors, image: '' });
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const err = {};
    if (!values.image) err.image = 'Image is required';
    if (!values.title.trim()) err.title = 'Title is required';
    if (values.description.trim().length < 10) err.description = 'Description should be at least 10 characters';

    if (values.latitude === '') err.latitude = 'Latitude is required';
    else if (values.latitude < -90 || values.latitude > 90) err.latitude = 'Latitude must be between -90 and 90';

    if (values.longitude === '') err.longitude = 'Longitude is required';
    else if (values.longitude < -180 || values.longitude > 180) err.longitude = 'Longitude must be between -180 and 180';

    if (values.price === '') err.price = 'Price is required';
    else if (Number(values.price) <= 0) err.price = 'Price must be greater than 0';

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    onSubmit({
      ...values,
      title: values.title.trim(),
      description: values.description.trim(),
      latitude: Number(values.latitude),
      longitude: Number(values.longitude),
      price: Number(values.price),
    });
  };

  return (
    <form className="hotel-form" onSubmit={handleSubmit}>
      <label>Image</label>
      <input type="file" accept="image/*" onChange={handleImage} />
      {values.image && <img className="preview" src={values.image} alt="Hotel preview" />}
      {errors.image && <p className="error">{errors.image}</p>}

      <label>Title</label>
      <input type="text" name="title" value={values.title} onChange={handleChange} />
      {errors.title && <p className="error">{errors.title}</p>}

      <label>Description</label>
      <textarea name="description" rows="5" value={values.description} onChange={handleChange}></textarea>
      {errors.description && <p className="error">{errors.description}</p>}

      <div className="two-cols">
        <div>
          <label>Latitude</label>
          <input type="number" step="any" name="latitude" value={values.latitude} onChange={handleChange} />
          {errors.latitude && <p className="error">{errors.latitude}</p>}
        </div>
        <div>
          <label>Longitude</label>
          <input type="number" step="any" name="longitude" value={values.longitude} onChange={handleChange} />
          {errors.longitude && <p className="error">{errors.longitude}</p>}
        </div>
      </div>

      <label>Price</label>
      <input type="number" name="price" value={values.price} onChange={handleChange} />
      {errors.price && <p className="error">{errors.price}</p>}

      <button type="submit" className="btn btn-primary">{buttonText}</button>
    </form>
  );
}

export default HotelForm;
