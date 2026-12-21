import './App.css';

import Header from './components/Header';
import Profile from './components/Profile';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />

      <main>
        <Profile
          name="PV Sathya Narayana"
          role=" AI Developer"
          location="Ongole"
        />

        <Skills />
        <Education />
      </main>

      <Footer />
    </>
  );
}

export default App;