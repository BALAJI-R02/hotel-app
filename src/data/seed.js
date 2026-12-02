// dummy data - used because backend is optional for this task
const make = (id, title, price, latitude, longitude, description) => ({
  id,
  title,
  price,
  latitude,
  longitude,
  description,
  image: `https://picsum.photos/seed/hotel${id}/800/520`,
});

const seed = [
  make(1, 'Sea Breeze Resort, Goa', 5200, 15.4909, 73.8278, 'Beachfront rooms with a private balcony, an infinity pool and a seafood restaurant that opens straight onto the sand. Ten minutes from Baga market.'),
  make(2, 'Tea Valley Retreat, Munnar', 3800, 10.0889, 77.0595, 'Wooden cottages surrounded by tea plantations. Wake up to mist over the hills, enjoy a bonfire in the evening and guided plantation walks every morning.'),
  make(3, 'Lake Palace View, Udaipur', 7600, 24.5764, 73.6805, 'Heritage haveli with rooftop dining that looks over Lake Pichola. Rooms are decorated with local art and the staff arranges boat rides at sunset.'),
  make(4, 'Hill Crest Inn, Ooty', 2900, 11.4102, 76.695, 'A cosy stay near the botanical garden with fireplaces in every room, homemade chocolate at the front desk and a short walk to the toy train station.'),
  make(5, 'Heritage Courtyard, Jaipur', 4500, 26.9124, 75.7873, 'Restored courtyard hotel in the old city. Block-printed fabrics, a small spa, and a rooftop terrace with views of Hawa Mahal.'),
  make(6, 'Backwater Villa, Kochi', 4100, 9.9312, 76.2673, 'Quiet villa on the water with kayaks for guests. The kitchen cooks fresh Kerala meals and the Fort Kochi walking trail is nearby.'),
  make(7, 'Pondy White Town Stay', 3300, 11.9416, 79.8083, 'French-quarter guesthouse with yellow walls, bicycles for rent and a breakfast cafe. The promenade and Auroville are both easy to reach.'),
  make(8, 'Kodai Mist Cottage', 2600, 10.2381, 77.4892, 'Budget friendly cottage close to Kodai Lake with a garden, a warm common room and a friendly host who knows every local trekking route.'),
  make(9, 'City Central Suites, Coimbatore', 3100, 11.0168, 76.9558, 'Business-friendly suites near Gandhipuram bus stand with fast wifi, a work desk in each room and a good South Indian breakfast.'),
  make(10, 'Marine Drive Grand, Mumbai', 9800, 18.943, 72.8238, 'Luxury rooms facing the Arabian Sea. Rooftop bar, 24 hour concierge and an easy walk to Chowpatty beach.'),
  make(11, 'Tiger Trail Lodge, Mudumalai', 4800, 11.5622, 76.5333, 'Jungle lodge on the edge of the reserve. Safari bookings, naturalist-led walks and open-air dining under the trees.'),
  make(12, 'Tamarind Hills Homestay, Yercaud', 2200, 11.7753, 78.2093, 'A family-run homestay with coffee estate views, home cooked meals and a pet-friendly lawn. Great for a quiet weekend.'),
];

export default seed;
