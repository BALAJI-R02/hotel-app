import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearMessage } from '../store/hotelSlice';

// success popup, hides after 3 seconds
function Popup() {
  const dispatch = useDispatch();
  const message = useSelector((state) => state.hotels.message);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => dispatch(clearMessage()), 3000);
      return () => clearTimeout(timer);
    }
  }, [message, dispatch]);

  if (!message) return null;

  return (
    <div className="popup">
      {message}
      <button onClick={() => dispatch(clearMessage())}>x</button>
    </div>
  );
}

export default Popup;
