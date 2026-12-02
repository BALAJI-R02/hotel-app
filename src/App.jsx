import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Popup from './components/Popup';
import HotelList from './pages/HotelList';
import HotelFormPage from './pages/HotelFormPage';
import HotelDetail from './pages/HotelDetail';

function App() {
  return (
    <div>
      <Navbar />
      <Popup />
      <div className="container">
        <Routes>
          <Route path="/" element={<HotelList />} />
          <Route path="/hotels/new" element={<HotelFormPage />} />
          <Route path="/hotels/:id" element={<HotelDetail />} />
          <Route path="/hotels/:id/edit" element={<HotelFormPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
