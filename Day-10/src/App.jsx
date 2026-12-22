import { useState, useEffect } from 'react';
import './App.css';

import Header from './components/Header';
import Profile from './components/Profile';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  const [name, setName] = useState(
    localStorage.getItem("profileName") || "PV Sathya Narayana"
  );

  const [role, setRole] = useState(
    localStorage.getItem("profileRole") || "AI Developer"
  );

  const [location, setLocation] = useState(
    localStorage.getItem("profileLocation") || "Andhra Pradesh"
  );

  const [message, setMessage] = useState("");

  useEffect(() => {
    document.title = "My React Student Profile";
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    localStorage.setItem("profileName", name);
    localStorage.setItem("profileRole", role);
    localStorage.setItem("profileLocation", location);

    setMessage("Profile updated successfully!");
  }

  return (
    <>
      <Header />

      <main>
        <form className="update-form" onSubmit={handleSubmit}>
          <h2>Update My Profile</h2>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />

          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Enter your role"
          />

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your location"
          />

          <button type="submit">Update Profile</button>

          <p>{message}</p>
        </form>

        <Profile
          name={name}
          role={role}
          location={location}
        />

        <Skills />
        <Education />
      </main>

      <Footer />
    </>
  );
}

export default App;