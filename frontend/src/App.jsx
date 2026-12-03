import { useEffect, useState } from 'react';
import './App.css';

function App() {

  const [registerUsername, setRegisterUsername] = useState('');
const [registerEmail, setRegisterEmail] = useState('');
const [registerPassword, setRegisterPassword] = useState('');
const [registerPhone, setRegisterPhone] = useState('');
const [registerAddress, setRegisterAddress] = useState('');
const [registerRole, setRegisterRole] = useState('customer');
const [registerMessage, setRegisterMessage] = useState('');
  const [services, setServices] = useState([]);
  const [servicesMessage, setServicesMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
const [selectedCategory, setSelectedCategory] = useState('all');
const [sortOrder, setSortOrder] = useState('default');
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingService, setBookingService] = useState(null);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginMessage, setLoginMessage] = useState('');

  const [loggedInUser, setLoggedInUser] = useState(
    localStorage.getItem('logged_in_user') || ''
  );

  const [userRole, setUserRole] = useState(
  localStorage.getItem('user_role') || ''
);

  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingAddress, setBookingAddress] = useState('');
  const [bookingMessage, setBookingMessage] = useState('');
  const [bookingResult, setBookingResult] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [myBookings, setMyBookings] = useState([]);
  const [bookingsMessage, setBookingsMessage] = useState('');
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);
const [notificationsMessage, setNotificationsMessage] = useState('');
const [notificationsLoading, setNotificationsLoading] = useState(false);
const [providerBookings, setProviderBookings] = useState([]);
const [providerServices, setProviderServices] = useState([]);
const [providerServicesMessage, setProviderServicesMessage] = useState('');
const [editingService, setEditingService] = useState(null);
const [editServiceName, setEditServiceName] = useState('');
const [editServiceDescription, setEditServiceDescription] = useState('');
const [editServiceCategory, setEditServiceCategory] = useState('home');
const [editServicePrice, setEditServicePrice] = useState('');
const [editServiceMessage, setEditServiceMessage] = useState('');
const [providerMessage, setProviderMessage] = useState('');
const [providerLoading, setProviderLoading] = useState(false);
const [reviewBooking, setReviewBooking] = useState(null);
const [reviewRating, setReviewRating] = useState(5);
const [reviewComment, setReviewComment] = useState('');
const [reviews, setReviews] = useState([]);
const [selectedProviderBooking, setSelectedProviderBooking] = useState(null);
const [newServiceName, setNewServiceName] = useState('');
const [newServiceDescription, setNewServiceDescription] = useState('');
const [newServiceCategory, setNewServiceCategory] = useState('home');
const [newServicePrice, setNewServicePrice] = useState('');
const [createServiceMessage, setCreateServiceMessage] = useState('');


   useEffect(() => {
  fetchReviews();

  fetch('http://127.0.0.1:8000/api/services/')
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to load services');
      }
      return response.json();
    })
    .then(data => {
      setServices(Array.isArray(data) ? data : data.results || []);
      setServicesMessage('');
      setLoading(false);
    })
    .catch(error => {
      console.error(error);
      setServicesMessage(
        'Unable to load services. Please try again later.'
      );
      setLoading(false);
    });
}, []);


const filteredServices = services
  .filter(service => {
    const matchesSearch = service.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' ||
      service.category === selectedCategory;

    return matchesSearch && matchesCategory;
  })
  .sort((a, b) => {
    if (sortOrder === 'low') {
      return Number(a.price) - Number(b.price);
    }

    if (sortOrder === 'high') {
      return Number(b.price) - Number(a.price);
    }

    return 0;
  });

  const exploreServices = () => {
    document.getElementById('services').scrollIntoView({
      behavior: 'smooth'
    });
  };


const handleLogin = async (event) => {
  event.preventDefault();
  setLoginMessage('Logging in...');

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/accounts/login/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      }
    );

    const data = await response.json();

    if (response.ok && data.access) {
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('logged_in_user', username);
      setLoggedInUser(username);

      localStorage.setItem('user_role', data.role);
      setUserRole(data.role);

      setLoginMessage('Login successful!');
      setPassword('');
    } else {
      setLoginMessage(
        data.detail || 'Login failed. Check your credentials.'
      );
    }
  } catch (error) {
    setLoginMessage('Unable to connect to the server.');
  }
};

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('logged_in_user');
    localStorage.removeItem('user_role');
    setUserRole('');
    setLoggedInUser('');
    setUsername('');
    setPassword('');
    setLoginMessage('You have logged out successfully.');
  };


const fetchMyBookings = async () => {
  const token = localStorage.getItem('access_token');

  if (!token) {
    setBookingsMessage('Please login to view your bookings.');
    return;
  }

  setBookingsLoading(true);
  setBookingsMessage('');

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/bookings/',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.ok) {
      setMyBookings(Array.isArray(data) ? data : data.results || []);
      setBookingsMessage('');
    } else {
      setBookingsMessage(
        data.detail || 'Unable to load bookings. Please try again.'
      );
    }
  } catch (error) {
    setBookingsMessage('Unable to connect to the server.');
  } finally {
    setBookingsLoading(false);
  }
};

  const cancelBooking = async (bookingId) => {
  const token = localStorage.getItem('access_token');

  if (!token) {
    setBookingsMessage('Please login first.');
    return;
  }

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/bookings/${bookingId}/cancel/`,
      {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      }
    );

    if (response.ok) {
      setBookingsMessage('Booking cancelled successfully!');
      await fetchMyBookings();
    } else {
  const data = await response.json();

  setBookingsMessage(
    data.detail || 'Unable to cancel booking. Please try again.'
  );
}
  } catch (error) {
    setBookingsMessage('Unable to connect to the server.');
  }
};

const fetchNotifications = async () => {
  const token = localStorage.getItem('access_token');

  if (!token) {
    setNotificationsMessage('Please login first.');
    return;
  }

  setNotificationsLoading(true);
  setNotificationsMessage('');

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/notifications/',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.ok) {
      setNotifications(Array.isArray(data) ? data : data.results || []);
    } else {
      setNotificationsMessage(
        data.detail || 'Unable to load notifications. Please try again.'
      );
    }
  } catch (error) {
    setNotificationsMessage('Unable to connect to the server.');
  } finally {
    setNotificationsLoading(false);
  }
};


const markNotificationRead = async (notificationId) => {
  const token = localStorage.getItem('access_token');

  if (!token) {
    setNotificationsMessage('Please login first.');
    return;
  }

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/notifications/${notificationId}/read/`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.ok) {
      await fetchNotifications();
    } else {
      const data = await response.json();

      setNotificationsMessage(
        data.detail || 'Unable to mark notification as read.'
      );
    }
  } catch (error) {
    setNotificationsMessage('Unable to connect to the server.');
  }
};


const fetchProviderBookings = async () => {
  const token = localStorage.getItem('access_token');

  if (!token) {
    setProviderMessage('Please login first.');
    return;
  }

  setProviderLoading(true);
  setProviderMessage('');

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/bookings/provider/',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.ok) {
      setProviderBookings(Array.isArray(data) ? data : data.results || []);
    } else {
      setProviderMessage(
        data.detail || 'Unable to load provider bookings. Please try again.'
      );
    }
  } catch (error) {
    setProviderMessage('Unable to connect to the server.');
  } finally {
    setProviderLoading(false);
  }
};


const fetchProviderServices = async () => {
  const token = localStorage.getItem('access_token');

  if (!token) {
    setProviderServicesMessage('Please login first.');
    return;
  }

  setProviderServicesMessage('');

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/services/my-services/',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.ok) {
      setProviderServices(
        Array.isArray(data) ? data : data.results || []
      );
    } else {
      setProviderServicesMessage(
        data.detail || 'Unable to load your services. Please try again.'
      );
    }
  } catch (error) {
    setProviderServicesMessage('Unable to connect to server.');
  }
};

 const handleStartEditService = (service) => {
  setEditingService(service);
  setEditServiceName(service.name);
  setEditServiceDescription(service.description);
  setEditServiceCategory(service.category);
  setEditServicePrice(service.price);
  setEditServiceMessage('');
};


const handleUpdateService = async (event) => {
  event.preventDefault();

  const token = localStorage.getItem('access_token');

  if (!token) {
    setEditServiceMessage('Please login first.');
    return;
  }

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/services/manage/${editingService.id}/`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: editServiceName,
          description: editServiceDescription,
          category: editServiceCategory,
          price: editServicePrice
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      setEditServiceMessage('Service updated successfully!');
      setEditingService(null);
      fetchProviderServices();
    } else {
      setEditServiceMessage(
        data.detail || 'Unable to update service. Please check your inputs.'
      );
    }
  } catch (error) {
    setEditServiceMessage('Unable to connect to server.');
  }
};


const handleDeleteService = async (serviceId) => {
  const token = localStorage.getItem('access_token');

  if (!token) {
    setProviderServicesMessage('Please login first.');
    return;
  }

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/services/manage/${serviceId}/`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.ok) {
      setProviderServicesMessage('Service deactivated successfully!');
      fetchProviderServices();
    } else {
      const data = await response.json();
      setProviderServicesMessage(
        data.detail || 'Unable to deactivate service. Please try again.'
      );
    }
  } catch (error) {
    setProviderServicesMessage('Unable to connect to server.');
  }
};


const updateProviderBookingStatus = async (bookingId, status) => {
  const token = localStorage.getItem('access_token');

  if (!token) {
    setProviderMessage('Please login first.');
    return;
  }

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/bookings/${bookingId}/provider-status/`,
      {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      }
    );

    const data = await response.json();

    if (response.ok) {
      setProviderMessage('Booking status updated successfully!');
      await fetchProviderBookings();
    } else {
      setProviderMessage(
        data.detail || 'Unable to update booking status. Please try again.'
      );
    }
  } catch (error) {
    setProviderMessage('Unable to connect to the server.');
  }
};



const fetchReviews = async () => {
  const token = localStorage.getItem('access_token');
  const isProvider = localStorage.getItem('user_role') === 'provider';

  if (isProvider && !token) {
    console.error('Please login to load provider reviews.');
    return;
  }

  try {
    const response = await fetch(
      isProvider
        ? 'http://127.0.0.1:8000/api/reviews/provider/'
        : 'http://127.0.0.1:8000/api/reviews/',
      {
        headers: isProvider
          ? { Authorization: `Bearer ${token}` }
          : {}
      }
    );

    const data = await response.json();

    if (response.ok) {
      setReviews(Array.isArray(data) ? data : data.results || []);
    } else {
      console.error(
        data.detail || 'Unable to fetch reviews.'
      );
    }
  } catch (error) {
    console.error('Unable to connect to the server while fetching reviews.');
  }
};



const submitReview = async () => {
  const token = localStorage.getItem('access_token');

  if (!token) {
    alert('Please login first.');
    return;
  }

  if (!reviewBooking) {
    alert('Please select a booking to review.');
    return;
  }

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/reviews/create/',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          booking: reviewBooking.id,
          rating: reviewRating,
          comment: reviewComment
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      alert('Review submitted successfully!');
      setReviewBooking(null);
    } else {
      const errorMessage =
        data.booking?.[0] ||
        data.rating?.[0] ||
        data.comment?.[0] ||
        data.detail ||
        'Unable to submit review. Please try again.';

      alert(errorMessage);
    }
  } catch (error) {
    alert('Unable to connect to the server.');
  }
};


const handleBooking = async (event) => {
  event.preventDefault();
  setBookingMessage('');
  setBookingResult(null);

  const token = localStorage.getItem('access_token');

  if (!token) {
    setBookingMessage('Please login before booking.');
    return;
  }

  if (!bookingService) {
    setBookingMessage('Please select a service.');
    return;
  }

  setBookingLoading(true);

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/bookings/create/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          service: bookingService.id,
          booking_date: bookingDate,
          booking_time: bookingTime,
          address: bookingAddress
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      setBookingResult(data);
      setBookingMessage('Booking created successfully!');
      setBookingDate('');
      setBookingTime('');
      setBookingAddress('');
    } else {
      const errorMessage =
        data.detail ||
        data.service?.[0] ||
        data.booking_date?.[0] ||
        data.booking_time?.[0] ||
        data.address?.[0] ||
        'Booking failed. Please check your details and try again.';

      setBookingMessage(errorMessage);
    }
  } catch (error) {
    setBookingMessage('Unable to connect to the server.');
  } finally {
    setBookingLoading(false);
  }
};

  const closeBooking = () => {
    setBookingService(null);
    setBookingResult(null);
    setBookingMessage('');
  };


const handleRegister = async (event) => {
  event.preventDefault();
  setRegisterMessage('');

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/accounts/register/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: registerUsername,
          email: registerEmail,
          password: registerPassword,
          phone: registerPhone,
          address: registerAddress,
          role: registerRole,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      setRegisterMessage('Registration successful! You can now login.');
      setRegisterUsername('');
      setRegisterEmail('');
      setRegisterPassword('');
      setRegisterPhone('');
      setRegisterAddress('');
    } else {
      const errorMessage =
        data.username?.[0] ||
        data.email?.[0] ||
        data.password?.[0] ||
        data.phone?.[0] ||
        data.address?.[0] ||
        data.role?.[0] ||
        data.detail ||
        'Registration failed. Please check your details.';

      setRegisterMessage(errorMessage);
    }
  } catch (error) {
    setRegisterMessage('Unable to connect to server.');
  }
};


const handleCreateService = async (event) => {
  event.preventDefault();

  const token = localStorage.getItem('access_token');

  if (!token) {
    setCreateServiceMessage('Please login first.');
    return;
  }

  try {
    const response = await fetch(
      'http://127.0.0.1:8000/api/services/create/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: newServiceName,
          description: newServiceDescription,
          category: newServiceCategory,
          price: newServicePrice
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      setCreateServiceMessage('Service created successfully!');
      setNewServiceName('');
      setNewServiceDescription('');
      setNewServiceCategory('home');
      setNewServicePrice('');
      fetchProviderServices();
    } else {
      const errorMessage =
        data.name?.[0] ||
        data.description?.[0] ||
        data.category?.[0] ||
        data.price?.[0] ||
        data.detail ||
        'Unable to create service. Please check your details.';

      setCreateServiceMessage(errorMessage);
    }
  } catch (error) {
    setCreateServiceMessage('Unable to connect to server.');
  }
};

  useEffect(() => {
    if (userRole === 'provider' && loggedInUser) {
      fetchProviderServices();
      fetchProviderBookings();
      fetchReviews();
    }
  }, [userRole, loggedInUser]);

  const totalServices = providerServices.length;

  const activeServices = providerServices.filter(
    service => service.is_active
  ).length;

  const pendingBookings = providerBookings.filter(
    booking => booking.status === 'pending'
  ).length;

  const completedBookings = providerBookings.filter(
    booking => booking.status === 'completed'
  ).length;

  const totalReviews = reviews.length;

  return (
   <div className="app-shell">
  <header className="app-header">
    <a href="#home" className="brand">
      <span className="brand-icon">⌂</span>
      Local<span>Services</span>
    </a>

    <nav className="main-nav">
      <a href="#home">Home</a>
      <a href="#services">Explore Services</a>

      {loggedInUser && (
        <>
          <a href="#my-bookings">My Bookings</a>
          <a href="#notifications">Notifications</a>
        </>
      )}

      {userRole === 'provider' && (
        <a href="#provider-dashboard">Dashboard</a>
      )}

      {!loggedInUser && (
        <>
          <a href="#login">Login</a>
          <a href="#register" className="nav-register">Get Started</a>
        </>
      )}

      {loggedInUser && (
        <button onClick={handleLogout}>Logout</button>
      )}
    </nav>
  </header>


<main className="home-hero" id="home">
  <div className="hero-content">
    <div className="hero-text">
      <span className="hero-label">
        YOUR LOCAL SERVICE PARTNER
      </span>

      <h2>
        Trusted Home Services,
        <span>Just a Click Away.</span>
      </h2>

      <p>
        Find reliable professionals for home repairs,
        cleaning, plumbing and more. Book your service
        easily and conveniently.
      </p>

      <button onClick={exploreServices}>
        Explore Services →
      </button>

      <div className="hero-features">
        <span>✓ Easy Booking</span>
        <span>✓ Trusted Providers</span>
        <span>✓ Multiple Services</span>
      </div>
    </div>

    <div className="hero-visual">
      <div className="hero-icon">🏠</div>
      <h3>Everything Your Home Needs</h3>
      <p>Repairs · Cleaning · Maintenance</p>
    </div>
  </div>
</main>


      <section id="login">
        {loggedInUser ? (
          <div>
            <h2>Welcome, {loggedInUser}!</h2>
            <p>You are logged in successfully.</p>
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div>
            <h2>Customer Login</h2>
            <form onSubmit={handleLogin} className="login-form">
              <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={event => setUsername(event.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                required
              />
              <button type="submit">Login</button>
              <p>{loginMessage}</p>
            </form>
          </div>
        )}
      </section>

      <section id="register">
        <h2>Customer / Provider Registration</h2>

        <form onSubmit={handleRegister} className="login-form">
          <input
            type="text"
            placeholder="Enter Username"
            value={registerUsername}
            onChange={e => setRegisterUsername(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={registerEmail}
            onChange={e => setRegisterEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={registerPassword}
            onChange={e => setRegisterPassword(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Enter Phone"
            value={registerPhone}
            onChange={e => setRegisterPhone(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Enter Address"
            value={registerAddress}
            onChange={e => setRegisterAddress(e.target.value)}
            required
          />

          <select
            value={registerRole}
            onChange={e => setRegisterRole(e.target.value)}
          >
            <option value="customer">Customer</option>
            <option value="provider">Provider</option>
          </select>

          <button type="submit">Register</button>

          <p>{registerMessage}</p>
        </form>
      </section>



      <section id="services" className="services-section">
  <div className="services-heading">
    <span className="hero-label">WHAT WE OFFER</span>
    <h2>Explore Our Services</h2>
    <p>Find the right professionals for all your home needs.</p>
  </div>

  {servicesMessage && <p>{servicesMessage}</p>}

  <div className="service-filters">
    <input
      type="text"
      placeholder="Search for services..."
      value={searchTerm}
      onChange={e => setSearchTerm(e.target.value)}
    />

    <select
      value={selectedCategory}
      onChange={e => setSelectedCategory(e.target.value)}
    >
      <option value="all">All Categories</option>
      <option value="home">Home</option>
      <option value="repair">Repair</option>
      <option value="cleaning">Cleaning</option>
      <option value="other">Other</option>
    </select>

    <select
      value={sortOrder}
      onChange={e => setSortOrder(e.target.value)}
    >
      <option value="default">Default Order</option>
      <option value="low">Price: Low to High</option>
      <option value="high">Price: High to Low</option>
    </select>
  </div>

  {loading ? (
    <p>Loading services...</p>
  ) : filteredServices.length === 0 ? (
    <p>No services available.</p>
  ) : (
    <div className="services">
      {filteredServices.map(service => (
        <div className="service-card provider-service-card" key={service.id}>
        <div className="service-card-icon">
  {service.category === 'cleaning'
    ? '🧹'
    : service.category === 'repair'
    ? '🔧'
    : service.category === 'home'
    ? '🏠'
    : '🛠️'}
</div>

          <h3>{service.name}</h3>
          <p>{service.description}</p>
          <p>Provider: {service.provider_name || 'Not assigned'}</p>

          <span className="service-category">
            {service.category}
          </span>

          <div className="service-price">
            ₹{service.price}
          </div>

          <button onClick={() => setSelectedService(service)}>
            View Details
          </button>
        </div>
      ))}
    </div>
  )}
</section>
      <section id="my-bookings">
        <h2>My Bookings</h2>

        <button onClick={fetchMyBookings}>
          View My Bookings
        </button>

        {bookingsLoading && <p>Loading bookings...</p>}

        {bookingsMessage && <p>{bookingsMessage}</p>}

        {!bookingsLoading && myBookings.length === 0 &&
          !bookingsMessage && (
            <p>No bookings found.</p>
          )}

        <div className="services">
      {myBookings.map(booking => (
  <div className="service-card customer-booking-card" key={booking.id}>
    <h3>Booking #{booking.id}</h3>
    Service: {booking.service_name}
    <p>Date: {booking.booking_date}</p>
    <p>Time: {booking.booking_time}</p>
    <p>Address: {booking.address}</p>
    <p>
  Status:
  <span className={`booking-status ${booking.status}`}>
    {booking.status}
  </span>
</p>

    {booking.status === 'completed' && (
      <>
        <button
          onClick={() => setReviewBooking(
            reviewBooking?.id === booking.id ? null : booking
          )}
        >
          {reviewBooking?.id === booking.id
            ? 'Close Review Form'
            : 'Write Review'}
        </button>

        {reviewBooking?.id === booking.id && (
          <div>
            <h3>Write a Review</h3>

            <label>Rating:</label>
            <select
              value={reviewRating}
              onChange={e => setReviewRating(Number(e.target.value))}
            >
              <option value={5}>5 - Excellent</option>
              <option value={4}>4 - Very Good</option>
              <option value={3}>3 - Good</option>
              <option value={2}>2 - Fair</option>
              <option value={1}>1 - Poor</option>
            </select>

            <textarea
              placeholder="Write your review..."
              value={reviewComment}
              onChange={e => setReviewComment(e.target.value)}
            />

            <button onClick={submitReview}>
              Submit Review
            </button>
          </div>
        )}
      </>
    )}

    {booking.status === 'pending' && (
      <button onClick={() => cancelBooking(booking.id)}>
        Cancel Booking
      </button>
    )}
  </div>
))}
        </div>

      </section>

     <section id="reviews" className="reviews-section">
  <div className="reviews-heading">
    <span className="hero-label">CUSTOMER FEEDBACK</span>
    <h2>What Our Customers Say</h2>
    <p>Real experiences from customers who booked our services.</p>
  </div>

  {reviews.length === 0 ? (
    <p>No reviews available yet.</p>
  ) : (
    <div className="services-grid">
      {reviews.map(review => (
        <div className="service-card review-card" key={review.id}>
          <div className="review-stars">
            {'⭐'.repeat(review.rating)}
          </div>

          <h3>{review.customer_name}</h3>
          <p className="review-service">
            Service: {review.service_name}
          </p>
          <p className="review-comment">{review.comment}</p>

          <p className="review-date">
            {new Date(review.created_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  )}
</section>


  <section id="notifications" className="notifications-section">
  <div className="notifications-heading">
    <span className="hero-label">STAY UPDATED</span>
    <h2>My Notifications</h2>
    <p>Keep track of your booking updates and activities.</p>
  </div>

  <button onClick={fetchNotifications}>
    View Notifications
  </button>

  {notificationsLoading && <p>Loading notifications...</p>}

  {notificationsMessage && <p>{notificationsMessage}</p>}

  {notifications.length === 0 && !notificationsLoading && (
    <p className="no-notifications">No notifications available.</p>
  )}

  <div className="notifications-list">
    {notifications.map(notification => (
      <div
        className={`service-card notification-card ${
          notification.is_read ? 'read' : 'unread'
        }`}
        key={notification.id}
      >
        <div className="notification-icon">🔔</div>

        <div className="notification-content">
          <p>{notification.message}</p>

          <span className={`notification-status ${
            notification.is_read ? 'read' : 'unread'
          }`}>
            {notification.is_read ? 'Read' : 'Unread'}
          </span>

          {!notification.is_read && (
            <button onClick={() => markNotificationRead(notification.id)}>
              Mark as Read
            </button>
          )}
        </div>
      </div>
    ))}
  </div>
</section>
    {userRole === 'provider' && (

  <section id="provider-dashboard" className="dashboard-section">
  <div className="dashboard-heading">
    <span className="hero-label">PROVIDER WORKSPACE</span>
    <h2>Provider Dashboard</h2>
    <p>Manage your services and customer bookings in one place.</p>
  </div>

  <div className="dashboard-stats">

  <div className="stat-card">
    <span>🛠️</span>
    <h3>{totalServices}</h3>
    <p>Total Services</p>
  </div>

  <div className="stat-card">
    <span>✅</span>
    <h3>{activeServices}</h3>
    <p>Active Services</p>
  </div>

  <div className="stat-card">
    <span>⏳</span>
    <h3>{pendingBookings}</h3>
    <p>Pending Bookings</p>
  </div>

  <div className="stat-card">
    <span>🎉</span>
    <h3>{completedBookings}</h3>
    <p>Completed Bookings</p>
  </div>

  <div className="stat-card">
    <span>⭐</span>
    <h3>{totalReviews}</h3>
    <p>Total Reviews</p>
  </div>

</div>
  <h3>My Services</h3>

<button onClick={fetchProviderServices}>
  View My Services
</button>

{providerServicesMessage && (
  <p>{providerServicesMessage}</p>
)}

<div className="services">
  {providerServices.map(service => (
    <div className="service-card" key={service.id}>
      <h3>{service.name}</h3>
      <p>
  Provider: {service.provider_name || 'Not assigned'}
</p>
      <p>{service.description}</p>
      <p>Category: {service.category}</p>
      <p>Price: ₹{service.price}</p>
      <button onClick={() => handleStartEditService(service)}>
  Edit Service
</button>
       <button onClick={() => {
  if (window.confirm('Are you sure you want to deactivate this service?')) {
    handleDeleteService(service.id);
  }
}}>
  Delete Service
</button>
    </div>
  ))}
</div>

   <h3>Create a New Service</h3>
   {editingService && (
  <div className="service-card">
    <h3>Edit Service</h3>

    <form onSubmit={handleUpdateService} className="login-form">
      <input
        type="text"
        value={editServiceName}
        onChange={e => setEditServiceName(e.target.value)}
        placeholder="Service Name"
        required
      />

      <textarea
        value={editServiceDescription}
        onChange={e => setEditServiceDescription(e.target.value)}
        placeholder="Service Description"
        required
      />

      <select
        value={editServiceCategory}
        onChange={e => setEditServiceCategory(e.target.value)}
      >
        <option value="home">Home Services</option>
        <option value="repair">Repair Services</option>
        <option value="cleaning">Cleaning Services</option>
        <option value="other">Other</option>
      </select>

      <input
        type="number"
        value={editServicePrice}
        onChange={e => setEditServicePrice(e.target.value)}
        placeholder="Price"
        min="0.01"
        step="0.01"
        required
      />

      <button type="submit">Save Changes</button>

      <button type="button" onClick={() => setEditingService(null)}>
        Cancel
      </button>

      <p>{editServiceMessage}</p>
    </form>
  </div>
)}

<form onSubmit={handleCreateService} className="login-form">
  <input
    type="text"
    placeholder="Service Name"
    value={newServiceName}
    onChange={e => setNewServiceName(e.target.value)}
    required
  />

  <textarea
    placeholder="Service Description"
    value={newServiceDescription}
    onChange={e => setNewServiceDescription(e.target.value)}
    required
  />

  <select
    value={newServiceCategory}
    onChange={e => setNewServiceCategory(e.target.value)}
  >
    <option value="home">Home Services</option>
    <option value="repair">Repair Services</option>
    <option value="cleaning">Cleaning Services</option>
    <option value="other">Other</option>
  </select>

  <input
    type="number"
    placeholder="Service Price"
    value={newServicePrice}
    onChange={e => setNewServicePrice(e.target.value)}
    min="0.01"
    step="0.01"
    required
  />

  <button type="submit">Create Service</button>

  <p>{createServiceMessage}</p>
</form>

  <button onClick={fetchProviderBookings}>
    View Customer Bookings
  </button>

  {providerLoading && <p>Loading bookings...</p>}

  {providerMessage && <p>{providerMessage}</p>}

  <div className="services">
    {providerBookings.map(booking => (
    <div
  className="service-card provider-booking-card"
  key={booking.id}
  onClick={() => setSelectedProviderBooking(booking)}
  style={{ cursor: 'pointer' }}
>
        <h3>Booking #{booking.id}</h3>
        Service: {booking.service_name}
        <p>Provider: {booking.provider_name}</p>
        <p>Date: {booking.booking_date}</p>
        <p>Time: {booking.booking_time}</p>
        <p>
  Status:
  <span className={`booking-status ${booking.status}`}>
    {booking.status}
  </span>
</p>
        {booking.status === 'pending' && (
  <button onClick={() => updateProviderBookingStatus(booking.id, 'accepted')}>
    Accept Booking
  </button>
)}


  {booking.status === 'accepted' && (
  <button onClick={() => updateProviderBookingStatus(booking.id, 'completed')}>
    Complete Booking
  </button>
)}
      </div>
    ))}
  </div>
  </section>
    )}

{selectedProviderBooking && (
  <div className="modal-overlay">
    <div className="modal">
      <h2>Booking Details</h2>

      <h3>Booking #{selectedProviderBooking.id}</h3>

      <p>Service: {selectedProviderBooking.service_name}</p>
      <p>Provider: {selectedProviderBooking.provider_name}</p>
      <p>Date: {selectedProviderBooking.booking_date}</p>
      <p>Time: {selectedProviderBooking.booking_time}</p>
      <p>Status: {selectedProviderBooking.status}</p>

      {selectedProviderBooking.status === 'pending' && (
        <button onClick={() =>
          updateProviderBookingStatus(selectedProviderBooking.id, 'accepted')
        }>
          Accept Booking
        </button>
      )}

      {selectedProviderBooking.status === 'accepted' && (
        <button onClick={() =>
          updateProviderBookingStatus(selectedProviderBooking.id, 'completed')
        }>
          Complete Booking
        </button>
      )}

      <button onClick={() => setSelectedProviderBooking(null)}>
        Close
      </button>
    </div>
  </div>
)}

{selectedService && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Service Details</h2>
            <h3>{selectedService.name}</h3>
            <p>Description: {selectedService.description}</p>
            <p>Provider: {selectedService.provider_name || 'Not assigned'}</p>
            <p>Category: {selectedService.category}</p>
            <p>Price: ₹{selectedService.price}</p>

            <button
              onClick={() => {
                setBookingService(selectedService);
                setSelectedService(null);
                setBookingMessage('');
                setBookingResult(null);
              }}
            >
              Book Now
            </button>

            <button onClick={() => setSelectedService(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {bookingService && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Book Your Service</h2>
            <h3>{bookingService.name}</h3>

            {!bookingResult && (
              <form onSubmit={handleBooking}>
                <input
  type="date"
  min={new Date().toLocaleDateString('en-CA')}
  value={bookingDate}
  onChange={event => setBookingDate(event.target.value)}
  required
/>

                <input
  type="time"
  min={
    bookingDate === new Date().toLocaleDateString('en-CA')
      ? new Date().toTimeString().slice(0, 5)
      : undefined
  }
  value={bookingTime}
  onChange={event => setBookingTime(event.target.value)}
  required
/>

                <textarea
                  placeholder="Enter Service Address"
                  value={bookingAddress}
                  onChange={event => setBookingAddress(event.target.value)}
                  required
                />

                <button type="submit" disabled={bookingLoading}>
                  {bookingLoading ? 'Submitting...' : 'Confirm Booking'}
                </button>
              </form>
            )}

            {bookingMessage && <p>{bookingMessage}</p>}

            {bookingResult && (
              <div>
                <h3>Booking Details</h3>
                <p>Booking ID: {bookingResult.id}</p>
                <p>Status: {bookingResult.status}</p>
                <p>Booking Date: {bookingResult.booking_date}</p>
                <p>Booking Time: {bookingResult.booking_time}</p>
              </div>
            )}

            <button onClick={closeBooking}>Close</button>
          </div>
        </div>
      )}

          <footer className="site-footer">
        <div className="footer-content">
          <h2>Local Services</h2>
          <p>Your trusted partner for home services.</p>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#my-bookings">My Bookings</a>
            <a href="#notifications">Notifications</a>
          </div>

          <p className="copyright">
            © 2026 Local Services. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;