import { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import "./App.css";

function Navbar({ toggleMenu }) {
  return (
    <header className="navbar">
      <div className="nav-left">
        <button className="menu-btn" onClick={toggleMenu}>
          ☰
        </button>
        <h2>EventHub</h2>
      </div>

      <div className="nav-right">
        <div className="profile">👤</div>
        <Link to="/create" className="create-btn">
          + Create Event
        </Link>
      </div>
    </header>
  );
}

function Sidebar({ isOpen, closeMenu }) {
  return (
    <>
      {isOpen && <div className="overlay" onClick={closeMenu}></div>}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={closeMenu}>
          ✕
        </button>
        <h2>Menu</h2>

        <Link to="/" onClick={closeMenu}>
          Home
        </Link>
        <Link to="/my-events" onClick={closeMenu}>
          My Events
        </Link>
      </aside>
    </>
  );
}

function Home({ events, onDelete, onEdit }) {
  const [apiEvents, setApiEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load events");
        return response.json();
      })
      .then((data) => {
        const sampleEvents = [
          {
            id: data[0].id,
            title: "AI & Technology Workshop",
            date: "January 15, 2027",
            location: "ASTU Main Campus",
            description:
              "Explore artificial intelligence and emerging technologies.",
          },
          {
            id: data[1].id,
            title: "Student Entrepreneurship Forum",
            date: "January 20, 2027",
            location: "University Auditorium",
            description: "Learn how to turn innovative ideas into startups.",
          },
          {
            id: data[2].id,
            title: "Campus Innovation Day",
            date: "January 25, 2027",
            location: "ASTU Innovation Hub",
            description:
              "Discover student projects, creativity, and innovation.",
          },
        ];

        setApiEvents(sampleEvents);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load sample events");
        setLoading(false);
      });
  }, []);
  return (
    <div>
      <h1>Upcoming Events</h1>
      <div className="event-grid">
        {events.map((event) => (
          <div className="event-card" key={event.id}>
            {event.image && (
              <img
                src={event.image}
                alt={event.title}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            )}
            <h2>{event.title}</h2>
            <p>📅 {event.date}</p>
            <p>📍 {event.location}</p>
            <p>{event.description}</p>
            <Link to={`/event/${event.id}`} className="view-btn">
              View Details →
            </Link>
            <button onClick={() => onDelete(event.id)}>Delete Event</button>
            <button onClick={() => onEdit(event)}>Edit</button>
          </div>
        ))}
      </div>
      <section>
        {loading && <p>Loading events...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="api-event-grid">
            {apiEvents.map((item) => (
              <div className="api-event-card" key={item.id}>
                <h3>{item.title}</h3>
                <p>📅 {item.date}</p>
                <p>📍 {item.location}</p>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
function CreateEvent({ onAddEvent, editingEvent }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  useEffect(() => {
    if (editingEvent) {
      setTitle(editingEvent.title);
      setDate(editingEvent.date);
      setLocation(editingEvent.location);
      setDescription(editingEvent.description);
      setImage(editingEvent.image);
    }
  }, [editingEvent]);
  function handleSubmit(e) {
    e.preventDefault();

    const newEvent = {
      id: editingEvent ? editingEvent.id : Date.now(),
      title,
      date,
      location,
      description,
      image,
    };

    onAddEvent(newEvent);
  }
  return (
    <div className="form-container">
      <h1>Create New Event</h1>

      <form onSubmit={handleSubmit}>
        <label>Event Title</label>
        <input
          type="text"
          placeholder="Enter event title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <label>Location</label>
        <input
          type="text"
          placeholder="Enter location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <label>Description</label>
        <textarea
          placeholder="Describe your event"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <label>Event Image URL</label>
        <input
          type="url"
          placeholder="Paste an image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <button type="submit">
          {editingEvent ? "Update Event" : "Add Event"}
        </button>
      </form>
    </div>
  );
}

function EventDetails({ events }) {
  const { id } = useParams();

  const event = events.find((item) => item.id === Number(id));

  if (!event) return <h2>Event not found</h2>;

  return (
    <div className="event-details">
      {event.image && <img src={event.image} alt={event.title} />}
      <h1>{event.title}</h1>
      <p>📅 {event.date}</p>
      <p>📍 {event.location}</p>
      <p>{event.description}</p>
    </div>
  );
}

function MyEvents() {
  return (
    <div>
      <h1>My Events</h1>
      <Home events={events} onDelete={onDelete} onEdit={onEdit} />
    </div>
  );
}

function App() {
  const [events, setEvents] = useState(() => {
    return JSON.parse(localStorage.getItem("events")) || [];
  });
  const [isOpen, setIsOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);
  function deleteEvent(id) {
    setEvents(events.filter((event) => event.id !== id));
  }

  return (
    <>
      <Navbar toggleMenu={() => setIsOpen(!isOpen)} />
      <Sidebar isOpen={isOpen} closeMenu={() => setIsOpen(false)} />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                events={events}
                onDelete={deleteEvent}
                onEdit={(event) => {
                  setEditingEvent(event);
                  navigate("/create");
                }}
              />
            }
          />

          <Route
            path="/create"
            element={
              <CreateEvent
                editingEvent={editingEvent}
                onAddEvent={(newEvent) => {
                  setEvents((prev) =>
                    editingEvent
                      ? prev.map((event) =>
                          event.id === newEvent.id ? newEvent : event,
                        )
                      : [...prev, newEvent],
                  );

                  setEditingEvent(null);
                  navigate("/");
                }}
              />
            }
          />
          <Route path="/event/:id" element={<EventDetails events={events} />} />
          <Route
            path="/my-events"
            element={
              <MyEvents
                events={events}
                onDelete={deleteEvent}
                onEdit={(event) => {
                  setEditingEvent(event);
                  navigate("/create");
                }}
              />
            }
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
